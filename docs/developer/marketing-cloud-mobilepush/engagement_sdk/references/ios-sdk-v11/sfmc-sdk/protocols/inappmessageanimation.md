---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eba90de1abed3deeb893044bd06a74af82a62128bb5b98b4963df56603f7bec1
title: InAppMessageAnimation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/sfmc-sdk/protocols/inappmessageanimation.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessageanimation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a255c9d99f0954338adefd5c3fc1f083a80cd2b602855983cd606dbbf2ab79a
products:
  - Marketing Cloud Engagement
---
# InAppMessageAnimation

`Protocol`

## Declaration

```swift
@objc(SFMCSdkInAppMessageAnimation)
public protocol InAppMessageAnimation

var type: InAppMessageAnimationType { get }

var duration: Int { get }
```

## Cases

### `type`

```swift
var type: InAppMessageAnimationType { get }
```

---

### `duration`

```swift
var duration: Int { get }
```

---
