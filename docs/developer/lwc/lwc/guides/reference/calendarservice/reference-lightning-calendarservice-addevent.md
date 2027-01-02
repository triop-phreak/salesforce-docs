---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54970e24ed9290928e0ce7e7d243c5a106d16c7f9ce4265afc1a6be1fdad68bf
title: addEvent(event, options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/calendarservice/reference-lightning-calendarservice-addevent.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-calendarservice-addevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea32c862be0a00911acb4608458d8569de76f4a6f9c061375b67bd9965fe4c05
products:
  - Salesforce Platform
---
# `addEvent(event, options)`

Adds an event to the device’s calendar.

## Syntax

```
import { getCalendarService } from 'lightning/mobileCapabilities';
addEvent(event: Event,
  options: CalendarServiceOptions
  ): Promise<Object>
```

## Parameters

- `event`—(Required) An `Event` object to be added to the device’s calendar.
- `options`—(Required) A [`CalendarServiceOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-calendarservice-data-types.md) object to configure the CalendarService request.

## Returns

A Promise object that resolves as a coerced version of the `Event` parameter. If an error is encountered, an error message is returned.

## Usage

Use this function to add an event to a device’s calendar.

```javascript
myCalendarService
  .addEvent(event, options)
  .then((results) => {
    this.addedEvent = results;
  })
  .catch((error) => {
    console.error("Error code: " + error.code);
    +console.error("Error message: " + error.message);
  });
```

For more information on when and why CalendarService coerces (changes) event data, see [Implicit Data Coercion](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_calendarservice_in_a_lightning_component.htm#implicitdatacoercion).

**See Also**

- [Use the CalendarService API](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_calendarservice_in_a_lightning_component.htm)
