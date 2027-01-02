---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92870a98aed2dd62eb8d1d07ccef737a3d9d44ad324b893fb5393d827448546e
title: InAppMessageCloseAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/sfmc-sdk/classes/inappmessagecloseaction.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessagecloseaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3266099e544eed6318623d34cf7d7a57b3eb8daa038b9fcd82743288f553eed0
products:
  - Marketing Cloud Engagement
---
# InAppMessageCloseAction

`Class`

Describes how an in-app message was closed. The SDK passes this object to `InAppMessageEventDelegate.didClose(inAppMessage:action:)`.

## Declaration

```swift
@objc(SFMCSdkInAppMessageCloseAction)
public class InAppMessageCloseAction : NSObject

public init(dismissReason: InAppMessageDismissReason, id: String?)

public func getDismissReason() -> InAppMessageDismissReason

public func getId() -> String?
```

## Methods

### `init(dismissReason:id:)`

```swift
public init(dismissReason: InAppMessageDismissReason, id: String?)
```

---

### `getDismissReason()`

```swift
public func getDismissReason() -> InAppMessageDismissReason
```

---

### `getId()`

```swift
public func getId() -> String?
```

---
