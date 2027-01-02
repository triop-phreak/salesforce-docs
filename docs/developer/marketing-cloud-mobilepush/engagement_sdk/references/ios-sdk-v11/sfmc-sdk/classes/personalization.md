---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7a51199ab5812517d4f53bd3e1b612b0184bfd5ed569bcd1c261da25109ddaf
title: PERSONALIZATION
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/sfmc-sdk/classes/personalization.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/personalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bcad6e4d63d547c973052fa9018e65ecaf4005cdb9441833cd45253e64fb7d9
products:
  - Marketing Cloud Engagement
---
# PERSONALIZATION

`Class`

Provides the Personalization module status and identity. Access this class through `SFMCSdk.personalization`.

## Declaration

```swift
@objc(SFMCSdkPersonalization)
public final class PERSONALIZATION : NSObject, SFMCModuleApi

@objc
public func getStatus() -> ModuleStatus

@objc
public func getIdentity() -> ModuleIdentity?
```

## Methods

### `getStatus()`

```swift
@objc
public func getStatus() -> ModuleStatus
```

---

### `getIdentity()`

```swift
@objc
public func getIdentity() -> ModuleIdentity?
```

---
