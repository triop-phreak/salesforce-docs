---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 329cdc104498d51ac1d56a3a2ea1eaac5126ea03bb14cb178ca2da77228ccf51
title: React Native Low-Code Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/mobile-integration/configure-mobile-personalization/personalize-mobile-experiences-lowcode-reactnative.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode-reactnative.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f80d5959324f365de71aa8f003ac54b7878215cf1a93bd8bb9699a629348524
products:
  - Salesforce Personalization
---
# React Native Low-Code Integration

Use the Salesforce Personalization React Native plugin to display personalized content in your React Native app with minimal setup. The plugin provides live and mock content zones, out-of-the-box banner and recommendation renderers, preview handling, and engagement helpers for custom components. Identity, application event tracking, and consent are available in separate packages. See [Related SDKs](#related-sdks).

1. [Install the SDK](#install-the-sdk)
2. [Initialize the SDK](#initialize-the-sdk)
3. [Display a Content Zone](#display-a-content-zone)
4. [Out-of-the-Box Components](#out-of-the-box-components)
5. [Custom Components](#custom-components)
6. [Engagement Tracking](#engagement-tracking)
7. [Preview](#preview)
8. [Design-Time Rendering](#design-time-rendering)

## Install the SDK

```shell
npm install @salesforce-personalization/react-native-personalization
# or
yarn add @salesforce-personalization/react-native-personalization
```

Add the package. This guide applies to version 3.0.0 and later.

**note:** Version 3.0.0 focuses the plugin on personalized content. The identity, generic event tracking, consent, and logging APIs are no longer part of `PersonalizationModule`. For the packages that replace them, see [Related SDKs](#related-sdks).

The plugin supports both React Native architectures. Autolinking and package Codegen configuration register the native bridge. Do not manually register the package or invoke Codegen only for this plugin.

### Requirements

- React Native 0.76 or later, but earlier than 1.0
- React 18.3 or React 19
- Node.js 18 or later
- iOS 15 or later
- Android API 26 or later
- Java 17 for Android builds

When building for Android, execute the platform initialization steps using the supported compile SDK level alongside compatible Kotlin, Android Gradle Plugin, and Gradle releases.

### Related SDKs

The Personalization plugin displays personalized content and tracks content engagement. Use these packages for other capabilities.

- [`@sfmc/react-native-sfmc-core`](https://www.npmjs.com/package/@sfmc/react-native-sfmc-core): Profile identity, application event tracking, and the JavaScript log level. Initialize it by using `const sdk = await SFMCSdkModule.requestSdk()`, and then call `sdk.setProfileId(...)`, `sdk.track(...)`, and `sdk.setLogging(...)`. The `sdk.setLogging(...)` method accepts `'DEBUG'`, `'WARN'`, `'ERROR'`, or `'NONE'`.
- [`@salesforce-data-cloud/react-native-cdp`](https://www.npmjs.com/package/@salesforce-data-cloud/react-native-cdp): Consent. Call `setConsent('opt_in')`, `setConsent('opt_out')`, and `getConsent()`.

Install the packages that match the capabilities your app uses.

```shell
npm install @sfmc/react-native-sfmc-core
npm install @salesforce-data-cloud/react-native-cdp
```

Changing the profile ID doesn't refresh a mounted content zone. After the `sdk.setProfileId(...)` call succeeds, remount the zone or call `controller.refresh()`.

## Initialize the SDK

The host app initializes the native SDK. There is no JavaScript `configure(...)` API. Complete both the iOS and Android platform setup below. Leave consent unset during native initialization.

### iOS setup

Add tenant configuration to the app's `Info.plist`. Add the optional CDN value only when your administrator provides an explicit override.

```xml
<key>com.salesforce.personalization.CDP_APP_ID</key>
<string>YOUR_CDP_APP_ID</string>
<key>com.salesforce.personalization.CDP_ENDPOINT</key>
<string>YOUR_CDP_ENDPOINT_HOST</string>
<key>com.salesforce.personalization.DATASPACE</key>
<string>default</string>
```

Install the native dependencies after the compatible package is available.

```shell
cd ios
pod install
```

Merge the following helper into the existing `AppDelegate.swift`. Keep the app's generated React Native setup, module name, bundle URL, initial properties, and other delegate methods.

```swift
import SFMCSDK
import Cdp
import Personalization

private func initializePersonalizationSDK() {
  let info = Bundle.main.infoDictionary ?? [:]
  let appId = info["com.salesforce.personalization.CDP_APP_ID"] as? String ?? ""
  let endpoint = info["com.salesforce.personalization.CDP_ENDPOINT"] as? String ?? ""
  let dataspace = info["com.salesforce.personalization.DATASPACE"] as? String ?? "default"
  if appId.isEmpty || appId.hasPrefix("YOUR_") ||
     endpoint.isEmpty || endpoint.hasPrefix("YOUR_") {
    NSLog("Personalization is not configured; SDK init skipped")
    return
  }

  let cdpConfig = CdpConfigBuilder(appId: appId, endpoint: endpoint)
    .trackScreens(false)
    .trackLifecycle(false)
    .build()
  let personalizationConfig = PersonalizationConfigBuilder()
    .dataspace(dataspace)
    .build()
  let sdkConfig = ConfigBuilder()
    .setCdp(config: cdpConfig)
    .setPersonalization(config: personalizationConfig)
    .build()
  SFMCSdk.initializeSdk(sdkConfig) { statuses in
    statuses.forEach { print("\($0.moduleName.rawValue): \($0.initStatus.rawValue)") }
  }
}
```

Call `initializePersonalizationSDK()` once from the existing `application(_:didFinishLaunchingWithOptions:)` before returning. This example disables automatic screen and lifecycle tracking. Choose those settings according to your app's tracking policy.

### Android setup

If your Android build reports a Kotlin metadata compatibility error, verify whether your Kotlin Gradle Plugin version is compatible with the native Personalization SDK and its dependencies. When updating build tools, ensure that the Kotlin Gradle Plugin, Android Gradle Plugin, and Gradle versions remain compatible with one another and with your React Native version.

Declare the Salesforce Maven repositories in the host app. Library repository declarations are not inherited by consuming apps.

```
repositories {
  google()
  mavenCentral()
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

Use the location that matches the app's repository policy. If repositories are centralized in `settings.gradle`, use `RepositoriesMode.PREFER_SETTINGS`. Do not use `FAIL_ON_PROJECT_REPOS` with a plugin release that still declares project-level repositories. Do not add the native Personalization dependency directly; the plugin exposes it transitively.

Ensure release builds have network access and place configuration metadata inside the application element.

```xml
<uses-permission android:name="android.permission.INTERNET" />

<application>
  <meta-data
    android:name="com.salesforce.personalization.CDP_APP_ID"
    android:value="YOUR_CDP_APP_ID" />
  <meta-data
    android:name="com.salesforce.personalization.CDP_ENDPOINT"
    android:value="YOUR_CDP_ENDPOINT_HOST" />
  <meta-data
    android:name="com.salesforce.personalization.DATASPACE"
    android:value="default" />
</application>
```

Add optional CDN metadata only when your administrator supplies an override. Merge this helper into the existing `MainApplication` class and call it once from `onCreate()` after `super.onCreate()`.

```kotlin
import android.content.pm.PackageManager
import com.salesforce.marketingcloud.cdp.CdpConfig
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdkModuleConfig
import com.salesforce.personalization.PersonalizationConfig

private fun initializePersonalizationSDK() {
  val metaData = packageManager
    .getApplicationInfo(packageName, PackageManager.GET_META_DATA)
    .metaData
  val appId = metaData.getString("com.salesforce.personalization.CDP_APP_ID").orEmpty()
  val endpoint = metaData.getString("com.salesforce.personalization.CDP_ENDPOINT").orEmpty()
  val dataspace = metaData.getString("com.salesforce.personalization.DATASPACE") ?: "default"
  if (appId.isBlank() || appId.startsWith("YOUR_") ||
      endpoint.isBlank() || endpoint.startsWith("YOUR_")) {
    android.util.Log.w("PersonalizedApp", "Personalization is not configured; SDK init skipped")
    return
  }
  val cdpConfig = CdpConfig.Builder(this, appId, endpoint).build()
  val personalizationConfig = PersonalizationConfig.Builder(this)
    .dataspace(dataspace)
    .build()
  SFMCSdk.configure(this, SFMCSdkModuleConfig.build {
    cdpModuleConfig = cdpConfig
    personalizationModuleConfig = personalizationConfig
  }) {}
}
```

After changing React Native architecture settings, perform a clean rebuild using the build instructions for your React Native version.

## Display a Content Zone

With the SDK initialized, place a `ContentZone` in your UI. The JavaScript factory names are `SalesforceBanner` and `SalesforceRecommendations`. Their backend experience template names remain `Salesforce_Banner` and `Salesforce_Recommendations`.

After adding a ContentZone to your app code, create the matching content zone record in Salesforce Personalization. See [Set Up Mobile Content Zones](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_content_zones_register.htm) for instructions on defining personalization points, assigning components, and configuring engagement definitions.

**note:** **Prepare Salesforce (backend prerequisite):** A Salesforce administrator must configure the mobile personalization resources before the app can receive content: create a mobile content zone for each placement, match the app's content-zone name exactly (spelling and case), assign every experience template the zone is allowed to serve (`Salesforce_Banner`, `Salesforce_Recommendations`, or your cloned/custom names), supply required fields, configure View and Click engagement payloads, activate the configuration, and verify a test decision for each zone. Do not substitute the web sitemap content-zone procedure for the mobile procedure.

```tsx
import {
  ContentZone,
  SalesforceBanner,
  SalesforceRecommendations,
} from "@salesforce-personalization/react-native-personalization";

const homeComponents = [SalesforceBanner(), SalesforceRecommendations()];

export function HomePersonalization() {
  return <ContentZone name="HomeScreen" allowedComponents={homeComponents} fallback={() => null} />;
}
```

The principal props are:

- `name`: Required nonblank content zone identifier.
- `allowedComponents`: Required component instances with unique normalized names.
- `loading`: Optional UI displayed during initial loading.
- `fallback`: Optional error renderer. Do not expose error details to customers.
- `timeoutSeconds`: Positive request timeout. The default is 10 seconds.
- `controller`: Programmatic refresh controller. Use one per mounted zone.
- `decisionsRequestContext`: Context used by the next decision request.

Component names are trimmed and lowercased for matching. Do not place two instances with the same normalized component name in one zone - duplicates are not rejected, the last one silently wins. The live zone captures `allowedComponents` when it mounts, so remount the zone to replace the component contract. Changing timeout or decision context alone does not fetch; the next refresh uses the latest values.

### Obtain consent

Obtain consent before you mount a live `ContentZone`. Use the [`@salesforce-data-cloud/react-native-cdp`](https://www.npmjs.com/package/@salesforce-data-cloud/react-native-cdp) package to set and read the consent state from JavaScript:

- `setConsent('opt_in')` or `setConsent('opt_out')` records the user's choice.
- `getConsent()` returns `'opt_in'`, `'opt_out'`, or `'pending'`.

The plugin doesn't gate or unmount content zones automatically. Your app decides when to mount a live `ContentZone`. A consent change after a failed content request doesn't retry the request. To retry, remount the zone or call `controller.refresh()`.

`MockContentZone` works without consent.

For method signatures and error codes, see [Use the React Native Consent API](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-consent-management-react-native.html).

### Pull to Refresh

To refresh a mounted content zone when the user pulls down, create a controller with `useContentZoneController()` and pass it to the zone's `controller` prop. Connect React Native's `RefreshControl` to `controller.refresh()`. This example assumes that native initialization is complete and the screen is rendered only while the user is opted in.

```tsx
import { useState } from "react";
import { RefreshControl, ScrollView } from "react-native";
import {
  ContentZone,
  SalesforceBanner,
  useContentZoneController,
} from "@salesforce-personalization/react-native-personalization";

export function HomeScreen() {
  const controller = useContentZoneController();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await controller.refresh();
    } catch (error) {
      console.error("Refresh failed:", error);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      <ContentZone
        name="HomeScreen"
        controller={controller}
        allowedComponents={[SalesforceBanner()]}
      />
    </ScrollView>
  );
}
```

`controller.refresh()` keeps existing content visible during the request. To show the zone's loading UI instead, call `controller.refresh(true)` and provide a `loading` prop. Use a separate controller for each mounted content zone. To show UI for handled fetch failures, provide the zone's `fallback` prop.

## Out-of-the-Box Components

The built-in `SalesforceBanner` and `SalesforceRecommendations` renderers handle rendering and engagement tracking automatically. Their backend experience template names are `Salesforce_Banner` and `Salesforce_Recommendations`.

Banner responses require nonblank `header` and `imageUrl` strings. A banner is actionable when it has an app `onTap` callback or a nonblank `ctaUrl`. The app callback takes precedence over default URL opening.

Recommendation responses require a nonempty `items` array. Every usable item requires nonblank `id`, `name`, and `imageUrl` strings. Each item's `id` must be unique within the response's `items` array. The SDK uses this ID as the list key and doesn't detect or remove duplicate IDs. Duplicate IDs become duplicate React Native list keys and produce undefined rendering behavior.

The plugin removes individually invalid recommendation items. This is only a display-resilience feature. It does not remap engagement payload indices, so a removed item can cause later View and Click events to be attributed to the wrong item. Serve only valid, unique items in their original order.

### Handle URLs safely

Personalized image, CTA, and preview URLs cross a trust boundary. The built-in renderers warn about malformed URLs but do not enforce your app's trusted hosts. Use trusted campaign configuration and override CTA handling with `onTap` when the app must enforce navigation policy.

Parse URLs and allow only an explicit scheme, host, port, and closed-form path. Decide explicitly whether query strings and fragments are permitted. Do not use substring matching or raw prefix matching for security decisions.

```tsx
import { Linking } from "react-native";
import { SalesforceBanner } from "@salesforce-personalization/react-native-personalization";

function isTrustedCta(rawUrl: string): boolean {
  try {
    const url = new URL(rawUrl);
    const path = decodeURIComponent(url.pathname);
    return (
      url.protocol === "https:" &&
      url.hostname.toLowerCase() === "shop.example.com" &&
      url.port === "" &&
      url.username === "" &&
      url.password === "" &&
      url.search === "" &&
      url.hash === "" &&
      /^\/products\/[A-Za-z0-9_-]+$/.test(path)
    );
  } catch {
    return false;
  }
}

const secureBanner = SalesforceBanner({
  onTap: async ({ ctaUrl }) => {
    if (!ctaUrl || !isTrustedCta(ctaUrl)) return;
    await Linking.openURL(ctaUrl);
  },
});
```

Apply equivalent HTTPS host and path allowlists to image URLs in a custom renderer. Do not permit `javascript`, `data`, `file`, arbitrary custom schemes, or attacker-controlled redirect hosts. Review trusted paths so a valid host cannot route users to an unintended endpoint.

## Custom Components

Custom components can reuse an existing backend experience template. Put React Hooks in the React component returned by `compose`, not directly in `compose`.

```tsx
import type {
  Component,
  ComponentContext,
  ComponentModel,
} from "@salesforce-personalization/react-native-personalization";
import {
  EngagementAction,
  trackEngagement,
  useTrackEngagementViewOnce,
} from "@salesforce-personalization/react-native-personalization";
import { Image, Pressable, Text } from "react-native";

interface ProductCardModel extends ComponentModel {
  header: string;
  imageUrl: string;
}
function ProductCardView({
  model,
  context,
}: {
  model: ProductCardModel;
  context: ComponentContext;
}) {
  useTrackEngagementViewOnce(context);

  const handlePress = () => {
    trackEngagement(context, EngagementAction.click);
  };
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={model.header}
      onPress={handlePress}
      style={{ minHeight: 48 }}
    >
      <Image
        accessible={false}
        source={{ uri: model.imageUrl }}
        style={{ width: "100%", height: 200 }}
      />
      <Text>{model.header}</Text>
    </Pressable>
  );
}
export function ProductCard(): Component<ProductCardModel> {
  return {
    name: "Salesforce_Banner",
    validateAndCreateComponentModel: (json) => {
      const value: unknown = JSON.parse(json);
      if (typeof value !== "object" || value === null) {
        throw new Error("ProductCard requires an object");
      }
      const record = value as Record<string, unknown>;
      if (
        typeof record.header !== "string" ||
        record.header.trim() === "" ||
        typeof record.imageUrl !== "string" ||
        record.imageUrl.trim() === ""
      ) {
        throw new Error("ProductCard requires nonblank header and imageUrl");
      }
      let imageUrl: URL;
      try {
        imageUrl = new URL(record.imageUrl);
      } catch {
        throw new Error("ProductCard image URL is invalid");
      }
      if (
        imageUrl.protocol !== "https:" ||
        imageUrl.hostname !== "images.example.com" ||
        imageUrl.port !== ""
      ) {
        throw new Error("ProductCard requires nonblank header and imageUrl");
      }
      return {
        header: record.header,
        imageUrl: record.imageUrl,
      };
    },
    compose: (model, context) => <ProductCardView model={model} context={context} />,
  };
}
```

Treat `ComponentContext` and all nested engagement data as opaque. TypeScript readonly fields are compile-time protection only. Do not mutate the context, copy it, spread it, reconstruct it, or copy nested engagement payloads. Pass the exact object received from `compose` to every engagement helper. View dedup uses that object's identity, not `personalizationId`; a copy creates a new dedup scope.

## Engagement Tracking

Engagement events record how users interact with personalized content, such as View and Click. To track application events, use `sdk.track(...)` from `@sfmc/react-native-sfmc-core`. See [Related SDKs](#related-sdks).

Before engagement events are recorded, ensure your engagement definitions (View, Click) are configured in the Data 360 mobile connector. See [Set Up Mobile Engagement Tracking](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_engagement_tracking.htm) for instructions on defining engagement actions alongside your components and content zones.

Out-of-the-box components track `View` and `Click` automatically. Custom components must call the engagement helpers.

For a single element, use `useTrackEngagementViewOnce(context)` for View and `trackEngagement(context, action)` for repeatable actions such as Click. For a `FlatList` or `VirtualizedList`, attach the handler returned by `useTrackEngagementViewOncePerItem(context)` and use `trackEngagementPerItem(context, index, action)` for repeatable item actions. Merely calling the hook does not report item Views.

```tsx
import { FlatList, type ListRenderItem } from 'react-native'
import type { ComponentContext } from '@salesforce-personalization/react-native-personalization'
import { useTrackEngagementViewOncePerItem } from '@salesforce-personalization/react-native-personalization'

export function RecommendationList<T>({ context, items, renderItem }: {
  context: ComponentContext
  items: readonly T[]
  renderItem: ListRenderItem<T>
}) {
  const onViewableItemsChanged = useTrackEngagementViewOncePerItem(context)
  return <FlatList
    data={items}
    renderItem={renderItem}
    onViewableItemsChanged={onViewableItemsChanged}
    viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
  />
}
```

Per-item engagement uses one unchanged, zero-based, flat serving index. Do not filter, sort, insert, group, or use section-relative indices before tracking. If UI transformation is unavoidable, retain and pass each item's original flat serving index. Do not pass a `SectionList` row index directly because it restarts in every section.

## Preview

Preview URLs contain a token. Treat the complete URL and token as sensitive. Do not log, persist, add to analytics, include in crash breadcrumbs, or transmit them to any service other than the SDK preview handler.

The Android bridge logs the complete preview URL at the `DEBUG` log level. Don't enable `DEBUG` logging while you process real preview tokens. In production, use `sdk.setLogging('NONE')` from `@sfmc/react-native-sfmc-core`. Preview can track engagement: preview content can carry engagement payloads, so keep live preview behind a successful Data Cloud (CDP) opt-in. Use `MockContentZone` for local content that must avoid network decisions and engagement.

### Custom URL scheme

Custom schemes do not authenticate the receiving app and can be claimed by another installed app. Use this example only on controlled development or internal preview devices; use verified links for production preview tokens. The sample uses `yourappscheme` and the URL shape below. Replace both with the exact scheme, host, path, and query contract generated by the authoritative mobile backend procedure; do not assume this illustrative shape is universal.

```
yourappscheme://preview?sfp-preview=TOKEN
```

Register the scheme in iOS `Info.plist`.

```xml
<key>CFBundleURLTypes</key>
<array>
  <dict>
    <key>CFBundleURLSchemes</key>
    <array>
      <string>yourappscheme</string>
    </array>
  </dict>
</array>
```

Forward custom-scheme URLs from the existing iOS app delegate.

```swift
override func application(
  _ app: UIApplication,
  open url: URL,
  options: [UIApplication.OpenURLOptionsKey: Any] = [:]
) -> Bool {
  return RCTLinkingManager.application(app, open: url, options: options)
}
```

On Android, preserve the existing launcher filter and activity attributes, set the main activity launch mode to `singleTask`, and add the custom-scheme filter.

```xml
<activity
  android:name=".MainActivity"
  android:exported="true"
  android:launchMode="singleTask">

  <intent-filter>
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data
      android:scheme="yourappscheme"
      android:host="preview" />
  </intent-filter>
</activity>
```

Validate scheme, host, path, credentials, and the exact query parameter before passing a URL to native code. Handle both cold-start and foreground URLs.

```tsx
import { useEffect } from "react";
import { Linking } from "react-native";
import { PersonalizationModule } from "@salesforce-personalization/react-native-personalization";

function getTrustedPreviewUrl(rawUrl: string): string | null {
  try {
    const url = new URL(rawUrl);
    const token = url.searchParams.get("sfp-preview");
    const queryKeys = Array.from(url.searchParams.keys());
    const trusted =
      url.protocol === "yourappscheme:" &&
      url.hostname === "preview" &&
      (url.pathname === "" || url.pathname === "/") &&
      url.username === "" &&
      url.password === "" &&
      url.port === "" &&
      url.hash === "" &&
      queryKeys.length === 1 &&
      queryKeys[0] === "sfp-preview" &&
      url.searchParams.getAll("sfp-preview").length === 1 &&
      typeof token === "string" &&
      token.trim() !== "";

    return trusted ? rawUrl : null;
  } catch {
    return null;
  }
}

export function PreviewUrlHandler() {
  useEffect(() => {
    const handleUrl = async (rawUrl: string) => {
      const trustedUrl = getTrustedPreviewUrl(rawUrl);
      if (!trustedUrl) return;
      try {
        await PersonalizationModule.handlePreviewUrl(trustedUrl);
      } catch {
        console.error("Preview URL could not be applied");
      }
    };
    void Linking.getInitialURL()
      .then((url) => {
        if (url) void handleUrl(url);
      })
      .catch(() => console.error("Initial URL could not be read"));
    const subscription = Linking.addEventListener("url", ({ url }) => {
      void handleUrl(url);
    });
    return () => subscription.remove();
  }, []);
  return null;
}
```

Preview receipt updates refetch only the affected zone. A mounted zone can also refetch through its controller or when its name changes. `PersonalizationModule.isPreview(name)` reads the current state for that zone.

### Universal Links and Android App Links

HTTPS links are a separate integration, not a replacement scheme string in the custom-scheme examples. Before accepting HTTPS preview URLs, complete all of the following platform verification work and change the parser allowlist to the exact HTTPS host and path issued by your organization.

For iOS Universal Links:

- Host an `apple-app-site-association` file on the trusted HTTPS domain.
- Add the Associated Domains capability with the matching applinks domain.
- Restrict the association file to the exact preview path.
- Forward `NSUserActivityTypeBrowsingWeb` from the app delegate to `RCTLinkingManager.application(_:continue:restorationHandler:)`.
- Test installation and link association on a physical device.

For Android App Links:

- Host `assetlinks.json` with the production application ID and signing certificate.
- Add an HTTPS intent filter with exact scheme, host, and path constraints.
- Set `android:autoVerify="true"` on that filter.
- Verify association status for the installed release-signed app.
- Test cold-start and foreground delivery on a physical device.

Do not claim Universal Link or App Link support until these domain-controlled files, native forwarding methods, release signing identities, and path rules have been validated together.

## Design-Time Rendering

`MockContentZone` renders local data without a network decision and never sends engagement because mock context has no engagement payloads.

Keep both `allowedComponents` and `mockContent` identities stable. Changing either identity retriggers the effect. Recreating either inline on every render re-runs the mock fetch on each render. This is an unnecessary refetch, not an infinite loop: the effect updates only the zone's own state and never feeds those prop identities back.

Use module-level constants or useMemo so the fetch runs only when the fixture actually changes.

```tsx
import {
  MockContentZone,
  SalesforceBanner,
} from "@salesforce-personalization/react-native-personalization";

const mockBannerComponents = [SalesforceBanner()];

const provideMockBanner = () => ({
  componentName: "Salesforce_Banner",
  header: "Welcome!",
  imageUrl: "https://images.example.com/banner.jpg",
});

export function BannerPreview() {
  return (
    <MockContentZone
      name="HomeScreen"
      allowedComponents={mockBannerComponents}
      mockContent={provideMockBanner}
    />
  );
}
```

If mock data or handlers depend on component props, create stable identities once for the mounted preview and remount intentionally when the fixture changes. Do not silence the loop by setting the simulated delay to zero.
