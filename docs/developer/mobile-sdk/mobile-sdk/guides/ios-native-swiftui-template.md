---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d6e8875678621fec9e80b3e9d879eab984a476665c24bee6643cf0ef9a66fef
title: Native Swift Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-native-swiftui-template.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-native-swiftui-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e03ccfa0fc9c01102703b79790a39441000f000ee9a4b23d46cef96d44db7b52
products:
  - Mobile App
---
# Native Swift Template

The [native iOS Swift template](https://github.com/forcedotcom/SalesforceMobileSDK-Templates/tree/master/iOSNativeSwiftTemplate) supports the latest Swift features:

- SwiftUI
- Combine `Publisher`
- `SceneUI` and `SceneDelegate` flow

Also, this template demonstrates Mobile SDK offline features.

This template defines two initialization classes: `AppDelegate` and `SceneDelegate`. These classes interact to enable a dynamic arrangement of multiple windows.

Architecturally, this template uses strict model-view separation, with one model class per view class. Model classes implement the `ObservableObject` protocol, while view classes implement the `View` protocol.

## AppDelegate

`AppDelegate` manages high-level setup—app launch and the `UISceneSession` lifecycle. In Mobile SDK terms, `AppDelegate` in this template

- Initializes Mobile SDK
- Registers and unregisters push notification services, if implemented
- Sets up IDP, if implemented

As in earlier Mobile SDK templates, you can customize settings in the `application(_:didFinishLaunchingWithOptions:)` method of `AppDelegate`.

## SceneDelegate

`SceneDelegate` handles the life cycles of scenes in the `UISceneSession` container. The following initializer method configures a scene and adds it to the scene collection.

```swift
func scene(_:UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions)
```

After instantiating the scene as a `UIWindow`, this method registers a handler for current user changes. If the `CurrentUserChange` event occurs, reset the view state by setting up the root view controller. Then reinitialize the app view state and, if no user is logged into Salesforce, require the user to log in before setting up the root view controller. Make both `AuthHelper` calls from `scene(_:willConnectTo:options:)` and pass the connected `scene`, as shown.

```swift

AuthHelper.registerBlock(forCurrentUserChangeNotifications: scene) {
    self.resetViewState {
               self.setupRootViewController()
    }
}
self.initializeAppViewState()
AuthHelper.loginIfRequired(scene) {
    self.setupRootViewController()
}
```

**important:** Make these calls from `scene(_:willConnectTo:options:)`, and pass the connected `scene`. Use the scene-scoped `AuthHelper.loginIfRequired` overload rather than the scene-less `AuthHelper.loginIfRequired { }`, and don’t start login before a scene has connected.

## Model Classes

Models for the template’s views differ in how they download Salesforce information.

- The `AccountsListModel` class uses the Mobile Sync `SyncManager` publisher to sync down information for all accounts. When the response arrives, the publisher stores the information in a SmartStore soup, according to the sync and SmartStore configurations.

  ```swift

      func fetchAccounts(){
          _ = syncManager?.publisher(for: "syncDownAccounts")
              .receive(on: RunLoop.main)
              .sink(receiveCompletion: { _ in }, receiveValue: { _ in
                  self.loadFromSmartStore()
              })

          self.loadFromSmartStore()
      }
  ```

  To send account information to the view, the `loadFromSmartStore()` method uses the SmartStore publisher to extract the data from the SmartStore soup.

  ```swift

  private func loadFromSmartStore(){
      storeTaskCancellable =
          self.store?.publisher(for: "select {Account:Name},
          {Account:Industry}, {Account:Id} from {Account}")
          .receive(on: RunLoop.main)
          .tryMap{
              $0.map { (row) -> Account in
                  let r = row as! [String?]

                  return Account(id: r[2] ?? "", name: r[0] ?? "",
                      industry: r[1] ?? "Unknown Industry" )
          }
      }
      .catch { error -> Just<[Account]> in
          print(error)
          return Just([Account]())
      }
      .assign(to: \AccountsListModel.accounts, on:self)
  }
  ```

- The `ContactsForAccountModel` class uses a `RestClient` factory method to create the REST request.

  ```swift
  let request = RestClient.shared.request(forQuery: "SELECT id, firstName, lastName, phone, email, mailingStreet, mailingCity, mailingState, mailingPostalCode FROM Contact WHERE AccountID = '\(acct.id)'", apiVersion: nil)
  ```

  To send a request to Salesforce and process the asynchronous response, this model uses the `RestClient` shared Combine publisher.

  ```swift

    contactsCancellable = RestClient.shared.publisher(for: request)
    .receive(on: RunLoop.main)
    .tryMap({ (response) -> Data in
        response.asData()
    })
    .decode(type: ContactResponse.self, decoder: JSONDecoder())
    .map({ (record) -> [Contact] in
        record.records
    })
    .catch( { error in
        Just([])
    })
    .assign(to: \.contacts, on:self)

  ...

  ```

  This model stores details for all displayed contacts in a published array. See [Handling REST Requests](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-rest-apis-send-request.md).

## View Classes

Views include a list of accounts, and list and detail views of related contacts. The Account list view displays a list of account names. Selecting an account brings up a list view of the account’s contacts. When the customer selects a contact record, a detail view displays the contact’s information.

- **Accounts**
  - **Account** | **Contacts**
    - **Contact** | **Details**

Views serve to configure a visual interface that imports and presents data from the related model object. To handle taps on view items, the view object sets up a navigation link to the destination view and passes it the necessary data. Here’s the definition for the Accounts list view.

```swift

struct AccountsListView: View {
  @ObservedObject var viewModel = AccountsListModel()

  var body: some View {
    NavigationView {
      List(viewModel.accounts) { dataItem in
        NavigationLink(destination:
            ContactsForAccountListView(account: dataItem)){
          HStack(spacing: 10) {
            VStack(alignment: .leading, spacing: 3) {
              Text(dataItem.name)
              Text(dataItem.industry).font(.subheadline).italic()
            }
          }
        }
      }
      .navigationBarTitle(Text("Accounts"), displayMode: .inline)
    }
    .onAppear{ self.viewModel.fetchAccounts() }
  }
}
```

## See Also

- [Scenes (Apple Developer Documentation)](https://developer.apple.com/documentation/uikit/app_and_environment/scenes)
- [Ray Wenderlich’s MVVM with Combine Tutorial for iOS](https://www.raywenderlich.com/4161005-mvvm-with-combine-tutorial-for-ios)
- [https://www.vadimbulavin.com/ios-13-ipados-app-life-cycle-with-uiscene-scene-session-and-scene-delegate/](https://www.vadimbulavin.com/ios-13-ipados-app-life-cycle-with-uiscene-scene-session-and-scene-delegate/)
