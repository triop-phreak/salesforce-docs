---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8c5cebcffa1da011047a70412e2bc632269273eb651a9cf754132ceaa6b49f4
title: Android Current Deprecations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/reference-current-deprecations-android.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/reference-current-deprecations-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eccb1b8d359dc4a2a812bc3a7049ce56b037a33a74f239dd7492c70c92b21cf9
products:
  - Mobile App
---
# Android Current Deprecations

These lists show currently deprecated Mobile SDK objects and artifacts for Android, as annotated in the source files. The deprecations are organized by class. Use this information to prepare for the removal of these artifacts in the release indicated.



## SalesforceSDKManager

Deprecated in 14.0 for removal in 15.0. Setting this flag to `false` selects the OAuth user-agent flow, which is deprecated. The web server flow is used for WebView login going forward. This flag can be removed sooner than 15.0 if the server no longer supports the user-agent flow. Remove any code that sets this flag to `false`.

```kotlin
var useWebServerAuthentication: Boolean
```

Deprecated in 14.0 for removal in 15.0. Advanced authentication is the default. This flag is removed when WebView login is removed.

```kotlin
var forceAdvancedAuthentication: Boolean
```

## Identity Provider (IDP) Login Flow

Deprecated in 14.0 for removal in 15.0. The IDP / SP login flow has no drop-in replacement. Migrate to advanced authentication. The following public APIs on `SalesforceSDKManager`, along with the identity provider classes and interfaces in the `com.salesforce.androidsdk.auth.idp` package (including `IDPManager`, `SPManager`, and `SPConfig`) and the `LoginActivity.onIDPLoginClick()` override point, are deprecated.

```kotlin
var idpManager: IDPManager?
var spManager: SPManager?
val isIDPLoginFlowEnabled: Boolean
fun setIDPAppPackageName(idpAppPackageName: String?)
fun setAllowedSPApps(allowedSPApps: List<SPConfig>)
```

## TestAuthenticationActivity

Deprecated in 14.0 for removal in 15.0. `TestAuthenticationActivity` is incompatible with DPoP. It remains available only in debug builds.

```kotlin
class TestAuthenticationActivity : AppCompatActivity()
```
