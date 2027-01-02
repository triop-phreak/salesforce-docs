---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1ff16a61184b4d60cc2c7880b7b0298fded5c07814a134f56239b87cd8528b3
title: SceneDelegate Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-native-scene-delegate.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-native-scene-delegate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1aece3e273d681683555dea6541a02661bf6e019b669f1040af8736ecff416f1
products:
  - Mobile App
---
# SceneDelegate Class

The `SceneDelegate` class handles setup and life-cycle management for scenes. In the Mobile SDK Swift template, `SceneDelegate` also handles Salesforce logins and sets up your app’s root view controller. Mobile SDK currently doesn’t use `SceneDelegate` in its Objective-C template.

OAuth resources reside in an independent module. This separation makes it possible for you to use Salesforce authentication on demand. You can start the login process from within your `SceneDelegate` implementation, or you can defer it until it’s actually required—for example, you can call OAuth from a scustom subview.

## Initialization

In the following code, you can see how the template app sets up a handler for current user change event notifications.

```swift

func scene(_ scene: UIScene, willConnectTo session: UISceneSession,
    options connectionOptions: UIScene.ConnectionOptions) {

    guard let windowScene = (scene as? UIWindowScene) else { return }
    self.window = UIWindow(frame: windowScene.coordinateSpace.bounds)
    self.window?.windowScene = windowScene

    AuthHelper.registerBlock(forCurrentUserChangeNotifications: scene) {
       self.resetViewState {
           self.setupRootViewController()
       }
    }
    self.initializeAppViewState()

    AuthHelper.loginIfRequired(scene) {
        self.setupRootViewController()
    }
}
```


`AuthHelper`, a Mobile SDK shared object, does two things in this method. First, it registers the enclosed block to handle user change events. When this type of change occurs, Mobile SDK discards the former user’s data. In 'AuthHelper', the registered handler block calls `resetViewState()` to unwind any existing view hierarchy, then calls `setupRootViewController()` to restore the app’s original state. Second, it calls `AuthHelper.loginIfRequired` to start the login flow if the user has no valid OAuth tokens.

Both calls pass the connected `scene`. Always use the scene-scoped `AuthHelper` overloads and make these calls from `scene(_:willConnectTo:options:)`, which runs only after the scene has connected. Passing the scene ties the login flow to the window it belongs to, so that Mobile SDK can correctly track authentication for each window.

**important:** Start the login flow from `scene(_:willConnectTo:options:)`, and pass the connected scene to `AuthHelper.loginIfRequired`. Use the scene-scoped overload rather than the scene-less `AuthHelper.loginIfRequired { }`, and don’t initiate login before a scene has connected—for example, from `AppDelegate`.

```swift
func setupRootViewController() {
    // Setup store based on config userstore.json
    MobileSyncSDKManager.shared.setupUserStoreFromDefaultConfig()
    // Setup syncs based on config usersyncs.json
    MobileSyncSDKManager.shared.setupUserSyncsFromDefaultConfig()

    self.window?.rootViewController = UIHostingController(
        rootView: AccountsListView()
    )
}
```


Here, the template takes advantage of this execution point to set up SmartStore and Mobile Sync configurations—a one-time event per user. It then sets `AccountsListView` as the root view and creates a `UIHostingController` object based on it. This new object becomes the root view controller.

Before the call to `setupRootViewController()`, you can customize the look and functionality of the login page’s navigation bar. For example, create a method that customizes the public properties of the `SalesforceLoginViewControllerConfig` class.

```nolang
func customizeLoginView() {
    let loginViewConfig = SalesforceLoginViewControllerConfig()

    // Set showSettingsIcon to false if you want to hide the settings
    // icon on the nav bar
    loginViewConfig.showsSettingsIcon = false

    // Set showNavBar to false if you want to hide the top bar
    loginViewConfig.showsNavigationBar = true
    loginViewConfig.navigationBarColor = UIColor(red: 0.051, green: 0.765, blue: 0.733, alpha: 1.0)
    loginViewConfig.navigationTitleColor = UIColor.white
    loginViewConfig.navigationBarFont = UIFont(name: "Helvetica", size: 16.0)
    UserAccountManager.shared.loginViewControllerConfig = loginViewConfig
}
```

The `AuthHelper.loginIfRequired` method takes the connected `scene` and a completion block that returns void and doesn’t have parameters. Use this block, as shown, to set up your root view controller. Here, the `setupRootViewController` method sets the `rootViewController` property of `self.window` to your app’s first custom view, thus launching your app’s custom behavior. In this template, that view is the Accounts list view.

## About Deferred Login

Beginning in Mobile SDK 7.0, you let Mobile SDK decide when it’s necessary to show the login dialog. By calling `AuthHelper.loginIfRequired`, you nudge the SDK to consider whether the user has valid OAuth tokens. If not, Mobile SDK takes your advice and prompts the user to log in.

You can defer login to any point after the scene has connected. To defer authentication:

1.  In the Xcode editor, open the `SceneDelegate` class.
2.  In the `scene(_:willConnectTo:options:)` method, remove the `AuthHelper.loginIfRequired` call, but _keep the code that’s inside the completion block_:

    ```nolang
    //AuthHelper.loginIfRequired(scene) {
        self.setupRootViewController() // Keep this call in scene(_:willConnectTo:options:)
    //}
    ```

3.  Call `AuthHelper.loginIfRequired(scene) { }` at the desired point of deferred login, passing the connected scene. To ensure that operations occur in the proper order, put the code that requires authentication in the completion block.

  


