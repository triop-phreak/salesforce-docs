---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62fd046329e34f22d2cd582f2d2e2f87a9ac98354032c4ec1b056c02f524c569
title: getCalendars(options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/calendarservice/reference-lightning-calendarservice-getcalendars.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-calendarservice-getcalendars.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 541df1363ad8a5c6a46d39e573bb8e56d047b0eae8fd631fe97fbbea22c02e6f
products:
  - Salesforce Platform
---
# `getCalendars(options)`

Returns all available calendars from the device’s native Calendar application. If needed, a permission pop-up for the user to grant calendar access is presented first.

## Syntax

```
import { getCalendarService } from 'lightning/mobileCapabilities';
getCalendars(options: CalendarServiceOptions): Promise<Object>
```

## Parameters

- `options`—(Required) A [`CalendarServiceOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-calendarservice-data-types.md) object to configure the CalendarService request.

## Returns

A Promise object that resolves as an array of `Calendar` objects. If an error is encountered, the array is empty.

## Usage

Use this function to make device calendars available for use with CalendarService.

```javascript
myCalendarService
  .getCalendars(options)
  .then((results) => {
    this.calendars = results;
  })
  .catch((error) => {
    this.calendars = [];
    console.error("Error code: " + error.code);
    +console.error("Error message: " + error.message);
  });
```

- This function is a prerequisite for using any other CalendarService functionality; in other words, this function must be called before any other CalendarService function, except for `getCalendarService()`.
- If an error occurs, the error is returned via a rejected promise. Handle errors in a `catch` clause.
