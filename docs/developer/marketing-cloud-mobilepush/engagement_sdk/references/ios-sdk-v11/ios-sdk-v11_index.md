---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4161db6d9239d703d75c4acabb88239cd114d3cd4c4c6d2da8057551f486d021
title: Salesforce Marketing Cloud iOS SDK v11
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/ios-sdk-v11/ios-sdk-v11_index.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/ios-sdk-v11_index.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9d93bdebb2a97a6e3e7258e3d2815b449feabd8c4b0fc08d532d8d03cda1abc
products:
  - Marketing Cloud Engagement
---
# Salesforce Marketing Cloud iOS SDK v11

Complete API reference for all iOS SDK modules.

## SDK Modules

### [SFMC SDK (Foundation)](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmc-sdk/sfmc-sdk_index.md)

Foundation SDK providing core infrastructure for all Marketing Cloud iOS SDKs

### [MCE SDK (Marketing Cloud Engagement)](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/mce-sdk/mce-sdk_index.md)

Marketing Cloud Engagement SDK for MobilePush, location, and inbox

### [MAM Core Module (Mobile App Messaging)](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/mam-core/mam-core_index.md)

Mobile App Messaging SDK for registration, analytics, and in-app messages

### [IAM Feature Module (In-App Messaging)](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/iam-feature/iam-feature_index.md)

In-App Messaging module with template rendering and frequency capping

### [Push Feature Module](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/push-feature/push-feature_index.md)

Push notification module for token management and badge handling

### [Extension SDK (Rich Notifications)](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/extension-sdk/extension-sdk_index.md)

Notification Service and Content Extensions for rich push notifications

---

## Requirements

- **iOS:** 12.0+
- **Xcode:** 26+
- **Swift:** 5.0+

## Installation

```ruby
# Podfile
pod 'MarketingCloud-SFMCSdk', '~> 4.0'
pod 'MarketingCloudSDK', '~> 11.0'  # or
pod 'SFMobileAppMessagingSDK', '~> 2.0'
```

See individual module documentation for detailed installation instructions.

## Documentation

- [Developer Guide](https://developer.salesforce.com/docs/marketing/mobilepush/guide)
- [Release Notes](https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS/releases)

## Support

- [Salesforce Stack Exchange](https://salesforce.stackexchange.com/)
- [GitHub Issues](https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS/issues)
