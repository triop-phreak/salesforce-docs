---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 884653068f3483be57779e36942baa40ac4d326d7c35b3219eb327ef7fae8665
title: CancelOrderEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_CancelOrderEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_CancelOrderEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b46421cb644140079cf78fd6fd5e1c34040131471107da8fc6877a40654fe658
products:
  - Marketing Cloud Engagement
---
# CancelOrderEvent

## Package

`com.salesforce.marketingcloud.sfmcsdk.components.events`

## Description

A class representing an e-commerce event triggered when a user cancels an order.

## Inheritance

```kotlin
class CancelOrderEvent : OrderEvent
```

This class extends `OrderEvent` to provide specialized functionality for order cancellation tracking.

## Platform

- **Target:** androidJvm

## SDK Information

Part of the Salesforce Marketing Cloud Unified SDK (SFMC SDK v3.1.0)

## Overview

`CancelOrderEvent` is used to track and record when users cancel their orders within an e-commerce application. This event type inherits from the base `OrderEvent` class and is part of the Marketing Cloud's event tracking system for monitoring user interactions and purchase behavior.

## Navigation

- **Parent Module:** Salesforce Marketing Cloud Unified SDK
- **Package:** com.salesforce.marketingcloud.sfmcsdk.components.events
- **Parent Class:** OrderEvent
