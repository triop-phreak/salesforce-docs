---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 623f80473af4cee75a6dc21635a12502cf87767a20414247dbee937d3c7825d0
title: getEvents(startDateSecondsUTC, endDateSecondsUTC, calendars?, options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/calendarservice/reference-lightning-calendarservice-getevents.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-calendarservice-getevents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e4faa12808e172062c2c4449dfd177039dfbda179294aacdda0be6cabe6c296
products:
  - Salesforce Platform
---
# `getEvents(startDateSecondsUTC, endDateSecondsUTC, calendars?, options)`

Returns all events of all available calendar events in a specified date range from the specified calendars.

## Syntax

```javascript
import { getCalendarService } from 'lightning/mobileCapabilities';
getEvents(
  startDateSecondsUTC: number,
  endDateSecondsUTC: number,
  calendars?: string[],
  options: CalendarServiceOptions
  ): Promise<Object>
```

## Parameters

- `startDateSecondsUTC`—(Required) The start of the date range.
- `endDateSecondsUTC`—(Required) The end of the date range.
- `options`—(Required) A [`CalendarServiceOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-calendarservice-data-types.md) object to configure the CalendarService request.
- `calendars`— The titles of calendars to get events from. If not provided, or null is passed in, events are fetched from all available calendars.

## Returns

A Promise object that resolves as an array of `Calendar` objects. If an error is encountered, the array is empty.

## Usage

Use this function to fetch all available events in a specified date range from specified calendars.

```javascript
myCalendarService
  .getEvents(options)
  .then((results) => {
    this.events = results;
  })
  .catch((error) => {
    this.events = [];
    console.error("Error code: " + error.code);
    +console.error("Error message: " + error.message);
  });
```

- If the `calendars` property is null, events are fetched from all available calendars.
- If an error occurs, the error is returned via a rejected promise. Handle errors in a `catch` clause.
