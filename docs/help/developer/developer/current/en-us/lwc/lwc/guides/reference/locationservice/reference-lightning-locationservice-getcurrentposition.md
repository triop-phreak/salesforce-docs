---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd1235fa7a064ddb97622b8f073b701468ce9054eb80791edfea573e80b07f0c
title: getCurrentPosition(options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/locationservice/reference-lightning-locationservice-getcurrentposition.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-getcurrentposition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 168a196f8c2b1bcb05f0effee452e2956832fa7ae303eb0f9944238147d62d37
products:
  - Salesforce Platform
---
# `getCurrentPosition(options)`

Gets the device’s current geolocation.

## Syntax

```javascript
import { getLocationService } from 'lightning/mobileCapabilities';
getCurrentPosition(options: LocationServiceOptions): Promise<Object>
```

## Parameters

- `options`—(Required) A [`LocationServiceOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-data-types.md) object to configure the location request.

## Returns

A Promise object that resolves as a [`Location`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-data-types.md) object with the device location details.

A rejected promise returns a [`LocationServiceFailure`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-data-types.md) object containing details about the error.

## Usage

This function performs a one-time location request, and returns the device’s current location at that time.

```javascript
myLocationService
  .getCurrentPosition({ enableHighAccuracy: true })
  .then((result) => {
    this.myLocation = result.coords;
  })
  .catch((error) => {
    console.error(error);
  });
```

When this function is called, a request to get the current location is submitted to the device’s location capabilities. When the device’s current location is determined, the promise resolves with a `Location` object. Determining the current location can take varying lengths of time, from nearly instant to many seconds, depending on a number of external factors.

There’s no user interface associated with a location request. To provide feedback while waiting for a response, update your Lightning web component code. We suggest that you display a [lightning-spinner](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-spinner) just before calling `getCurrentPosition()`. Then remove the spinner in the `finally()` clause of the `getCurrentPosition()` promise handler.

**See Also**

- [LocationService Example](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_locationservice_example.htm)
- [LocationService Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-data-types.md)
