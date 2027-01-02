---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f02a6657b98930290e2456c157ea32d737e11f0b860eb7c457536fcf20d0038
title: InAppMessageAnimationType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/sfmc-sdk/enums/inappmessageanimationtype.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessageanimationtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68f5bbaf5c54382b94df1446d2b8e50f96d0930e4ec5c7d28a411eb0512da30f
products:
  - Marketing Cloud Engagement
---
# InAppMessageAnimationType

`Enumeration`

## Declaration

```swift
@objc(SFMCSdkInAppMessageAnimationType)
public enum InAppMessageAnimationType : Int

case unknown = -1

case fade = 0

case slideTop

case slideBottom

case slideLeft

case slideRight

case none
```

## Cases

### `unknown`

Represents an unsupported or unrecognized animation type.

```swift
case unknown = -1
```

---

### `fade`

```swift
case fade = 0
```

---

### `slideTop`

```swift
case slideTop
```

---

### `slideBottom`

```swift
case slideBottom
```

---

### `slideLeft`

```swift
case slideLeft
```

---

### `slideRight`

```swift
case slideRight
```

---

### `none`

```swift
case none
```

---
