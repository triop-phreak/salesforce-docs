---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e314b1c677511dec013ccd562c4e7e3b1ccddb38e1588b559da1472646a6c31e
title: Android Low-Code Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/mobile-integration/configure-mobile-personalization/personalize-mobile-experiences-lowcode-android.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0f0872e68f928d180e16f0b840e4b51e2bd8e7e0e4934dac086bcc585774778
products:
  - Salesforce Personalization
---
# Android Low-Code Integration

Use the LowCodeMobile Android SDK to display personalized content in your Android app with minimal setup. The SDK renders out-of-the-box Banner and Recommendations components and supports custom components for fully custom UI.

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

Add the required Maven repositories to your project-level `settings.gradle.kts` (or `build.gradle`):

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

Add the LowCodeMobile dependencies to your app-level `build.gradle.kts`:

If you are using the out-of-the-box components (the SDK and lowcodemobile dependencies are pulled in automatically):

```kotlin
dependencies {
    implementation("com.salesforce.personalization:ootbcomponents:1.+")
}
```

If you are not using the out-of-the-box components (the SDK dependency is pulled in automatically):

```kotlin
dependencies {
    implementation("com.salesforce.personalization:lowcodemobile:1.+")
}
```

### Required SDK Levels

Your app's SDK levels must meet or exceed the following minimums.

| Setting      | Required         |
| :----------- | :--------------- |
| `minSdk`     | 26 (Android 8.0) |
| `compileSdk` | 36 (Android 16)  |
| Kotlin       | 2.4+             |

## Initialize the SDK

The host app owns SDK initialization. Initialize both the [Data 360 module](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-initialization.html) and Personalization modules in your `Application.onCreate()`. The SDK queues any content zone requests made before initialization completes, so you do not need to gate your UI on init status.

```kotlin
import com.salesforce.marketingcloud.cdp.CdpConfig
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdkModuleConfig
import com.salesforce.personalization.PersonalizationConfig

/* Initialization of the CDP module for data collection */
val flushRate = EventFlushRate.Quantity(quantity = 1)

val cdpConfig = CdpConfig.Builder(
    context = this,
    appId = "<Your Data 360 CDP App ID>", // Your CDP Mobile Connector app ID
    endpoint = "<Your Tenant Specific CDP Endpoint>" // Your CDP Mobile Connector endpoint
).eventFlushRate(flushRate)
 .build()

val personalizationConfig = PersonalizationConfig.Builder(this)
    .dataspace("default") // Optional — defaults to "default" if omitted
    .cdnUrl("<Your CDN URL>") // Your CDN URL from the Mobile Connector
    .build()

/* The CDP and Personalization configurations initialized above are provided to SFMCSdk.configure  */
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

- Replace `"<Your CDP App ID>"`, `"<Your CDP Endpoint>"`, and `"<Your CDN URL>"` with the values provided by your Salesforce Marketing Cloud administrator.
- To avoid committing credentials, read these values from `AndroidManifest.xml` `<meta-data>` entries or a build configuration.
- To enable debug logging during development, add `SFMCSdk.setLogging(LogLevel.DEBUG, AndroidLogger())` before `SFMCSdk.configure(...)`, so logging is active for the whole init sequence. Remove this before building for production.

## Display a Content Zone

Once the SDK is initialized, use the `ContentZone` composable in Jetpack Compose. Pass the content zone identifier and a list of components the zone is allowed to render. The SDK fetches a decision from the backend, matches the component name returned, and renders the matching component.

After adding a ContentZone to your app code, create the matching content zone record in Salesforce Personalization. See [Set Up Mobile Content Zones](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_content_zones_register.htm) for instructions on defining personalization points, assigning components, and configuring engagement definitions.

### Jetpack Compose

```kotlin
import com.salesforce.personalization.lowcodemobile.ContentZone
import com.salesforce.personalization.ootbcomponents.SalesforceBanner
import com.salesforce.personalization.ootbcomponents.SalesforceRecommendations

@Composable
fun HomeScreen() {
    ContentZone(
        name = "HomeScreen",
        allowedComponents = listOf(
            SalesforceBanner(),
            SalesforceRecommendations()
        )
    )
}
```

`ContentZone` is a standard composable - place it anywhere in your layout alongside other content. The [Pull-to-refresh](#pull-to-refresh) example below shows it embedded within a scrollable screen.

The out-of-the-box component names registered internally are `"Salesforce_Banner"` and `"Salesforce_Recommendations"`.

### ContentZone Parameters

| Parameter                 | Required | Description                                                                                                  |
| :------------------------ | :------- | :----------------------------------------------------------------------------------------------------------- |
| `name`                    | Yes      | The content zone identifier, matching your backend configuration (case-sensitive).                           |
| `allowedComponents`       | Yes      | The `Components` the zone may render. If the backend returns a name not in this list, the fallback is shown. |
| `decisionsRequestContext` | No       | Optional context to bias personalization decisions.                                                          |
| `timeoutMs`               | No       | Fetch timeout in milliseconds. Default: 10,000 (10 seconds).                                                 |
| `controller`              | No       | `ContentZoneController` for programmatic refresh.                                                            |
| `loading`                 | No       | Composable shown while content is loading.                                                                   |
| `fallback`                | No       | Composable shown when content cannot be loaded or no component matches.                                      |

### Pull-to-refresh

Use a `ContentZoneController` to refresh the zone programmatically:

```kotlin
import androidx.compose.material3.pulltorefresh.PullToRefreshBox
import androidx.compose.runtime.remember
import com.salesforce.personalization.lowcodemobile.ContentZone
import com.salesforce.personalization.lowcodemobile.ContentZoneController
import com.salesforce.personalization.ootbcomponents.banner.SalesforceBanner
import com.salesforce.personalization.ootbcomponents.recs.SalesforceRecommendations
import kotlinx.coroutines.launch

@Composable
fun HomeScreen() {
    val zoneController = remember { ContentZoneController() }
    var isRefreshing by remember { mutableStateOf(false) }
    val scope = rememberCoroutineScope()

    PullToRefreshBox(
        isRefreshing = isRefreshing,
        onRefresh = {
            isRefreshing = true
            scope.launch {
                try {
                    zoneController.refresh()
                } finally {
                    isRefreshing = false
                }
            }
        }
    ) {
        Column(modifier = Modifier.verticalScroll(rememberScrollState())) {
            Text("Welcome back!") // Other content in your screen

            ContentZone(
                name = "HomeScreen",
                controller = zoneController,
                allowedComponents = listOf(
                    SalesforceBanner(),
                    SalesforceRecommendations()
                )
            )

            // Additional content below the zone
        }
    }
}
```

## Out-of-the-Box Components

The SDK ships with two pre-built components - `SalesforceBanner` and `SalesforceRecommendations` - that handle layout, styling, and configuration-driven engagement tracking out of the box. Use these when you want to display personalized content without writing a custom UI. Both support an `onTap` callback for custom tap handling; by default, tapping opens the `ctaUrl` if one is provided by the backend.

These components are available out-of-the-box in the UI and are registered under the names `"Salesforce_Banner"` and `"Salesforce_Recommendations"`.

### SalesforceBanner

```kotlin
ContentZone(
    name = "HomeScreen",
    allowedComponents = listOf(
        SalesforceBanner(
            onTap = { model ->
                // Custom tap handling - default behavior opens ctaUrl if provided
                Log.d("App", "Banner tapped: ${model.header}")
            }
        )
    ),
    loading = { CircularProgressIndicator() },
    fallback = { Text("Content unavailable") }
)
```

### SalesforceRecommendations

Pass a `DecisionsRequestContext` to bias recommendations based on what the user is currently viewing. All fields are optional - if you only supply `anchorId`, the system infers the type automatically.

```kotlin
val context = DecisionsRequestContext.Builder()
    .anchorId("PRODUCT_123")
    // Optional: explicitly specify the anchor type. If omitted, the system infers it from anchorId.
    .anchorDmoName("ssot__GoodsProduct__dlm")
    .contextualAttribute(name = "category", value = "shoes")
    .build()

ContentZone(
    name = "ProductRecommendations",
    allowedComponents = listOf(
        Recommendations(
            onTap = { event ->
                // Custom tap handling - default behavior opens ctaUrl if provided
                Log.d("App", "Tapped ${event.item.header} at index ${event.index}")
            }
        )
    ),
    decisionsRequestContext = context
)
```

### Custom Styling

Override the default appearance of out-of-the-box components by passing a style object:

```kotlin
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.salesforce.personalization.lowcodemobile.ContentZone
import com.salesforce.personalization.ootbcomponents.banner.BannerStyle
import com.salesforce.personalization.ootbcomponents.banner.SalesforceBanner

ContentZone(
    name = "MyScreen",
    allowedComponents = listOf(
        SalesforceBanner(
            style = BannerStyle(
                backgroundColor = Color(0xFFF5F5F5),
                headerTextColor = Color(0xFF1A1A1A),
                contentPadding = 16.dp
            )
        )
    )
)
```

## Custom Components

Implement the `Component<Model>` interface (package com.salesforce.personalization.lowcodemobile) to render a content zone with your own UI. Each component defines:

- `val name: String` - The component name that matches the backend experience template's component name.
- `val modelClass: KClass<Model>` - The Kotlin class reference for the component model.
- `validateAndCreateComponentModel(unvalidatedJson, componentContext)` - Validates the JSON payload and returns a Result.Success(model) or Result.Failure(exception).
- `@Composable Compose(model, componentContext)` - Renders the composable UI for the component.

### Define a custom component

Define a custom component with its own component name, model, and associated experience template in the backend. Give the component a unique name (for example, `CustomHero`), then create a matching experience template in the Core UI and a matching custom component in your app. Your model's fields and types must match the experience template's schema, though you don't need to use all of them.

```kotlin
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import coil.compose.AsyncImage
import com.salesforce.personalization.errors.PersonalizationException
import com.salesforce.personalization.lowcodemobile.Component
import com.salesforce.personalization.lowcodemobile.ComponentContext
import com.salesforce.personalization.lowcodemobile.ComponentModel
import com.salesforce.personalization.lowcodemobile.EngagementAction
import com.salesforce.personalization.lowcodemobile.TrackEngagementViewOnce
import com.salesforce.personalization.utils.Result
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json

@Serializable
data class HeroModel(
    val header: String,
    val imageUrl: String,
    val ctaText: String?
) : ComponentModel

class CustomHero : Component<HeroModel> {
    override val name = "CustomHero"
    override val modelClass = HeroModel::class

    internal companion object {
        private val json = Json { ignoreUnknownKeys = true }
    }

    override fun validateAndCreateComponentModel(
        unvalidatedJson: String,
        componentContext: ComponentContext
    ): Result<HeroModel, PersonalizationException.ContentZoneUnableToRender> {
        val model = json.decodeFromString<HeroModel>(unvalidatedJson)
        // Optionally, validate model (blank strings, no fallbacks, missing critical pieces) and if invalid:
        // return Result.Failure(PersonalizationException.ComponentDataModelInvalid(...))
        return Result.Success(model)
    }

    @Composable
    override fun Compose(model: HeroModel, componentContext: ComponentContext) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clickable {
                    // Track clicks when the user taps
                    componentContext.trackEngagement(EngagementAction.CLICK)
                    // You could add a tapUrl to the model and open/route as well
                }
        ) {
            // This example uses AsyncImage from the Coil dependency
            AsyncImage(
                model = model.imageUrl,
                contentDescription = model.header,
                modifier = Modifier.fillMaxWidth().height(200.dp),
                contentScale = ContentScale.Crop
            )
            Text(
                text = model.header,
                style = MaterialTheme.typography.titleMedium,
                modifier = Modifier.fillMaxWidth(),
                textAlign = TextAlign.Center
            )
            model.ctaText?.let {
                Text(
                    text = it,
                    modifier = Modifier.fillMaxWidth(),
                    color = MaterialTheme.colorScheme.primary,
                    textAlign = TextAlign.Center
                )
            }
        }
        // Track a view once per personalization
        TrackEngagementViewOnce(componentContext)
    }
}

// Usage
ContentZone(
    name = "HomeScreen",
    allowedComponents = listOf(CustomHero())
)
```

### Define a multi-item custom component

For a component that renders a list (like `SalesforceRecommendations`), use the per-item variants of the engagement functions to report engagement for each item in the list.

```kotlin
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import coil.compose.AsyncImage
import com.salesforce.personalization.errors.PersonalizationException
import com.salesforce.personalization.lowcodemobile.Component
import com.salesforce.personalization.lowcodemobile.ComponentContext
import com.salesforce.personalization.lowcodemobile.ComponentModel
import com.salesforce.personalization.lowcodemobile.EngagementAction
import com.salesforce.personalization.lowcodemobile.TrackEngagementViewOncePerItem
import com.salesforce.personalization.utils.Result
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json

@Serializable
data class ItemListModel(
    val sectionHeader: String?,
    val items: List<ItemModel>
) : ComponentModel

@Serializable
data class ItemModel(
    val id: String,
    val title: String,
    val imageUrl: String,
    val description: String
)

class CustomItemList : Component<ItemListModel> {
    override val name = "CustomItemList"
    override val modelClass = ItemListModel::class

    internal companion object {
        private val json = Json { ignoreUnknownKeys = true }
    }

    override fun validateAndCreateComponentModel(
        unvalidatedJson: String,
        componentContext: ComponentContext
    ): Result<ItemListModel, PersonalizationException.ContentZoneUnableToRender> {
        val model = json.decodeFromString<ItemListModel>(unvalidatedJson)
        // Optionally, validate model (blank strings, no fallbacks, missing critical pieces) and if invalid:
        // return Result.Failure(PersonalizationException.ComponentDataModelInvalid(...))
        return Result.Success(model)
    }

    @Composable
    override fun Compose(model: ItemListModel, componentContext: ComponentContext) {
        Column(
            modifier = Modifier.fillMaxWidth(),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            model.sectionHeader?.takeIf { it.isNotBlank() }?.let { header ->
                Text(
                    text = header,
                    style = MaterialTheme.typography.titleMedium,
                    modifier = Modifier.fillMaxWidth(),
                    textAlign = TextAlign.Center
                )
            }
            model.items.forEachIndexed { index, item ->
                ComposeItem(item, componentContext, index)
            }
        }
    }
}

@Composable
private fun ComposeItem(model: ItemModel, componentContext: ComponentContext, index: Int) {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        modifier = Modifier.clickable {
            // Track clicks when the user taps
            componentContext.trackEngagementPerItem(index, EngagementAction.CLICK)
            // You could add a tapUrl to the model and open/route as well
        }
    ) {
        // Image on the left. This example uses AsyncImage from the Coil dependency.
        AsyncImage(
            model = model.imageUrl,
            contentDescription = model.title,
            modifier = Modifier.size(100.dp),
            contentScale = ContentScale.Crop
        )
        // Text on the right
        Column(
            modifier = Modifier.weight(1f),
            verticalArrangement = Arrangement.Center
        ) {
            Text(
                text = model.title,
                fontWeight = FontWeight.SemiBold,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
            Spacer(modifier = Modifier.height(8.dp))
            Text(
                text = model.description,
                fontWeight = FontWeight.Normal,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
        }
    }
    // Track a view once per personalization, per item
    TrackEngagementViewOncePerItem(componentContext, index)
}

// Usage
ContentZone(
    name = "HomeScreen",
    allowedComponents = listOf(CustomItemList())
)
```

## See Also

- [Create a Mobile Experience Template](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_template_create.htm)

## Engagement Tracking

Before engagement events are recorded, ensure your engagement definitions (View, Click) are configured in the Data 360 mobile connector. See [Set Up Mobile Engagement Tracking](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_engagement_tracking.htm) for instructions on defining engagement actions alongside your components and content zones.

Out-of-the-box components (`SalesforceBanner`, `SalesforceRecommendations`) track `View` and `Click` engagement automatically. These are the only two actions currently supported end-to-end. The SDK accepts custom action strings for future expansion.

For custom components, engagement is not automatic - you must call these methods explicitly from your component code:

| Function                                                  | Use for                                                                                               |
| :-------------------------------------------------------- | :---------------------------------------------------------------------------------------------------- |
| `componentContext.trackEngagement(action)`                | Clicks on a single-item component (for example, `CustomHero`)                                         |
| `componentContext.trackEngagementPerItem(index, action)`  | Clicks on an item within a multi-item component (for example, `CustomItemList`)                       |
| `TrackEngagementViewOnce(componentContext)`               | Views of a single-item component - a Composable, call once per personalization                        |
| `TrackEngagementViewOncePerItem(componentContext, index)` | Views of an item within a multi-item component - a Composable, call once per item per personalization |

See [Define a custom component](#define-a-custom-component) and [Define a multi-item custom component](#define-a-multi-item-custom-component) above for both in use.

## Preview

The SDK supports previewing personalized content via QR code or preview URL. When a URL containing the `sfp-preview` parameter is opened, the SDK renders preview content in all active content zones.

Before using preview, make sure:

1. Your app is configured to handle URL schemes or app links (via `AndroidManifest.xml` intent filters).
2. The base URL is set in your Data 360 mobile connector configuration.

```kotlin
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        PersonalizationSdk.handlePreviewIntent(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        PersonalizationSdk.handlePreviewIntent(intent)
    }
}
```

## Design-Time Rendering

Use `MockDataContentZone` to render components with mock data for styling and layout without any backend setup or networking. This is not related to QR-code based previewing - it simply lets you see how components look during development.

```kotlin
@Preview // Compose design-time rendering - not related to QR-code based previewing
@Composable
fun HomeScreenPreview() {
    MockDataContentZone(
        name = "HomeScreen",
        allowedComponents = listOf(SalesforceBanner(), SalesforceRecommendations()),
        mockContent = Result.Success(myMockComponentModel) // replace myMockComponentModel with the model you need, for example:
        // BannerModel(
        // 	header = "Hello",
        //	imageUrl = "https://example.com/banner.png",
        //	ctaText = "Find out more"
        // )
    )
}
```

To try out your `fallback` composable, pass a `Result.Failure`:

```kotlin
@Preview
@Composable
fun ErrorStatePreview() {
    MockDataContentZone(
        name = "HomeScreen",
        allowedComponents = listOf(SalesforceBanner()),
        mockContent = Result.Failure(
            PersonalizationException(PersonalizationException.ContentZoneUnableToRender("Preview Error"))
        )
    )
}
```

## Error Handling

The SDK uses `PersonalizationException` with a `Type` enum for error reporting:

| Type               | Description                                               |
| :----------------- | :-------------------------------------------------------- |
| `UNKNOWN`          | An unknown error occurred.                                |
| `INITIALIZATION`   | The SDK has not been initialized or failed to initialize. |
| `CONSENT`          | User consent is not set to opt-in.                        |
| `REQUEST_INVALID`  | The request parameters are invalid.                       |
| `NETWORK`          | A network error occurred during the fetch.                |
| `RESPONSE_INVALID` | The server response could not be parsed.                  |
| `TIMEOUT`          | The fetch request exceeded the timeout duration.          |

ContentZone handles errors internally. If no `fallback` is provided, the zone logs the error and shows nothing - this is the typical production behavior. If you want to display fallback content, pass a `fallback` composable. The following example is for illustration only - consider what behavior is appropriate for your production app:

```kotlin
ContentZone(
    name = "HomeScreen",
    allowedComponents = listOf(SalesforceBanner()),
    fallback = { error ->
        when ((error as? PersonalizationException)?.type) {
            PersonalizationException.Type.TIMEOUT ->
                Text("Request timed out. Pull to refresh.")
            PersonalizationException.Type.NETWORK ->
                Text("No network connection.")
            else ->
                Text("Content unavailable.")
        }
    }
)
```
