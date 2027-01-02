---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00206064d3173342c43798dc364076940f8e9e87e413a7665cfae7bf61ee03d5
title: isAvailable()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/locationservice/reference-lightning-locationservice-isavailable.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-isavailable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d92d866795172d0b25f88d404813471d23404f6214d18215acf1ea28b24f342
products:
  - Salesforce Platform
---
# `isAvailable()`

Determines whether location service functionality is available.

## Syntax

```javascript
import { getLocationService } from 'lightning/mobileCapabilities';
isAvailable(): Boolean
```

## Parameters

None.

## Returns

Returns `true` when used on a [supported device](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_locationservice_compatibility.htm), and `false` otherwise.

## Usage

Use this function to disable or hide location-based features on platforms where location services aren’t supported. For example:

```javascript
handleFindMeClick() {
  const myLocationService = getLocationService();
  if (myLocationService.isAvailable()) {
    // Perform location-based requests
  }
  else {
    // LocationService isn’t available
     // Not running on hardware with GPS, or not inside mobile app
    // Handle with message, error, beep, and so on
  }
}
```

**See Also**

- [LocationService Example](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_locationservice_example.htm)
