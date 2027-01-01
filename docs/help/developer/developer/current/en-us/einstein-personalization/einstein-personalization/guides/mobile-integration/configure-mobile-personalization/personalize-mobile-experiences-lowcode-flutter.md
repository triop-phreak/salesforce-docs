---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e17280581405d70acf071c9d4569e93418dfaf7b42703094fed56738fd69b827
title: Flutter Low-Code Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/mobile-integration/configure-mobile-personalization/personalize-mobile-experiences-lowcode-flutter.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode-flutter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 279e27326aa3aff1320700c6ff6bf5b51122c26d7740c7dec1bf269b135a1e42
products:
  - Salesforce Personalization
---
# Flutter Low-Code Integration

Use the Salesforce Personalization Flutter plugin to display personalized banners, recommendations, and custom components in your Flutter app with minimal setup. The plugin bridges the native iOS and Android Personalization SDKs and provides a declarative `ContentZone` widget that handles fetching, rendering, and engagement tracking for you. Your app owns native SDK initialization, consent, trusted navigation, and accessible UI.

1. [Install the SDK](#install-the-sdk)
2. [Initialize the SDK](#initialize-the-sdk)
3. [Display a Content Zone](#display-a-content-zone)
4. [Out-of-the-Box Components](#out-of-the-box-components)
5. [Custom Components](#custom-components)
6. [Engagement Tracking](#engagement-tracking)
7. [Preview](#preview)
8. [Design-Time Rendering](#design-time-rendering)
9. [Identity and Events](#identity-and-events)

## Install the SDK

```shell
flutter pub add flutter_salesforce_personalization
```

Add the package. It resolves to the latest published version.

On iOS, the native pods are pulled in automatically the next time you build (or run `pod install`). On Android, you must also declare the Salesforce Maven repositories (see [Initialize the SDK](#initialize-the-sdk)).

### Requirements

| Requirement           | Reviewed baseline              |
| :-------------------- | :----------------------------- |
| Flutter               | 3.19 or later                  |
| Dart                  | 3.3 or later                   |
| Android               | API 26 minimum; compile SDK 37 |
| Java                  | 17                             |
| Kotlin Gradle plugin  | 2.3.0                          |
| Android Gradle Plugin | 8.13.2                         |
| Gradle wrapper        | 8.13                           |
| iOS deployment target | 15.0 or later                  |
| Swift                 | 5.7 or later                   |

Obtain these values from your Salesforce administrator and inject environment-specific values through the app's existing build-configuration or secret-management process. The samples show key names only.

| Key                        | Value                                 |
| :------------------------- | :------------------------------------ |
| `salesforce.cdp.appId`     | CDP application ID                    |
| `salesforce.cdp.endpoint`  | Bare endpoint host with no URL scheme |
| `salesforce.cdp.cdnUrl`    | CDN configuration URL                 |
| `salesforce.cdp.dataspace` | Dataspace, commonly `default`         |

## Initialize the SDK

The native SDKs must be initialized before any `ContentZone` widget attempts to fetch content. Initialization creates the connection to Data 360 (for identity and behavioral data) and the Personalization service (for content decisions). The Flutter plugin does not expose a Dart-side `configure(...)` call - the host app initializes the native SDK directly in platform code, ensuring it runs before the Flutter engine renders its first frame.

Complete both the Android and iOS platform setup below.

### Android setup

The plugin supplies native SDK dependencies transitively. The host app must provide the Salesforce Maven repositories and a compatible Android toolchain.

Use the reviewed plugins in `android/settings.gradle.kts`:

```kotlin
pluginManagement {
    val flutterSdkPath = run {
        val properties = java.util.Properties()
        file("local.properties").inputStream().use { properties.load(it) }
        requireNotNull(properties.getProperty("flutter.sdk")) {
            "flutter.sdk not set in local.properties"
        }
    }
    includeBuild("$flutterSdkPath/packages/flutter_tools/gradle")
    repositories { google(); mavenCentral(); gradlePluginPortal() }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.PREFER_PROJECT)
    repositories { google(); mavenCentral() }
}

plugins {
    id("dev.flutter.flutter-plugin-loader") version "1.0.0"
    id("com.android.application") version "8.13.2" apply false
    id("org.jetbrains.kotlin.android") version "2.3.0" apply false
}

include(":app")
```

Use Gradle 8.13 in `android/gradle/wrapper/gradle-wrapper.properties`:

```
distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists
distributionUrl=https\://services.gradle.org/distributions/gradle-8.13-all.zip
```

Configure `android/app/build.gradle.kts`. Replace the sample namespace and application ID.

```kotlin
plugins {
    id("com.android.application")
    id("kotlin-android")
    id("dev.flutter.flutter-gradle-plugin")
}

repositories {
    google()
    mavenCentral()
    maven { url = uri("https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/repository") }
    maven { url = uri("https://salesforce-marketingcloud.github.io/mobile-sdk-cdp-android/repository") }
    maven { url = uri("https://salesforce-marketingcloud.github.io/Personalization-Android/repository") }
}

android {
    namespace = "com.example.personalized_app"
    compileSdk = 37
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    defaultConfig {
        applicationId = "com.example.personalized_app"
        minSdk = 26
        targetSdk = flutter.targetSdkVersion
        versionCode = flutter.versionCode
        versionName = flutter.versionName
    }
}

kotlin {
    compilerOptions {
        jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17)
    }
}

flutter { source = "../.." }
```

Do not add `com.salesforce.personalization:sdk` to app dependencies. The plugin exposes it transitively.

Declare `INTERNET` in the main manifest so release builds can reach the service. Register the custom Application and tenant metadata in `android/app/src/main/AndroidManifest.xml`. The custom preview scheme below is for controlled development devices only, use verified Android App Links for production preview tokens.

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-permission android:name="android.permission.INTERNET" />
    <application
        android:name=".MainApplication"
        android:icon="@mipmap/ic_launcher"
        android:label="personalized_app">
        <meta-data android:name="salesforce.cdp.appId" android:value="YOUR_CDP_APP_ID" />
        <meta-data android:name="salesforce.cdp.endpoint" android:value="YOUR_CDP_ENDPOINT" />
        <meta-data android:name="salesforce.cdp.dataspace" android:value="default" />
        <meta-data android:name="salesforce.cdp.cdnUrl" android:value="YOUR_CDN_URL" />
        <activity
            android:name=".MainActivity"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|smallestScreenSize|locale|layoutDirection|fontScale|screenLayout|density|uiMode"
            android:exported="true"
            android:hardwareAccelerated="true"
            android:launchMode="singleTop"
            android:theme="@style/LaunchTheme"
            android:windowSoftInputMode="adjustResize">
            <meta-data android:name="io.flutter.embedding.android.NormalTheme" android:resource="@style/NormalTheme" />
            <meta-data android:name="flutter_deeplinking_enabled" android:value="false" />
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:host="preview" android:scheme="personalizationdemo" />
            </intent-filter>
        </activity>
        <meta-data android:name="flutterEmbedding" android:value="2" />
    </application>
</manifest>
```

Create `MainApplication.kt` (or use the existing with the initialization code) under the directory matching its package. This complete example deliberately leaves consent unset.

```kotlin
package com.example.personalized_app

import android.content.pm.PackageManager
import android.util.Log
import com.salesforce.marketingcloud.cdp.CdpConfig
import com.salesforce.marketingcloud.sfmcsdk.InitializationStatus
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdkModuleConfig
import com.salesforce.personalization.PersonalizationConfig
import io.flutter.app.FlutterApplication

class MainApplication : FlutterApplication() {
    override fun onCreate() {
        super.onCreate()
        val data = packageManager
            .getApplicationInfo(packageName, PackageManager.GET_META_DATA).metaData
        val appId = data.getString("salesforce.cdp.appId").orEmpty()
        val endpoint = data.getString("salesforce.cdp.endpoint").orEmpty()
        val dataspace = data.getString("salesforce.cdp.dataspace") ?: "default"
        val cdnUrl = data.getString("salesforce.cdp.cdnUrl")
        if (appId.isBlank() || appId.startsWith("YOUR_") ||
            endpoint.isBlank() || endpoint.startsWith("YOUR_")) {
            Log.w("PersonalizedApp", "Personalization is not configured; SDK init skipped")
            return
        }

        val cdp = CdpConfig.Builder(applicationContext, appId, endpoint)
            .trackScreens(false)
            .trackLifecycle(false)
            .sessionTimeout(1800L)
            .eventFlushRate(CdpConfig.EventFlushRate.QuantityAndInterval(10L, 5000L))
            .build()
        val personalization =
            PersonalizationConfig.Builder(applicationContext).dataspace(dataspace)
        if (!cdnUrl.isNullOrBlank() && !cdnUrl.startsWith("YOUR_")) {
            personalization.cdnUrl(cdnUrl)
        }

        SFMCSdk.configure(applicationContext, SFMCSdkModuleConfig.build {
            cdpModuleConfig = cdp
            personalizationModuleConfig = personalization.build()
        }) { status ->
            val message = if (status.status == InitializationStatus.SUCCESS) {
                "SDK ready; waiting for user consent"
            } else {
                "SDK initialization failed"
            }
            Log.d("PersonalizedApp", message)
        }
    }
}
```

### iOS setup

Set the deployment target to iOS 15 or later and use Swift 5.7 or later. The app target must use `use_frameworks!`. Flutter autolinking installs the native Salesforce pods; do not declare duplicate Salesforce pods manually.

Add the four `salesforce.cdp.*` keys inside the existing top-level dict in `ios/Runner/Info.plist`. The custom preview scheme is for controlled development devices only; use a verified Universal Link for production tokens:

```xml
<key>salesforce.cdp.appId</key>
<string>YOUR_CDP_APP_ID</string>
<key>salesforce.cdp.endpoint</key>
<string>YOUR_CDP_ENDPOINT</string>
<key>salesforce.cdp.dataspace</key>
<string>default</string>
<key>salesforce.cdp.cdnUrl</key>
<string>YOUR_CDN_URL</string>
<key>CFBundleURLTypes</key>
<array>
    <dict>
        <key>CFBundleURLName</key>
        <string>com.example.personalized-app.preview</string>
        <key>CFBundleURLSchemes</key>
        <array><string>personalizationdemo</string></array>
    </dict>
</array>
<key>FlutterDeepLinkingEnabled</key>
<false/>
```

Initialize before registering Flutter plugins. This complete `ios/Runner/AppDelegate.swift` deliberately leaves consent unset:

```swift
import Flutter
import UIKit
import SFMCSDK
import Cdp
import Personalization

@main
@objc class AppDelegate: FlutterAppDelegate {
  override func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions options: [UIApplication.LaunchOptionsKey: Any]?
  ) -> Bool {
    initializePersonalizationSdk()
    GeneratedPluginRegistrant.register(with: self)
    return super.application(application, didFinishLaunchingWithOptions: options)
  }

  override func application(
    _ app: UIApplication,
    open url: URL,
    options: [UIApplication.OpenURLOptionsKey: Any] = [:]
  ) -> Bool { super.application(app, open: url, options: options) }

  override func application(
    _ application: UIApplication,
    continue activity: NSUserActivity,
    restorationHandler: @escaping ([UIUserActivityRestoring]?) -> Void
  ) -> Bool {
    super.application(
      application,
      continue: activity,
      restorationHandler: restorationHandler
    )
  }

  private func initializePersonalizationSdk() {
    let info = Bundle.main.infoDictionary ?? [:]
    let appId = info["salesforce.cdp.appId"] as? String ?? ""
    let endpoint = info["salesforce.cdp.endpoint"] as? String ?? ""
    let dataspace = info["salesforce.cdp.dataspace"] as? String ?? "default"
    let cdnUrl = info["salesforce.cdp.cdnUrl"] as? String
    if appId.isEmpty || appId.hasPrefix("YOUR_") ||
       endpoint.isEmpty || endpoint.hasPrefix("YOUR_") {
      NSLog("Personalization is not configured; SDK init skipped")
      return
    }

    let cdp = CdpConfigBuilder(appId: appId, endpoint: endpoint)
    _ = cdp.trackScreens(false)
    _ = cdp.trackLifecycle(false)
    _ = cdp.sessionTimeout(1800)
    _ = cdp.eventFlushRate(
      EventFlushRateQuantityAndInterval(quantity: 10, interval: 5.0)
    )
    let personalization = PersonalizationConfigBuilder().dataspace(dataspace)
    if let cdnUrl, !cdnUrl.isEmpty, !cdnUrl.hasPrefix("YOUR_") {
      _ = personalization.cdnUrl(cdnUrl)
    }
    let config = ConfigBuilder()
      .setCdp(config: cdp.build())
      .setPersonalization(config: personalization.build())
      .build()
    SFMCSdk.initializeSdk(config) { statuses in
      let ready = !statuses.isEmpty && statuses.allSatisfy {
        $0.initStatus == .success
      }
      NSLog(ready ? "SDK ready; waiting for user consent" : "SDK initialization failed")
    }
  }
}
```

After the compatible Flutter package is published and added, confirm the Podfile target uses `platform :ios, '15.0'` and `use_frameworks!`, run CocoaPods, and open `Runner.xcworkspace`.

### Tips

- If the native SDK ends up off the classpath (Android) or the pods aren't linked (iOS), the plugin degrades gracefully - content zones render their `fallback` and status calls report "not ready" - instead of crashing.
- To enable debug logging during development: `await PersonalizationModule.setLogging(LogLevel.debug);`. Call this before the native `SFMCSdk.configure(...)` / `SFMCSdk.initializeSdk(...)` call in your platform init code, so logging is active for the whole init sequence. Disable before a production build.

## Display a Content Zone

With the SDK initialized and consent granted, place a `ContentZone` widget in your UI. Pass the content zone identifier and a list of components the zone is allowed to render.

After adding a ContentZone to your app code, create the matching content zone record in Salesforce Personalization. See [Set Up Mobile Content Zones](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_content_zones_register.htm) for instructions on defining personalization points, assigning components, and configuring engagement definitions.

Personalization must remain disabled until the user explicitly opts in. Await the Dart consent call and persist opt-in only after it succeeds. On opt-out, unmount live zones immediately, call the SDK, then persist the result. Changing consent does not make a mounted zone retry automatically; prefer mounting only while opted in, or refresh an attached controller after a successful change.

Recommendations are eager and not internally scrollable. Put a zone that can render recommendations in a host scrollable. All cards build at once, and built-in View is a mount/render event, not verified on-screen visibility.

The following illustrative widget focuses on update ordering and the required scrollable host. Its `loadChoice` and `saveChoice` callbacks are the app's awaited consent store; `null` means the user has not made a choice.

```dart
import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_salesforce_personalization/flutter_salesforce_personalization.dart';

Future<bool?> loadConsentChoice() async => null; // Replace with app storage.
Future<void> saveConsentChoice(bool value) async {} // Replace with app storage.

void main() => runApp(MaterialApp(home: HomeScreen(
  loadChoice: loadConsentChoice,
  saveChoice: saveConsentChoice,
)));

class HomeScreen extends StatefulWidget {
  const HomeScreen({
    super.key,
    required this.loadChoice,
    required this.saveChoice,
  });
  final Future<bool?> Function() loadChoice;
  final Future<void> Function(bool value) saveChoice;
  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final _controller = ContentZoneController();
  late final List<Component> _components = <Component>[
    SalesforceBanner(onTap: _selectBanner),
    SalesforceRecommendations(onTap: _selectRecommendation),
  ];
  bool? _optedIn;
  bool _updating = false;

  @override
  void initState() { super.initState(); unawaited(_restoreConsent()); }

  Future<void> _restoreConsent() async {
    try {
      final saved = await widget.loadChoice();
      var nativeOptIn = await PersonalizationModule.isConsentOptIn();
      if (saved != true && nativeOptIn) {
        await PersonalizationModule.setConsent(optIn: false);
        nativeOptIn = false;
      }
      if (!mounted) return;
      setState(() => _optedIn = saved == true && nativeOptIn);
    } catch (_) {
      try { await PersonalizationModule.setConsent(optIn: false); } catch (_) {}
      if (mounted) {
        setState(() => _optedIn = false);
        _showSelection('Consent restoration failed');
      }
    }
  }

  void _selectBanner(SalesforceBannerModel model) =>
      _showSelection(model.header);
  void _selectRecommendation(SalesforceRecommendationTapEvent event) =>
      _showSelection(event.item.name);
  void _showSelection(String name) => ScaffoldMessenger.of(context)
      .showSnackBar(SnackBar(content: Text('Selected: $name')));

  Future<void> _setConsent(bool optIn) async {
    if (_updating) return;
    final previous = _optedIn;
    setState(() { _updating = true; if (!optIn) _optedIn = false; });
    try {
      await PersonalizationModule.setConsent(optIn: optIn);
      if (!mounted) return;
      setState(() => _optedIn = optIn);
      try {
        await widget.saveChoice(optIn);
      } catch (_) {
        if (optIn) {
          await PersonalizationModule.setConsent(optIn: false);
          if (mounted) setState(() => _optedIn = false);
        }
        if (mounted) _showSelection('Consent was applied but could not be saved');
      }
    } catch (_) {
      if (mounted) setState(() => _optedIn = previous);
      if (mounted) _showSelection('Consent update failed');
    } finally {
      if (mounted) setState(() => _updating = false);
    }
  }

  @override
  void dispose() { _controller.dispose(); super.dispose(); }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Personalized content')),
      body: RefreshIndicator(
        onRefresh: _optedIn == true ? _controller.refresh : () async {},
        child: ListView(
          physics: const AlwaysScrollableScrollPhysics(),
          padding: const EdgeInsets.all(16),
          children: <Widget>[
            Text(_optedIn == null
                ? 'Loading personalization choice'
                : _optedIn == true
                    ? 'Personalization is on'
                    : 'Personalization is off'),
            Wrap(spacing: 12, children: <Widget>[
              FilledButton(
                onPressed: _updating || _optedIn == null
                    ? null : () => unawaited(_setConsent(true)),
                child: const Text('Opt in'),
              ),
              OutlinedButton(
                onPressed: _updating || _optedIn == null
                    ? null : () => unawaited(_setConsent(false)),
                child: const Text('Opt out'),
              ),
            ]),
            if (_optedIn == true) ContentZone(
              name: 'HomeRecommendations',
              controller: _controller,
              allowedComponents: _components,
              loading: const CircularProgressIndicator(
                semanticsLabel: 'Loading personalized content',
              ),
              fallback: (_) => Semantics(
                liveRegion: true,
                child: const Text('Personalized content is unavailable.'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
```

### ContentZone Parameters

| Parameter                 | Contract                                                                                                               |
| :------------------------ | :--------------------------------------------------------------------------------------------------------------------- |
| `name`                    | Required content zone identifier. Use a unique identifier per simultaneously mounted zone.                             |
| `allowedComponents`       | Required lookup and security allowlist. Matching is case-insensitive; the first duplicate wins.                        |
| `loading`                 | Optional initial or explicit loading-state widget.                                                                     |
| `fallback`                | Optional bridge, timeout, validation, blocked component, consent, or empty-content fallback. Do not expose raw errors. |
| `timeoutMs`               | Native fetch timeout; default 10000 milliseconds.                                                                      |
| `controller`              | Optional programmatic refresh controller.                                                                              |
| `decisionsRequestContext` | Optional anchor and attributes merged with automatic context.                                                          |

The zone rebuilds its component allowlist whenever `allowedComponents` changes, comparing by value. Changing the allowed component names triggers a refetch; swapping only a component instance for an already-allowed name (for example a new style or `onTap`) re-renders in place from the retained serving with no refetch, reusing the same `ComponentContext` so a View is not re-fired. You no longer need to re-key or remount the zone to change the list, though keeping the set of names stable across rebuilds is still good practice.

Use `anchorType` in `DecisionsRequestContext`. `anchorDmoName` is deprecated and retained only as an alias. Attribute values must be `String`, `int`, `double`, or `bool`; convert dates to strings first.

### Refresh with a controller

`refresh()` keeps old content visible only while the request is pending. A failure replaces it with fallback; `refresh(withLoadingState: true)` shows loading while pending. Failures do not rethrow; inspect `lastRefreshError`. `dispose()` is currently a no-op but should still be called.

Create one `ContentZoneController` per simultaneously mounted zone. Binding is first-bind-wins and unbinding is ownership-aware, so disposing a second holder no longer unbinds the active zone - but a shared controller still drives only the zone that bound it first, so give each zone its own. Use separate controllers and `Future.wait` to refresh multiple zones.

App resume, connectivity recovery, identity changes, and `decisionsRequestContext` changes do not automatically fetch new content. After consent and identity are settled, refresh the dedicated zone controller once when the app's lifecycle policy requires a new decision.

## Out-of-the-Box Components

The plugin ships two ready-to-use components - `SalesforceBanner` and `SalesforceRecommendations` - that handle rendering and engagement tracking (`View` and `Click` events) automatically.

These components are available out-of-the-box in the UI and are registered under the names `"Salesforce_Banner"` and `"Salesforce_Recommendations"`.

### Banner contract

`SalesforceBanner` handles `Salesforce_Banner`. `header` is required and nonblank. `imageUrl` is supplied as a string; an invalid or blank value warns and renders an image fallback rather than rejecting an otherwise valid banner. `subheader`, `ctaText`, and `ctaUrl` are optional.

`ctaText` and `ctaUrl` are independent. A banner is actionable when an `onTap` callback exists or `ctaUrl` is nonblank. `onTap` wins. Label-only content can render without an action; URL-only content can be actionable without a visible CTA label. Prefer app-owned callbacks to enforce trusted destinations and accessible labels.

The reviewed built-in card uses a bare `GestureDetector`, provides no explicit button/link semantics or keyboard activation, and truncates text. Use a custom accessible component when those behaviors do not satisfy the app's accessibility requirements.

### Recommendations contract

`SalesforceRecommendations` handles `Salesforce_Recommendations`. Portrait uses one column and landscape uses two. It eagerly builds `Column` and `Row` trees; it does not provide a scroll view.

The model has optional `sectionHeader`, optional shared `ctaText`, and a nonempty list of valid items. Each item has nonblank `id` and `name`, an `imageUrl`, optional `description`, and optional item-level `url`. The plugin does not enforce unique IDs; production payloads must use unique IDs.

Invalid items are skipped, but engagement indices are not remapped. A skipped item can misattribute later View and Click events. Production responses must contain only valid items in unchanged flat serving order. Do not sort, filter, insert, or section before per-item tracking unless each original zero-based index is preserved.

### Styling contract

The reviewed renderer defaults are white backgrounds; 20sp semibold #393939 headers; 16sp #6B6B6B subheaders; 15sp underlined #0B5CAB CTAs; 28sp section headers; banner padding 12; recommendation card padding 20; spacing 12; image width fraction 0.3; maximum image size 150; and banner radius 8.

`SalesforceBannerStyle.ctaBackgroundColor` and `imageHeight` exist but are not consumed by the reviewed renderer.

## Custom Components

Implement a custom component to render a content zone with your own UI. A custom component can reuse an existing backend experience template (for example, clone `Salesforce_Banner`) or use a fully custom experience template name with its own fields.

Match the component's `name` to the backend experience template's component name. Validate the JSON payload in `validateAndCreateComponentModel`, and return the widget from `compose`. See [Engagement Tracking](#engagement-tracking) for reporting View and Click from a custom component.

## Engagement Tracking

Before engagement events are recorded, ensure your engagement definitions (View, Click) are configured in the Data 360 mobile connector. See [Set Up Mobile Engagement Tracking](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_engagement_tracking.htm) for instructions on defining engagement actions alongside your components and content zones.

Out-of-the-box components track `View` and `Click` automatically. These are the only two actions currently supported end-to-end. The engagement lifecycle for both built-in and custom components:

- Built-in Banner invokes its view-once tracker on mount and when `personalizationId` changes while its widget state remains alive.
- Built-in Recommendations invokes the per-item view-once tracker for every eagerly rendered index. Item `id` is not part of the dedup key, and this is not on-screen visibility.
- A tracker invocation emits only when the expected engagement payload shape contains a matching View payload. A no-op still consumes its once/PID gate.
- A silent same-ID refresh does not refire while the child state survives. `refresh(withLoadingState: true)` can refire at the same ID after a loading frame disposes and remounts the child state.
- A fully disposed and remounted zone can attempt View again at the same ID.
- Every successful fetch creates a new `ComponentContext`, but its ID can remain unchanged. Context identity and `personalizationId` are different signals.
- On an actionable tap, built-in components invoke Click tracking before the callback or URL action. The action proceeds regardless of payload availability; analytics emit only when a matching payload exists. URL-free cards in the reviewed renderer still install a no-op gesture recognizer.
- Shape and count mismatches are logged but do not block rendering.
- Preview commonly has no engagement payloads and is not evidence that production analytics will be emitted.

For custom components:

- For custom single elements, use `trackEngagementViewOnce()` for build/mount View and `trackEngagement()` for repeatable actions.
- For custom lists, use the per-item variants with original serving indices.
- View-once methods deduplicate by the exact `ComponentContext` object. Pass the context supplied by the zone; do not construct or copy one.
- For true impression measurement, use a custom lazy or paged component and report from an actual visibility signal.

## Preview

Preview is per zone. A valid receipt causes only its matching zone to refetch; other active zones are unaffected. Query with `PersonalizationModule.isPreview(exactZoneName)`. The plugin's border is not an accessible status indicator by itself; also show persistent Preview text and Flutter semantics.

The reviewed API exposes only a one-shot preview query, not an observable per-zone preview state for host UI. A persistent synchronized accessible label therefore requires a plugin API or built-in renderer change and remains a publication gate.

Add the separately versioned deep-link dependency validated for the release:

```shell
flutter pub add app_links:^6.4.0
```

Use `app_links` for cold and warm links. Register only endpoints your app validates. For HTTPS, configure verified Android App Links and iOS Universal Links for a domain you control. This complete handler awaits the cold link and subscribes for warm links:

```dart
import 'dart:async';
import 'package:app_links/app_links.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_salesforce_personalization/flutter_salesforce_personalization.dart';

class PreviewLinks {
  PreviewLinks._(this._subscription);
  final StreamSubscription<Uri> _subscription;

  static Future<PreviewLinks> start() async {
    final links = AppLinks();
    final seen = <String>{};
    Future<void> forwardOnce(Uri uri) async {
      if (seen.add(uri.toString())) await _forward(uri);
    }
    final subscription = links.uriLinkStream.listen(
      (uri) => unawaited(forwardOnce(uri)),
      onError: (_) => debugPrint('A preview link could not be read.'),
    );
    final initial = await links.getInitialLink();
    if (initial != null) await forwardOnce(initial);
    return PreviewLinks._(subscription);
  }

  static Future<void> _forward(Uri uri) async {
    if (!_trusted(uri)) return;
    try {
      await PersonalizationModule.handlePreviewUrl(uri.toString());
    } catch (_) {
      debugPrint('A trusted preview link could not be applied.');
    }
  }

  static bool _trusted(Uri uri) {
    final custom = uri.scheme == 'personalizationdemo' &&
        uri.host == 'preview' && (uri.path.isEmpty || uri.path == '/') &&
        !uri.hasPort;
    final https = uri.scheme == 'https' &&
        uri.host == 'preview.example.com' &&
        uri.path == '/mobile-personalization' &&
        (!uri.hasPort || uri.port == 443);
    final token = uri.queryParametersAll['sfp-preview'];
    final exactQuery = uri.queryParametersAll.length == 1 &&
        token != null && token.length == 1 && token.single.trim().isNotEmpty;
    return (custom || https) && uri.userInfo.isEmpty &&
        uri.fragment.isEmpty && exactQuery;
  }

  Future<void> dispose() => _subscription.cancel();
}
```

Await `PreviewLinks.start()` before mounting zones, retain the returned owner, and dispose it at app teardown. Treat the full URL and token as sensitive bearer-like material. Never log, persist, analyze, or include them in crashes or support artifacts. Reject untrusted schemes, hosts, paths, ports, user info, fragments, extra query keys, duplicate tokens, and empty tokens.

## Design-Time Rendering

`MockDataContentZone<T>` renders components with mock data for styling and layout without any backend setup or networking. It is development/test-only. It accepts one matching `Component<T>`, `MockContent.success(model)` or `MockContent.failure(error)`, `loading`, `fallback`, `mockLoadingMs`, and an optional controller. Mock refresh always reruns loading then resolution. Keep component and mock objects stable rather than recreating them on every parent rebuild.

Use a mock controller to exercise refresh and `MockContent.failure` to verify a customer-safe fallback. Never ship a mock zone in production.

```dart
import 'package:flutter/material.dart';
import 'package:flutter_salesforce_personalization/flutter_salesforce_personalization.dart';

class BannerMockPreview extends StatefulWidget {
  const BannerMockPreview({super.key});
  @override
  State<BannerMockPreview> createState() => _BannerMockPreviewState();
}

class _BannerMockPreviewState extends State<BannerMockPreview> {
  final _controller = ContentZoneController();
  final _component = SalesforceBanner();
  late final _success = MockContent<SalesforceBannerModel>.success(
    SalesforceBannerModel(
      header: 'Sample offer',
      imageUrl: 'https://images.example.com/sample-offer.png',
    ),
  );
  late final _failure =
      const MockContent<SalesforceBannerModel>.failure('Design-time failure');
  bool _fail = false;
  @override
  void dispose() { _controller.dispose(); super.dispose(); }
  @override
  Widget build(BuildContext context) {
    return Column(children: <Widget>[
      MockDataContentZone<SalesforceBannerModel>(
        name: 'banner-preview',
        component: _component,
        mockContent: _fail ? _failure : _success,
        controller: _controller,
        mockLoadingMs: 200,
        loading: const CircularProgressIndicator(),
        fallback: (_) => const Text('Preview content is unavailable.'),
      ),
      Wrap(spacing: 8, children: [
        FilledButton(
          onPressed: () => setState(() => _fail = false),
          child: const Text('Show content'),
        ),
        OutlinedButton(
          onPressed: () => setState(() => _fail = true),
          child: const Text('Show fallback'),
        ),
        OutlinedButton(
          onPressed: _controller.refresh,
          child: const Text('Refresh mock'),
        ),
      ]),
    ]);
  }
}
```

## Identity and Events

Identity setters and getters are available after native initialization, explicit opt-in, and app authentication:

```dart
import 'package:flutter_salesforce_personalization/flutter_salesforce_personalization.dart';

Future<void> updateAndReadIdentity() async {
  await PersonalizationModule.setProfileId('customer-123');
  await PersonalizationModule.setAttributes(<String, String>{'tier': 'gold'});
  await PersonalizationModule.setPartyIdentificationName('Customer ID');
  await PersonalizationModule.setPartyIdentificationNumber('customer-123');
  await PersonalizationModule.setPartyIdentificationType('CRM');
  final String? profileId = await PersonalizationModule.getProfileId();
  final Map<String, String>? attributes = await PersonalizationModule.getAttributes();
  final String? name = await PersonalizationModule.getPartyIdentificationName();
  final String? number = await PersonalizationModule.getPartyIdentificationNumber();
  final String? type = await PersonalizationModule.getPartyIdentificationType();
  if ([profileId, attributes, name, number, type].contains(null)) {
    throw StateError('Identity was not fully available');
  }
}
```

`setAttributes` upserts supplied keys and leaves other keys unchanged. Use `clearAttribute` or `clearAllAttributes` for attributes. Those methods do not clear `profileId` or party-identification fields, and this plugin version exposes no public API that clears them. Do not set those identifiers in a multi-user app until the compatible release documents a supported native identity/session reset. Track behavioral events only after the same consent and governance checks.

**note:** **Mobile backend prerequisite:** A mobile personalization point matching `ContentZone.name`, an assigned component or experience template (built-in names are `Salesforce_Banner` and `Salesforce_Recommendations`), payloads that satisfy the contracts above, and View/Click engagement definitions must all be configured and activated in the backend before a zone can return content. See [Set Up Mobile Content Zones](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_content_zones_register.htm).
