---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b28a4217d06850fabb9042c72fe849b59c9c84801001174eb5462244adb68439
title: isAvailable()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/calendarservice/reference-lightning-calendarservice-isavailable.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-calendarservice-isavailable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6289995e00f81e1160cfa22f9fa52db5e6adb023b9c80f62f8eb7cd53b62a3e
products:
  - Salesforce Platform
---
# `isAvailable()`

Use this function to determine whether CalendarService functionality is available.

## Syntax

```
import { getCalendarService } from 'lightning/mobileCapabilities';
isAvailable(): Boolean
```

## Parameters

None.

## Returns

Returns `true` when used on a [supported device](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_calendarservice_compatibility.htm), and `false` otherwise.

## Usage

Use this function to disable or hide calendar-related features on platforms where calendars aren’t supported. For example:

```javascript
handleGetCalendarClick(event) {
  const myCalendarService = getCalendarService();
  if(myCalendarService.isAvailable()) {
    // Perform calendar-related operations
  }
  else {
    // CalendarService not available, or consuming app hasn’t implemented it
    // Not running on a device with native calendar functionality, etc.
    // Handle with message, error, beep, and so on
  }
}
```
