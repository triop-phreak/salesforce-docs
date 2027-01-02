---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd5a77d8179e038b26e99de7147136b9b81ec4d45ccf98dd48c7d5a414c7a663
title: iOS APIs Removed in Mobile SDK 14.0
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/reference-current-removed-ios.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/reference-current-removed-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e847595ea7b792b6fde13737dcfc7d0c133b0af9ec9ff3b3ed9ec64edee923ec
products:
  - Mobile App
---
# iOS APIs Removed in Mobile SDK 14.0

These lists show Mobile SDK objects and artifacts for iOS that were removed in Mobile SDK 14.0.



## SFSDKWebViewStateManager

```
public static var sharedProcessPool: WKProcessPool?
```

```
public static func removeSession()
```

## SFOAuthCoordinator

```
@property (nonatomic, copy) NSString *userAgentForAuth
```

## Instrumentation

```
SFInstrumentation
```

```
SFMethodInterceptor
```

```
SFSDKInstrumentationHelper
```

```
SFRestAPI+Instrumentation
```

```
SFUserAccountManager+Instrumentation
```

```
SFMobileSyncSyncManager+Instrumentation
```

```
SFSmartStore+Instrumentation
```

```
SFTestContext
```

```
SFSDKAsyncProcessListener
```

```
SFSDKOAuthSessionManaging
```

```
sf_os_signpost_interval_begin
```

```
sf_os_signpost_interval_end
```

```
sf_os_signpost_id
```

```
signposts_post_install
```
