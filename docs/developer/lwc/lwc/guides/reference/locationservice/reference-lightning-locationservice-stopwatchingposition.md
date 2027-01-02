---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 032741405d04f97a8bd5ab97e1336cc20b88903c0dacbc0cc3cfe01d7ad8d6f2
title: stopWatchingPosition(watchId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/locationservice/reference-lightning-locationservice-stopwatchingposition.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-stopwatchingposition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44fc9d0a12c2c900b0ef46e59f70f04ec1e7c73e52f6ea6f95013e792a89c367
products:
  - Salesforce Platform
---
# `stopWatchingPosition(watchId)`

Unsubscribes from location updates for the mobile device.

**note:** This function will be retired in a future release. From feedback, we’ve determined that the limitations of the API render it unsuitable for many customer use cases. Additional Android and iOS platform constraints require us to fully reevaluate our approach. We’re exploring the possibility of replacing this API in a future release.

## Syntax

```javascript
import { getLocationService } from 'lightning/mobileCapabilities';
stopWatchingPosition(watchId: number): void;
```

## Parameters

- `watchId`—(Required) An integer identifier for an active location subscription, returned by a call to [`startWatchingPosition()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-startwatchingposition.md).

## Returns

None.

## Usage

This function ends an existing subscription to location updates.

```javascript
stopTracking() {
  let locationService = getLocationService();
  locationService.stopWatchingPosition(this.myLocationWatchId);
}
```

Calling `stopWatchingPosition()` releases resources used to track the current location. You can’t reactivate a watch that’s been stopped. Create a new location subscription with `startWatchingPosition()` instead.

**See Also**

- [startWatchingPosition(options, callback)](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-startwatchingposition.md)
