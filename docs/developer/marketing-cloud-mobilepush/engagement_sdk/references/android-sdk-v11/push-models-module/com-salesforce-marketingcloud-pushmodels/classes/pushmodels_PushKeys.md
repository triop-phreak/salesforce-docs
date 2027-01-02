---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65f2d3c3857faf19ab5e95ccec4dea9537040ca42a915cad23f8c87642fbeeec
title: PushKeys
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels/classes/pushmodels_PushKeys.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels_PushKeys.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6746c5348e86318fffa7490b09ed3105ae5eb8e126fe2305c60fa0e9f5e9082
products:
  - Marketing Cloud Engagement
---
# PushKeys

**Package:** `com.salesforce.marketingcloud.pushmodels`  
**Module:** Push Models Module v1.0.2  
**Type:** `object`

## Overview

`PushKeys` is a Kotlin object that provides constant string keys used for push notification configuration in the Salesforce Marketing Cloud Unified SDK.

## Properties

All properties are `const val` of type `String`:

### Layout & Styling

- **`alignment`** - Alignment configuration key
- **`backgroundColor`** - Background color configuration key
- **`fontColor`** - Font color configuration key
- **`fontSize`** - Font size configuration key
- **`fontStyle`** - Font style configuration key
- **`padding`** - Padding configuration key

### Content

- **`title`** - Title text key
- **`subtitle`** - Subtitle text key
- **`text`** - Body text content key
- **`altText`** - Alternative text key

### Media & Icons

- **`icon`** - Icon resource key
- **`smallIcon`** - Small icon resource key
- **`largeIcon`** - Large icon resource key
- **`media`** - Media content key

### Interactive Elements

- **`actions`** - Actions configuration key
- **`buttons`** - Buttons configuration key
- **`url`** - URL link key

### Structure

- **`items`** - List items key
- **`style`** - Style configuration key
- **`type`** - Type identifier key
- **`identifier`** - Unique identifier key
- **`viewTemplate`** - View template configuration key

### Timing

- **`timerInMilliSec`** - Timer duration in milliseconds key

## Usage

These constants are used as keys for configuring push notification properties and layouts within the Salesforce Marketing Cloud SDK.

---

**Source:** [MarketingCloudSDK-Android Javadocs](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/pushmodelsmodule/com.salesforce.marketingcloud.pushmodels/-push-keys/index.html)
