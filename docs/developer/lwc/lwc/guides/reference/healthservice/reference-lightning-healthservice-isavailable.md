---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58717079290e4b9d25fe860152ae9348d7dbc4691393cf4294253829fd9098f6
title: isAvailable()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/healthservice/reference-lightning-healthservice-isavailable.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-healthservice-isavailable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7903b9c59bd97bec8bfb42bd1e8d77a43a987e05b22fbb6edfcaa884c95f7abc
products:
  - Salesforce Platform
---
# `isAvailable()`

Use this function to determine whether HealthService functionality is available.

## Syntax

```javascript
import { getHealthService } from 'lightning/mobileCapabilities';
isAvailable(): Boolean
```

## Parameters

None.

## Returns

Returns `true` when used on a [supported device](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_healthservice_compatibility.htm) and `false` otherwise.

## Usage

Use this function to disable or hide health data features on platforms where HealthService isn’t supported. For example:

```javascript
handleGetWeightClick() {
  const myHealthService = getHealthService();
  if (myHealthService.isAvailable()) {
    // Perform health data operations
  }
  else {
    // HealthService isn’t available, or consuming app hasn’t implemented it
    // Not running on a device with a health store, etc.
    // Handle with message, error, beep, and so on
  }
}
```

**See Also**

- [HealthService Example](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_healthservice_example.htm)