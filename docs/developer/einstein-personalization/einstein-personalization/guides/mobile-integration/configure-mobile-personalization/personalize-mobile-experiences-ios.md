---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6ff24de8f9fe596a2fb3a5bccd31e6dd504012e973f46b0bff59e6e0d93224f
title: iOS Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/mobile-integration/configure-mobile-personalization/personalize-mobile-experiences-ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97b58fb9d085cfc274c140e1a2428fd07f37dc02dedc28b8ecb06b2dbe1016f9
products:
  - Salesforce Personalization
---
# iOS Integration

Configure the iOS app to identify users and manage consent settings, enabling you to request and display content tailored to specific user interactions.

1. [Install the SDK](#install-the-sdk)
2. [Initialize the Data 360 and Personalization Modules](#initialize-the-data-360-and-personalization-modules)
3. [Request Personalization](#request-personalization)
4. [Access Responses](#access-responses)
5. [Example with Request and Response](#example-with-request-and-response)
6. [Error Handling](#error-handling)

## Install the SDK

Add the Personalization module to your Xcode project using Swift Package Manager or CocoaPods.

1. Install the Personalization module using either the Swift Package Manager (SPM) or Cocoapods. The Data 360 (CDP) module is pulled in automatically as a transitive dependency - you don't install it separately.

   - **Swift Package Manager** In Xcode, add this repository to your Xcode project.
     `https://github.com/salesforce-marketingcloud/Personalization-IOS`

   - **Cocoapods** Include this pod in your Podfile. See [Personalization-IOS](https://cocoapods.org/pods/Salesforce-Personalization).
     `pod 'Salesforce-Personalization'`

2. Integrate Data 360 (CDP) behavior tracking, consent, and identity for your app. See [Install the SDK](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk.html#install-the-sdk).

## Initialize the Data 360 and Personalization Modules

The host app owns SDK initialization. Initialize both the [Data 360 module](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-initialization.html) and the Personalization module in your app delegate's `application(_:didFinishLaunchingWithOptions:)`, before making any `fetchDecisions` calls.

```swift
import SFMCSDK
import Cdp
import Personalization

/* Initialization of the CDP module for data collection */
let flushRate = EventFlushRate.Quantity(quantity = 1)

let cdpConfig = CdpConfigBuilder(
    appId: "<Your Data 360 Connector appId>",
    endpoint: "<Your Data 360 Connector endpoint>")
    .eventFlushRate(flushRate)
    .build()

/* Create an instance of a personalization module configuration */
let personalizationConfig = PersonalizationConfigBuilder()
    // Optionally define your dataspace. The "default" data space is used if you don't explicitly provide one.
    .dataspace("myDataspaceApiName")
    .build()

/* Combine both CDP and Personalization configurations using ConfigBuilder, then initialize the SDK */
let sdkConfig = ConfigBuilder()
    .setCdp(config: cdpConfig)
    .setPersonalization(config: personalizationConfig)
    .build()

SFMCSdk.initializeSdk(sdkConfig) { statuses in
    // Handle module initialization statuses
    statuses.forEach { status in
        SFMCSdkLogger.shared.logMessage(
            level: .debug,
            subsystem: .module(value: status.moduleName),
            category: .module,
            message: "Module \(status.moduleName.rawValue) result \(status.initStatus.rawValue)"
        )
    }
}
```

**note:** In your production application, you must explicitly manage user consent using the solution provided in the Engagement Mobile SDK. See [Data 360 Consent Management](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-consent-management.html).

### Considerations

- Call this initialization once, from `application(_:didFinishLaunchingWithOptions:)` - not from a view controller - so the SDK is ready before any screen requests decisions.
- The system uses the `default` data space if you don't explicitly provide one.
- To enable debug logging during development, add this snippet before `SFMCSdk.initializeSdk(...)`, so logging is active for the whole init sequence. Make sure this setting is disabled or removed before building your application for production.

  ```swift
  SFMCSdk.setLogger(logLevel: .debug)
  ```

  For more information on logging, see [Logging and Debugging](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-logging-and-debugging.html).

## Request Personalization

To retrieve personalization decisions, call `fetchDecisions()` with the personalization point API Names.

```swift
import Personalization

let response = try await PersonalizationModule.fetchDecisions(
    personalizationPointNames: ["homeHero", "productRecommendations"]
)
```

The `fetchDecisions` method enables you to interact with the Decisioning API and request one or more personalizations for specific areas of your mobile application.

### Method Signature

Use the `fetchDecisions` method structure to define how your app requests and receives personalization decisions.

```swift
@objc public static func fetchDecisions(
    personalizationPointNames: [String],
    decisionsRequestContext: DecisionsRequestContext? = nil,
    timeoutSeconds: TimeInterval = 10) async throws -> DecisionsResponse
```

| Parameter                 | Description                                                                                                                                                                    |
| :------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| personalizationPointNames | List of at least one personalization point API Name (not the display label) for which you want to return decisions.                                                            |
| context                   | (Optional) Additional context information. If you don't have any context, pass nil. See [Request Personalization By Using Context](#request-personalization-by-using-context). |
| timeoutSeconds            | (Optional) The duration, in seconds, before the fetch task times out. The default is 10 seconds.                                                                               |

If successful, this request returns a `DecisionsResponse` object. If the task is canceled, it throws a `PersonalizationError`, or a `CancellationError` error.

### Request Personalization By Using Context

You can use additional context to influence personalization decisions. Use this method only if you have specific context available to affect the decisions. To know about context variables and how they can be used, see [Filter Recommendations Using Dynamic Context Variables](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filter_using_dynamic_variable.htm).

```swift
/* Optionally use a request context */
let decisionsRequestContext = DecisionsRequestContextBuilder()
    // Optionally define the anchor item for your recommendations
    .anchorId("PRODUCT_123")

    // Optionally define type of an anchor item
    .anchorDmoName("ssot__GoodsProduct__dlm")

    // Optionally define the contextual attributes and their values
    .contextualAttribute(name: "category", value: "shoes")
    .contextualAttribute(name: "color", value: "red")

    .build()

let response = try await PersonalizationModule.fetchDecisions(
    personalizationPointNames: [pointName],
    context: decisionsRequestContext
)
```

For the `DecisionsRequestContext` builder, you can optionally add these fields.

| Optional Field        | Description                                                                                                                                                                                                                                                                                                                                                                                                                         |
| :-------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `anchorID`            | The unique identifier of the specific item the user is currently viewing. This is helpful in context-aware strategies, such as "People who bought this item also bought…"                                                                                                                                                                                                                                                           |
| `anchorDmoName`       | The API Name of the DMO or the name of the item type (for example, Product or Article) that corresponds to the anchorId. This tells the system what kind of item the anchor is. The DMO name should correspond to the actual one set up in Data 360. Example: `ssot__GoodsProduct__dlm`. If omitted, the system infers the anchor type from `anchorId` automatically.                                                               |
| `contextualAttribute` | Run-time attributes that help refine recommendation responses and enable advanced filtering logic in your recommenders. To pass multiple attributes, chain a separate method call for each specific key-value pair. For information on contextual attributes, see [Filter Recommendations Using Dynamic Context Variables](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filter_using_dynamic_variable.htm). |

The `fetchDecisions` method interacts with the Decisioning API and requests one or more personalizations for specific areas of your mobile application.

```swift
let response = try await PersonalizationModule.fetchDecisions(
    personalizationPointNames: ["Hero_Banner", "Footer_Promo"],
    context: decisionsRequestContext
    // Applies to ALL personalization points above
)
```

## Access Responses

The `fetchDecisions` method returns a `DecisionsResponse` object. This object contains both the raw list of personalizations and an optimized dictionary lookup.

### `DecisionsResponse` Structure

| Field                  | Type                                         | Description                                                                                                       |
| :--------------------- | :------------------------------------------- | :---------------------------------------------------------------------------------------------------------------- |
| requestId              | String                                       | The identifier associated with the underlying network request, useful for diagnostics.                            |
| personalizations       | \[DecisionsResponsePersonalization\]         | A list of all personalization objects returned.                                                                   |
| personalizationsByName | \[String: DecisionsResponsePersonalization\] | A dictionary of personalization points indexed by name. We recommend this instead of a list for efficient access. |

### `DecisionsResponsePersonalization` Structure

Each item in the `personalizations` list (accessible via `personalizationsByName`) represents the content returned for a specific personalization point:

| Field                    | Type                               | Description                                                                                                                                        |
| :----------------------- | :--------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------- |
| personalizationPointName | String                             | The name of the personalization point requested.                                                                                                   |
| attributes               | \[String: Any\]                    | The dictionary of attributes (metadata) returned for this personalization. The schema is defined by the personalization setup.                     |
| data                     | \[DecisionsResponseContentObject\] | A list of content items (the actual personalized content).                                                                                         |
| decisionId               | String?                            | The optional identifier for the specific decision made by the server.                                                                              |
| `personalizationId`      | String                             | The unique identifier for specific personalization result. This identifier can be used for tracking, analytics, or correlation with other systems. |

### Example to Access Response Content

```swift
let response = try await PersonalizationModule.fetchDecisions(
    personalizationPointNames: ["homeHero", "productRecs"]
)

// Using dictionary lookup (preferred) for a specific personalization point
if let homeHero = response.personalizationsByName["homeHero"] {
    // Access personalization attributes
    if let title = homeHero.attributes["title"] as? String {
        print("Title: \(title)")
    }

    // Access recommended items
    for item in homeHero.data {
        print("Content ID: \(item.personalizationContentId)")
        // Access item properties...
    }
}

// Or iterate through all personalizations
for personalization in response.personalizations {
    print("Point: \(personalization.personalizationPointName)")
    print("Items: \(personalization.data.count)")
}
```

In the example, `fetchDecisions` sends the user context to the server to request content for both `homeHero` and `product_recs` simultaneously. Once the response arrives, `personalizationsByName` allows you to access the results for each point independently.

## Example with Request and Response

```swift
import Personalization

// DecisionsRequestContext is optional. We recommend including it only when necessary.
let decisionsRequestContext = DecisionsRequestContextBuilder()
    // Optionally define the anchor item for your recommendations.
    .anchorId("PRODUCT_123")

    // Optionally define the API name of the DMO of the anchor item.
    .anchorDmoName("ssot__GoodsProduct__dlm")

    // Optionally define the contextual attributes and their values.
    .contextualAttribute(name: "category", value: "shoes")
    .contextualAttribute(name: "color", value: "red")

    .build()

// This example ignores error details. To capture error information, see the Error Handling section.
guard let response = try? await PersonalizationModule.fetchDecisions(
    // Supports multiple points, as desired.
    personalizationPointNames: ["Product_Recs", "Footer_Promo"],
    // Applies to ALL personalization points above.
    decisionsRequestContext: decisionsRequestContext
) else {
    return
}

if let productRecs = response.personalizationsByName["Product_Recs"] {
    // Retrieve and validate the IntroductionText attribute from the response template. We recommend setting a fallback value.
    guard let rawValue = productRecs.attributes["IntroductionText"] as? String, !rawValue.isEmpty else {
        // Or use your custom logger.
        print("Product_Recs personalization: IntroductionText: Not found, not string, or empty, using fallback value.")
        return
    }
    let introText = rawValue
    // Use introText for your requirements (this example just prints).
    print("Product_Recs personalization: IntroductionText: \(introText)")
    // ... repeat for other attributes.

    // Loop through your recommended items.
    productRecs.data.enumerated().forEach { (index, contentObject) in
        // This example shows no fallback value.
        if let itemName = contentObject["Name"] as? String, !itemName.isEmpty {
            // Use itemName for your requirements (this example just prints).
            print("Product_Recs data[\(index)]: itemName: \(itemName)")
        } else {
            // Or use your custom logger.
            print("Product_Recs data[\(index)]: itemName: Not found, not string, or empty.")
        }
        // ...similarly repeat for other contentObject properties.
    }

} else {
    // Or use your custom logger.
    print("No personalization for point Product_Recs")
    return
}

if let footerPromo = response.personalizationsByName["Footer_Promo"] {
    // ...Obtain and validate expected attributes as demonstrated above.
} else {
    // Or use your custom logger.
    print("No personalization for point Footer_Promo")
    return
}
```

## Error Handling

Implement error handling for decision fetching. We recommend logging the exception.

### Swift

```swift
// Simple Error Handling (Recommended)

guard let response = try? await PersonalizationModule.fetchDecisions(
    personalizationPointNames: ["homeHero"]
) else {
    return // Handle failure
}
// Use response...

// Detailed Error Handling (Optional)

do {
    let response = try await PersonalizationModule.fetchDecisions(
        personalizationPointNames: ["homeHero"]
    )
    // Use response...
} catch PersonalizationError.initialization(let reason) {
    print("Initialization error: \(reason)")
} catch PersonalizationError.consent(let reason) {
    print("Consent error: \(reason)")
} catch PersonalizationError.timeout(let reason) {
    print("Timeout error: \(reason)")
} catch PersonalizationError.responseInvalid(let reason) {
    print("Response invalid: \(reason)")
} catch is CancellationError {
    print("Task was cancelled")
} catch {
    print("Other error: \(error)")
}
```

### Objective-C

```
NSError *error = nil;
SFPDecisionsResponse *response = [SFPersonalizationModule
    fetchDecisionsWithPersonalizationPointNames:@[@"homeHero"]
    context:nil
    timeoutSeconds:10.0
    error:&error];
if (error) {
    // Check error.domain and error.code
    // See PersonalizationErrorInfo.domain and PersonalizationErrorCode
    NSLog(@"Error: %@", error);
} else {
    // Use response...
}
```
