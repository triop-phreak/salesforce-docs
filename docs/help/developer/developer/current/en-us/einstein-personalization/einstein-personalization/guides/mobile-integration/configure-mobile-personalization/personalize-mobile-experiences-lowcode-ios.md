---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87dac7d7a2a62e8d38a0944bf1f09e914d9c164f28611f20fcffefe989b0715f
title: iOS Low-Code Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/mobile-integration/configure-mobile-personalization/personalize-mobile-experiences-lowcode-ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3a0712be47d63289eb15f4ed877dd98e1edcde13f2c1e95a89ed6a1d43a8062
products:
  - Salesforce Personalization
---
# iOS Low-Code Integration

Use the LowCodeMobile iOS SDK to display personalized content in your iOS app with minimal setup. The SDK renders out-of-the-box Banner and Recommendations components and supports custom components for fully custom UI.

1. [Install the SDK](#install-the-sdk)
2. [Initialize the SDK](#initialize-the-sdk)
3. [Display a Content Zone](#display-a-content-zone)
4. [Out-of-the-Box Components](#out-of-the-box-components)
5. [Custom Components](#custom-components)
6. [Engagement Tracking](#engagement-tracking)
7. [Preview](#preview)
8. [Design-Time Rendering](#design-time-rendering)
9. [Error Handling](#error-handling)

## Install the SDK

### Swift Package Manager

In Xcode, add the LowCodeMobile package to your project. The Personalization, Data 360, and Salesforce Marketing Cloud SDK packages are pulled in transitively. Xcode limits updates to within the same major version by default when you specify the package.

```
https://github.com/salesforce-marketingcloud/LowCode-IOS
```

Selecting your app target when adding the package should automatically add the `LowCodeMobile` framework to it, but it's worth confirming under General > Frameworks, Libraries, and Embedded Content.

### CocoaPods

Add the pods to your app's Podfile. The Personalization, Data 360, and Salesforce Marketing Cloud SDK packages are pulled in transitively. Limit updates to within the same major version to avoid unexpected breaking changes:

```
pod 'Salesforce-LowCodeMobile', '~> 1.2'
```

Then run:

```shell
pod install
```

Open the `.xcworkspace` file, then clean and build.

### Required SDK Levels

Your app's SDK levels must meet or exceed the following minimums.

| Setting               | Required |
| :-------------------- | :------- |
| iOS deployment target | 15.0+    |
| Xcode                 | 26.2+    |
| Swift                 | 5.9+     |

## Initialize the SDK

The host app owns SDK initialization. Initialize both the Data 360 (CDP) and Personalization modules early in your application lifecycle: in SwiftUI, call this from your `App` type's `init()`; in UIKit, call it from `AppDelegate.application(_:didFinishLaunchingWithOptions:)`. The SDK queues any content zone requests made before initialization completes, so you do not need to gate your UI on init status.

```swift
import SFMCSDK
import Cdp
import Personalization

// Send every event to Data 360 in Real Time
let flushRate = EventFlushRateQuantity(quantity: 1)

let cdpConfig = CdpConfigBuilder(
    appId: "<Your Data 360 App ID>",
    endpoint: "<Your Tenant Specific Endpoint>")
    .eventFlushRate(flushRate)
    .build()

let personalizationConfig = PersonalizationConfigBuilder()
    .dataspace("default") // Replace with your dataspace if not using default
    .cdnUrl("<Your CDN URL>")
    .build()

let sdkConfig = ConfigBuilder()
    .setCdp(config: cdpConfig)
    .setPersonalization(config: personalizationConfig)
    .build()

SFMCSdk.initializeSdk(sdkConfig) { statuses in
    statuses.forEach { status in
        print("Module \(status.moduleName.rawValue) initialized: \(status.initStatus.rawValue)")
    }
}
```

**note:** In your production application, you must explicitly manage user consent using the solution provided in the Engagement Mobile SDK. See [Data 360 Consent Management](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-consent-management.html).

### Considerations

- Replace `<Your CDP App ID>`, `<Your CDP Endpoint>`, and `<Your CDN URL>` with the values provided by your Salesforce Marketing Cloud administrator.
- To avoid committing credentials, read these values from `Info.plist` or a build configuration file.
- To enable debug logging during development, add `SFMCSdk.setLogger(logLevel: .debug)` before `SFMCSdk.initializeSdk(...)`, so logging is active for the whole init sequence. Remove this before building for production.

## Display a Content Zone

Once the SDK is initialized, use `ContentZone` in your SwiftUI views to display personalized content.

Pass the content zone identifier and a list of components the zone is allowed to render. The SDK fetches a decision from the backend, matches the component name returned, and renders the matching component.

After adding a ContentZone to your app code, create the matching content zone record in Salesforce Personalization. See [Set Up Mobile Content Zones](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_content_zones_register.htm) for instructions on defining personalization points, assigning components, and configuring engagement definitions.

### SwiftUI

```swift
import LowCodeMobile

struct HomeView: View {
    var body: some View {
        ContentZone(
            name: "HomeScreen",
            allowedComponents: [
                SalesforceBanner(),
                SalesforceRecommendations()
            ]
        )
    }
}
```

`ContentZone` is a standard SwiftUI view - place it anywhere in your layout alongside other content. The [Pull-to-refresh](#pull-to-refresh) example below shows it embedded within a scrollable screen.

### ContentZone Parameters

| Parameter                 | Required | Description                                                                                                  |
| :------------------------ | :------- | :----------------------------------------------------------------------------------------------------------- |
| `name`                    | Yes      | The content zone identifier, matching your backend configuration (case-sensitive).                           |
| `allowedComponents`       | Yes      | The `Components` the zone may render. If the backend returns a name not in this list, the fallback is shown. |
| `decisionsRequestContext` | No       | Optional context to bias personalization decisions.                                                          |
| `timeoutSeconds`          | No       | Fetch timeout in seconds. Default: 10.                                                                       |
| `controller`              | No       | `ContentZoneController` for programmatic refresh.                                                            |
| `loading`                 | No       | View shown while content is loading.                                                                         |
| `fallback`                | No       | View shown when content cannot be loaded or no component matches.                                            |

### Pull-to-refresh

Use a `ContentZoneController` to refresh the zone programmatically:

```swift
struct HomeScreen: View {
    @StateObject var zoneController = ContentZoneController()

    var body: some View {
        ScrollView {
            Text("Welcome back!") // Other content in your screen

            ContentZone(
                name: "HomeScreen",
                controller: zoneController,
                allowedComponents: [SalesforceBanner(), SalesforceRecommendations()]
            )

            // Additional content below the zone
        }
        .refreshable {
            await zoneController.refresh()
        }
    }
}
```

## Out-of-the-Box Components

The SDK ships with two pre-built components - `SalesforceBanner` and `SalesforceRecommendations` - that handle layout, styling, and configuration-driven engagement tracking out of the box. Use these when you want to display personalized content without writing a custom UI. Both support an `onTap` callback for custom tap handling; by default, tapping opens the `ctaUrl` if one is provided by the backend.

These components are available out-of-the-box in the UI and are registered under the names `"Salesforce_Banner"` and `"Salesforce_Recommendations"`.

### SalesforceBanner

```swift
ContentZone(
    name: "HomeScreen",
    allowedComponents: [
        SalesforceBanner(
            onTap: { model in
                // Custom tap handling - default behavior opens ctaUrl if provided
                print("Banner tapped: \(model.header)")
            }
        )
    ],
    loading: { ProgressView() },
    fallback: { _ in Text("Content unavailable") }
)
```

### SalesforceRecommendations

Pass a `DecisionsRequestContext` to bias recommendations based on what the user is currently viewing. All fields are optional - if you only supply `anchorId`, the system infers the type automatically.

```swift
let context = DecisionsRequestContextBuilder()
    .anchorId("PRODUCT_123")
    // Optional: explicitly specify the anchor type. If omitted, the system infers it from anchorId.
    .anchorDmoName("ssot__GoodsProduct__dlm")
    .contextualAttribute(name: "category", value: "shoes")
    .build()

ContentZone(
    name: "ProductRecommendations",
    allowedComponents: [
        SalesforceRecommendations(
            onTap: { event in
                // Custom tap handling - default behavior opens ctaUrl if provided
                print("Tapped item: \(event.item.name) at index \(event.index)")
            }
        )
    ],
    decisionsRequestContext: context
)
```

### Custom Styling Example for `SalesforceBanner`

Override the default appearance of out-of-the-box components by passing a style object:

```swift
import LowCodeMobile

ContentZone(
    name: "HomeScreen",
    allowedComponents: [
        SalesforceBanner(
            style: BannerStyle(
                backgroundColor: Color(red: 0.96, green: 0.96, blue: 0.96),
                headerTextColor: Color(red: 0.1, green: 0.1, blue: 0.1),
                contentPadding: 16
            )
        )
    ]
)
```

## Custom Components

Implement the `Component` protocol to render a content zone with your own UI. Each component defines:

- `static var name`: String - The component name that matches the backend experience template name.
- `validateAndCreateComponentModel`(unvalidatedJson:componentContext:) - Decodes and validates the JSON payload and returns a typed model, or throws a PersonalizationError
- `compose`(model:componentContext:) - Returns the SwiftUI view for the component.

### Define a custom component

Define a custom component with its own component name, model, and associated experience template in the backend. Give the component a unique name (for example, `CustomHero`), then create a matching experience template in the Core UI and a matching custom component in your app. Your model's fields and types must match the experience template's schema, though you don't need to use all of them.

```swift
import SwiftUI
import LowCodeMobile
import Personalization

struct HeroModel: ComponentModel {
    let header: String
    let imageUrl: String
    let ctaText: String?
}

struct HeroView: View {
    let model: HeroModel
    let componentContext: ComponentContext

    var body: some View {
        VStack(alignment: .leading) {
            AsyncImage(url: URL(string: model.imageUrl)) { image in
                image.resizable().aspectRatio(contentMode: .fill)
            } placeholder: {
                Color.gray.opacity(0.2)
            }
            .frame(height: 200)
            .clipped()
            Text(model.header)
                .font(.headline)
                .frame(maxWidth: .infinity, alignment: .center)
            if let cta = model.ctaText {
                Text(cta)
                    .font(.subheadline)
                    .frame(maxWidth: .infinity, alignment: .center)
                    .foregroundColor(.blue)
            }
        }
        .onTapGesture {
            // Track clicks when the user taps
            componentContext.trackEngagement(action: EngagementAction.click)
            // You could add a tapUrl to the model and open/route as well
        }
        // Track a view once per personalization
        .sfpTrackEngagementViewOnce(componentContext)
    }
}

class CustomHero: Component {
    public static let name = "CustomHero"
    public typealias Content = HeroView
    public typealias Model = HeroModel

    func validateAndCreateComponentModel(unvalidatedJson: Data, componentContext: ComponentContext) throws -> HeroModel {
        let model = try JSONDecoder().decode(HeroModel.self, from: unvalidatedJson)
        // Optional validations here, e.g. throw when a required field is blank:
        // guard !model.header.isEmpty else {
        //     throw PersonalizationError.responseInvalid("header cannot be blank")
        // }
        return model
    }

    func compose(model: HeroModel, componentContext: ComponentContext) -> Content {
        return HeroView(model: model, componentContext: componentContext)
    }
}

// Usage
ContentZone(
    name: "HomeScreen",
    allowedComponents: [CustomHero()]
)
```

### Define a multi-item custom component

For a component that renders a list (like `SalesforceRecommendations`), use the per-item variants of the engagement functions to report engagement for each item in the list.

```swift
import SwiftUI
import LowCodeMobile
import Personalization

struct ItemListModel: ComponentModel {
    let sectionHeader: String?
    let items: [ItemModel]
}

struct ItemModel: Decodable {
    let id: String
    let title: String
    let imageUrl: String
    let description: String
}

struct ItemListView: View {
    let model: ItemListModel
    let componentContext: ComponentContext

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            // Optional header above all the items
            if let sectionHeader = model.sectionHeader {
                Text(sectionHeader)
                    .font(.headline)
                    .frame(maxWidth: .infinity, alignment: .center)
            }
            // Each item
            ForEach(Array(model.items.enumerated()), id: \.element.id) { index, item in
                ItemView(index: index, model: item, componentContext: componentContext)
            }
        }
    }
}

struct ItemView: View {
    let index: Int
    let model: ItemModel
    let componentContext: ComponentContext

    var body: some View {
        HStack(alignment: .center) {
            // Image on the left
            AsyncImage(url: URL(string: model.imageUrl)) { image in
                image
                    .resizable()
                    .aspectRatio(contentMode: .fill)
                    .clipped()
            } placeholder: {
                Color.gray.opacity(0.2)
            }
            .frame(width: 100, height: 100)
            .clipped()
            // Text on the right
            VStack(alignment: .leading, spacing: 8) {
                Text(model.title)
                    .font(.headline)
                    .lineLimit(1)
                    .truncationMode(.tail)
                Text(model.description)
                    .font(.subheadline)
                    .lineLimit(1)
                    .truncationMode(.tail)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .frame(minHeight: 100)
        .onTapGesture {
            // Track clicks when the user taps
            componentContext.trackEngagementPerItem(index: index, action: EngagementAction.click)
            // You could add a tapUrl to the model and open/route as well
        }
        // Track a view once per personalization, per item
        .sfpTrackEngagementViewOncePerItem(componentContext, index: index)
    }
}

/// Expected to be used in a ContentZone within a scrollable area, ie has a parent ScrollView
class CustomItemList: Component {
    public static let name = "CustomItemList"
    public typealias Content = ItemListView
    public typealias Model = ItemListModel

    func validateAndCreateComponentModel(unvalidatedJson: Data, componentContext: ComponentContext) throws -> ItemListModel {
        let model = try JSONDecoder().decode(ItemListModel.self, from: unvalidatedJson)
        // Optional validations here, e.g. throw if an item is missing a required field
        // throw PersonalizationError.responseInvalid("...")
        return model
    }

    func compose(model: ItemListModel, componentContext: ComponentContext) -> Content {
        return ItemListView(model: model, componentContext: componentContext)
    }
}

// Usage
ContentZone(
    name: "HomeScreen",
    allowedComponents: [CustomItemList()]
)
```

## Engagement Tracking

Before engagement events are recorded, ensure your engagement definitions (View, Click) are configured in the Data 360 mobile connector. See [Set Up Mobile Engagement Tracking](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_engagement_tracking.htm) for instructions on defining engagement actions alongside your components and content zones.

Out-of-the-box components (`SalesforceBanner`, `SalesforceRecommendations`) track `View` and `Click` engagement automatically. These are the only two actions currently supported end-to-end. The SDK accepts custom action strings for future expansion.

For custom components, engagement is not automatic - you must call these methods explicitly from your component code:

| Function                                                       | Use for                                                                                                     |
| :------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------- |
| `componentContext.trackEngagement(action:)`                    | Clicks on a single-item component (e.g. `CustomHero`)                                                       |
| `componentContext.trackEngagementPerItem(index:action:)`       | Clicks on an item within a multi-item component (e.g. `CustomItemList`)                                     |
| `.sfpTrackEngagementViewOnce(componentContext)`                | Views of a single-item component - a View modifier, applied once per personalization                        |
| `.sfpTrackEngagementViewOncePerItem(componentContext, index:)` | Views of an item within a multi-item component - a View modifier, applied once per item per personalization |

See [Define a custom component](#define-a-custom-component) and [Define a multi-item custom component](#define-a-multi-item-custom-component) above for both in use.

## Preview

The SDK supports previewing personalized content via QR code or preview URL. When a URL containing the `sfp-preview` parameter is opened, the SDK renders preview content in all active content zones.

Before using preview, ensure:

1. Your app is configured to handle URL schemes or Universal Links (via Associated Domains and your app's entitlements).
2. The base URL is set in your Data 360 mobile connector configuration.

### SwiftUI

```swift
@main
struct MyApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView() // Your app's root View
                .onOpenURL { url in
                    PersonalizationModule.handlePreviewURL(url)
                }
        }
    }
}
```

### UIKit

The appropriate URL-handling method depends on your app's lifecycle and the iOS versions you support (e.g. `application(_:open:options:)`, `scene(_:openURLContexts:)` for SceneDelegate, or Universal Links via `application(_:continue:restorationHandler:)`). The example below uses the AppDelegate method:

```swift
func application(_ app: UIApplication, open url: URL, options: [UIApplication.OpenURLOptionsKey: Any] = [:]) -> Bool {
    PersonalizationModule.handlePreviewURL(url)
    return true
}
```

## Design-Time Rendering

Use `MockDataContentZone` to render components with mock data for styling and layout without any backend setup or networking. This is not related to QR-code based previewing - it simply lets you see how components look during development.

```swift
#Preview { // SwiftUI design-time rendering - not related to QR-code based previewing
    MockDataContentZone(
        name: "HomeScreen",
        allowedComponents: [SalesforceBanner(), SalesforceRecommendations()],
        mockContent: {
            BannerModel(
                header: "Summer Sale",
                imageUrl: "https://example.com/banner.png",
                ctaText: "Shop Now",
                ctaUrl: "https://example.com/sale"
            )
        }
    )
}
```

To try out your `fallback` view, throw an error from the closure:

```swift
#Preview("Error State") {
    MockDataContentZone(
        name: "HomeScreen",
        allowedComponents: [SalesforceBanner()],
        mockContent: { throw PersonalizationError.timeout("Preview timeout") }
    )
}
```

## Error Handling

The SDK uses the `PersonalizationError` enum for error reporting:

| Error Case         | Description                                               |
| :----------------- | :-------------------------------------------------------- |
| `.unknown`         | An unknown error occurred.                                |
| `.initialization`  | The SDK has not been initialized or failed to initialize. |
| `.consent`         | User consent is not set to opt-in.                        |
| `.requestInvalid`  | The request parameters are invalid.                       |
| `.network`         | A network error occurred during the fetch.                |
| `.responseInvalid` | The server response could not be parsed.                  |
| `.timeout`         | The fetch request exceeded the timeout duration.          |

ContentZone handles errors internally. If no `fallback` is provided, the zone logs the error and shows nothing - this is the typical production behavior. If you want to display fallback content, pass a `fallback` view. The following example is for illustration only - consider what behavior is appropriate for your production app:

```swift
ContentZone(
    name: "HomeScreen",
    allowedComponents: [SalesforceBanner()],
    fallback: { error in
        if let persError = error as? PersonalizationError {
            switch persError {
            case .timeout:
                Text("Request timed out. Pull to refresh.")
            case .network:
                Text("No network connection.")
            default:
                Text("Content unavailable.")
            }
        }
    }
)
```
