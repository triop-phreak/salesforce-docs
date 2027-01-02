---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fb96b4bfb4d09e9146b82c72369e106a0957c2ecb9829aea8ac4cf374740800
title: Android Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/mobile-integration/configure-mobile-personalization/personalize-mobile-experiences-android.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79a1cf3b3713170a6a9a5697817e90eb5580d61f11923109775e7af9c7b37a07
products:
  - Salesforce Personalization
---
# Android Integration

Configure the Android app to identify users and manage consent settings, enabling you to request and display content tailored to specific user interactions.

1. [Install the SDK](#install-the-sdk)
2. [Initialize the Data 360 and Personalization Modules](#initialize-the-data-360-and-personalization-modules)
3. [Request Personalization](#request-personalization)
4. [Access Responses](#access-responses)
5. [Error Handling](#error-handling)

## Install the SDK

Integrate the Personalization module into your Android project by updating your Gradle configuration files.

1. Update the Personalization repository in your module-level `build.gradle` file.

```kotlin
repositories {
  maven {
    url "https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/repository"
  }
  maven {
    url "https://salesforce-marketingcloud.github.io/mobile-sdk-cdp-android/repository"
  }
  maven {
    url "https://salesforce-marketingcloud.github.io/Personalization-Android/repository"
  }
}
```

2. Add the SDK dependencies to your app's `build.gradle` file.

```kotlin
dependencies {
    // Personalization SDK (includes SFMC SDK and CDP SDK dependencies)
    implementation 'com.salesforce.personalization:sdk:3.+'
}
```

## Initialize the Data 360 and Personalization Modules

The host app owns SDK initialization. Initialize both the [Data 360 module](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-initialization.html) and the Personalization module in your `Application.onCreate()`, before making any `fetchDecisions` calls.

```kotlin
import com.salesforce.marketingcloud.cdp.CdpConfig
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdkModuleConfig
import com.salesforce.personalization.PersonalizationConfig

/* Initialization of the CDP module for data collection */
val flushRate = EventFlushRate.Quantity(quantity = 1)
val cdpConfig = CdpConfig.Builder(
    context = this,
    appId = "<Your CDP App ID>", // Your CDP Mobile Connector app ID
    endpoint = "<Your CDP Endpoint>" // Your CDP Mobile Connector endpoint
).eventFlushRate(flushRate)
 .build()

/* Initialization of the personalization module with needed configuration */
val personalizationConfig = PersonalizationConfig.Builder(this)
    // Optionally define your dataspace. The "default" data space is used if you don't explicitly provide one.
    .dataspace("myDataspaceApiName")
    .build()

/* The CDP and Personalization configurations initialized above are provided to SFMCSdk.configure */
SFMCSdk.configure(this, SFMCSdkModuleConfig.build {
    cdpModuleConfig = cdpConfig
    personalizationModuleConfig = personalizationConfig
})
{ initStatus ->
    Log.d(TAG, "SDK initialized: ${initStatus.status}")
}
```

**note:** In your production application, you must explicitly manage user consent using the solution provided in the Engagement Mobile SDK. See [Data 360 Consent Management](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-consent-management.html).

### Considerations

- Call this initialization once, from `Application.onCreate()` - not from an `Activity` or `Fragment` - so the SDK is ready before any screen requests decisions.
- Use the same context instance (`this`, referring to the `Application`) for both `CdpConfig.Builder` and `PersonalizationConfig.Builder`.
- The system uses the `default` data space if you don't explicitly provide one.
- To enable debug logging during development, add this snippet before `SFMCSdk.configure(...)`, so logging is active for the whole init sequence. Make sure this setting is disabled or removed before building your application for production.

  ```kotlin
  SFMCSdk.setLogging(DEBUG, AndroidLogger())
  ```

  For more information on logging, see [Logging and Debugging](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-logging-and-debugging.html).

## Request Personalization

The `fetchDecisions` method enables you to interact with the Decisioning API and request one or more personalizations for specific areas of your mobile application. The SDK provides two methods for fetching personalization decisions: suspend functions (recommended) and callbacks.

### Use a Suspend Function to Fetch Decisions (Recommended, Kotlin Only)

Call `fetchDecisions` within a coroutine scope to handle personalization requests asynchronously.

```kotlin
import com.salesforce.personalization.PersonalizationSdk
import com.salesforce.personalization.errors.PersonalizationException
import com.salesforce.personalization.http.DecisionsRequestContext
import com.salesforce.personalization.http.DecisionsResponse
import com.salesforce.personalization.utils.Result

// In a coroutine scope (ViewModel, LaunchedEffect, and so on.)
val result = PersonalizationSdk.fetchDecisions(
    personalizationPointNames = listOf("point1", "point2"),
    // Optionally use additional context to influence the decisions.
    // See "Request Personalization By Using Context" for details.
    decisionsRequestContext = decisionsRequestContext, // Optional
    timeoutMs = 10000L // Optional: 10 seconds (default: 10s)
)

when (result) {
    is Result.Success -> {
        // Handle successful response
        val response: DecisionsResponse = result.output
        // Process personalizations...
    }
    is Result.Failure -> {
        // Handle error
        val exception: PersonalizationException = result.throwable
        Log.e(TAG, "Personalization failed: ${exception.message}")
    }
}
```

| Parameter                 | Description                                                                                                                                                                    |
| :------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| personalizationPointNames | A list of at least one personalization point API Name (not the display label) for which you want to return decisions.                                                          |
| decisionsRequestContext   | (Optional) Additional context information. See [Request Personalization By Using Context](#request-personalization-by-using-context). If you don't have any context, pass nil. |
| timeoutMs                 | (Optional) The duration, in seconds, before the fetch task times out. The default is 10 seconds.                                                                               |

**note:** Grouping personalization point names by datagraph is the responsibility of the caller. This method does not automatically group or separate requests based on datagraph configuration. See [Request Personalization](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/decisioning-api-request-personalization.html#body).

### Use a Callback to Fetch Decisions

If your architecture does not support coroutines, use the callback-based implementation of `fetchDecisions` to handle responses.

```kotlin
import com.salesforce.personalization.PersonalizationSdk
import com.salesforce.personalization.errors.PersonalizationException
import com.salesforce.personalization.http.DecisionsRequestContext
import com.salesforce.personalization.http.DecisionsResponse
import com.salesforce.personalization.utils.Result

PersonalizationSdk.fetchDecisions(
    scope = lifecycleScope, // or viewModelScope, rememberCoroutineScope(), and so on.
    personalizationPointNames = listOf("point1", "point2"),
    // Optionally use additional context to influence the decisions.
    // See "Request Personalization By Using Context" for details.
    decisionsRequestContext = decisionsRequestContext,
    timeoutMs = 10000L, // Optional: 10 seconds (default: 10s)
    callbackDispatcher = Dispatchers.Main, // Optional dispatcher for callback. (Defaults to Dispatchers.Main.)
    callback = { result ->
        when (result) {
            is Result.Success -> {
                // Handle successful response
                val response: DecisionsResponse = result.output
                // Process personalizations...
            }
            is Result.Failure -> {
                // Handle error
                val exception: PersonalizationException = result.throwable
                Log.e(TAG, "Personalization failed: ${exception.message}")
            }
        }
    }
)
```

| Parameter                 | Description                                                                                                                                                                                       |
| :------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| personalizationPointNames | A list of at least one personalization point API Name (not the display label) for which you want to return decisions.                                                                             |
| context                   | (Optional) Additional context information. See [Request Personalization By Using Context](#request-personalization-by-using-context). If you don't have any context, pass nil.                    |
| timeoutMs                 | (Optional) The duration, in seconds, before the fetch task times out. The default is 10 seconds.                                                                                                  |
| callbackDispatcher        | (Optional) The dispatcher for callback. The default is `Dispatchers.Main`.                                                                                                                        |
| callback                  | Function that executes when the fetch operation completes. The callback receives a `Result` object containing either a `DecisionsResponse` on success or a `PersonalizationException` on failure. |

**note:** Grouping personalization point names by datagraph is the responsibility of the caller. This method does not automatically group or separate requests based on datagraph configuration. See [Request Personalization](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/decisioning-api-request-personalization.html#body).

### Request Personalization By Using Context

You can use additional context to influence personalization decisions. Use this method only if you have specific context available to affect the decisions. To know about context variables and how they can be used, see [Filter Recommendations Using Dynamic Context Variables](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filter_using_dynamic_variable.htm).

Construct a `DecisionsRequestContext` object and use the required context.

```kotlin
import com.salesforce.personalization.http.DecisionsRequestContext

/* Optionally use a request context */
val decisionsRequestContext = DecisionsRequestContext.Builder()
    // Optionally define the anchor item for your recommendations
    .anchorId("PRODUCT_123")

    // Optionally define type of an anchor item
    .anchorDmoName("ssot__GoodsProduct__dlm")

    // Optionally define the contextual attributes and their values
    .contextualAttribute(name: "category", value: "shoes")
    .contextualAttribute(name: "color", value: "red")

    .build()
```

For the `DecisionsRequestContext` builder, optionally add the following fields.

| Optional Field        | Description                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| :-------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `anchorID`            | The unique identifier of the specific item the user is currently viewing. This is helpful in context-aware strategies, such as "People who bought this item also bought…"                                                                                                                                                                                                                                                                       |
| `anchorDmoName`       | The API Name of the DMO that corresponds to the anchorId. This tells the system what kind of item the anchor is. The DMO name should correspond to the actual one set up in Data 360. Example: `ssot__GoodsProduct__dlm`. If omitted, the system infers the anchor type from `anchorId` automatically.                                                                                                                                          |
| `contextualAttribute` | Run-time attributes that help refine recommendation responses and enable advanced filtering logic in your recommenders. To pass multiple attributes, you need to chain a separate method call for each specific key-value pair. For information on contextual attributes, see [Filter Recommendations Using Dynamic Context Variables](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filter_using_dynamic_variable.htm). |

The `fetchDecisions` method interacts with the Decisioning API and requests one or more personalizations for specific areas of your mobile application.

```kotlin
import com.salesforce.personalization.PersonalizationSdk
import com.salesforce.personalization.http.DecisionsRequestContext

// In a coroutine scope (suspend function)
val result = PersonalizationSdk.fetchDecisions(
    personalizationPointNames = listOf("Hero_Banner", "Footer_Promo"),
    decisionsRequestContext = decisionsRequestContext
    // Applies to ALL personalization points above
)
```

## Access Responses

The `fetchDecisions` method returns a `DecisionsResponse` object. This object contains both the raw list of personalizations and an optimized dictionary lookup.

### `DecisionsResponse` Structure

| Field                  | Type                                            | Description                                                                                                       |
| :--------------------- | :---------------------------------------------- | :---------------------------------------------------------------------------------------------------------------- |
| requestId              | String                                          | The unique identifier associated with the underlying network request, useful for diagnostics.                     |
| personalizations       | `List<DecisionsResponsePersonalization>`        | A list of all personalization objects returned.                                                                   |
| personalizationsByName | `Map<String, DecisionsResponsePersonalization>` | A dictionary of personalization points indexed by name. We recommend this instead of a list for efficient access. |

### `DecisionsResponsePersonalization` Structure

Each item in the `personalizations` list (accessible via `personalizationsByName`) represents the content returned for a specific personalization point:

| Field                    | Type                                   | Description                                                                                                                        |
| :----------------------- | :------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------- |
| `personalizationId`      | String                                 | The unique ID of the personalization.                                                                                              |
| personalizationPointName | String                                 | The name of the personalization point requested.                                                                                   |
| `personalizationPointId` | String                                 | The ID of the personalization point.                                                                                               |
| attributes               | Map\<String, JsonElement\>             | Mapped JSON object of attributes (metadata) returned for this personalization. The schema is defined by the personalization setup. |
| data                     | List\<DecisionsResponseContentObject\> | The JSON object with content items (the actual personalized content).                                                              |
| decisionId               | String?                                | (Optional) The unique identifier for the specific decision made by the server.                                                     |

### Example to Access Response Content

```kotlin
import com.salesforce.personalization.http.DecisionsResponse
import com.salesforce.personalization.http.DecisionsResponsePersonalization
import com.salesforce.personalization.http.DecisionsResponseContentObject

val response: DecisionsResponse = result.output

// Using lookup (preferred)
val homeHero = response.personalizationsByName["homeHero"]

if (homeHero != null) {
    // Access attributes
    // Safe string extraction
    val intro = homeHero.attributes["IntroductionText"]
        ?.takeIf { it is JsonPrimitive && it.isString }
        ?.let { (it as JsonPrimitive).content }

    // Safe number extraction
    val priority = homeHero.attributes["priority"]
        ?.takeIf { it is JsonPrimitive && it.isString }
        ?.let { (it as JsonPrimitive).content?.toIntOrNull() }

    // Access content objects
    homeHero.data.forEach { contentObj ->
        val contentId = contentObj.personalizationContentId

        val title = contentObj["title"]
            ?.takeIf { it is JsonPrimitive && it.isString }
            ?.let { (it as JsonPrimitive).content }
            ?: "Default Title"

        val imageUrl = contentObj["imageUrl"]
            ?.takeIf { it is JsonPrimitive && it.isString }
            ?.let { (it as JsonPrimitive).content }

        // Check if key exists
        if (contentObj.containsKey("description")) {
            val description = contentObj["description"]
                ?.takeIf { it is JsonPrimitive && it.isString }
                ?.let { (it as JsonPrimitive).content }
        }

        // Get all available keys
        val allKeys = contentObj.keys()
    }
}

// Iterate all personalizations
response.personalizations.forEach { personalization ->
    println("Point: ${personalization.personalizationPointName}")
    println("Items: ${personalization.data.size}")
}
```

In the example, `fetchDecisions` sends the user context to the server to request content for both `homeHero` and `product_recs` simultaneously. After the response arrives, `personalizationsByName` allows you to access the results for each point independently.

## Error Handling

Implement error handling for decision fetching. We recommend logging the exception.

```kotlin
import com.salesforce.personalization.PersonalizationSdk
import com.salesforce.personalization.errors.PersonalizationException
import com.salesforce.personalization.http.DecisionsResponse
import com.salesforce.personalization.utils.Result

// Simple Error Handling (Recommended)

val result = PersonalizationSdk.fetchDecisions(listOf(pointName))
when (result) {
    is Result.Success -> {
        // Handle success
        val response = result.output
        // Process personalizations...
    }
    is Result.Failure -> {
        // Log the error - no need to differentiate exception types for most use cases
        Log.e(TAG, "Personalization failed: ${result.throwable.message}", result.throwable)
    }
}

// Detailed Error Handling (Optional)

val result = PersonalizationSdk.fetchDecisions(listOf(pointName))
when (result) {
    is Result.Success -> {
        // Handle success
    }
    is Result.Failure -> {
        val exception = result.throwable

        // Optional: Differentiate by exception type if needed
        when (exception.type) {
            PersonalizationException.Type.TIMEOUT -> {
                Log.e(TAG, "Request timeout: ${exception.reason}")
                // Show retry option to user
            }
            PersonalizationException.Type.NETWORK -> {
                Log.e(TAG, "Network error: ${exception.reason}")
                // Show offline message
            }
            else -> {
                Log.e(TAG, "Personalization error: ${exception.message}")
            }
        }
    }
}
```
