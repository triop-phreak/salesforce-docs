---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc4c960f14297a04d19ad6dac2c1ae1af695e37412dd123a282bae9c7b83fe15
title: InAppMessageBorder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/sfmc-sdk/protocols/inappmessageborder.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessageborder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d2348ca8a7b6cf767e6e5145b9cfa8b5d8f9bf4ac085bb92d320bb65ebd4a1c
products:
  - Marketing Cloud Engagement
---
# InAppMessageBorder

`Protocol`

## Declaration

```swift
@objc(SFMCSdkInAppMessageBorder)
public protocol InAppMessageBorder

var width: InAppMessageSize { get }

var color: String? { get }
```

## Cases

### `width`

```swift
var width: InAppMessageSize { get }
```

---

### `color`

```swift
var color: String? { get }
```

---
