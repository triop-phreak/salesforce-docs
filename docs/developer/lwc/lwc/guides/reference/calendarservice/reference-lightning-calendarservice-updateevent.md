---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86b98423bc733367088eae5f71b94ab66743765c212c671b0c07de0056908d1a
title: updateEvent(updatedEvent, options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/calendarservice/reference-lightning-calendarservice-updateevent.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-calendarservice-updateevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 927cbaab2eed3e0446c0a9dcf59c98b8e3817858ff97d635b3c6e3a63db15bc7
products:
  - Salesforce Platform
---
# `updateEvent(updatedEvent, options)`

Updates an event in the device’s calendar.

**note:** Using `updateEvent()` is an inherently dangerous action, as it allows event data to be irreversibly altered. Use caution when using this functionality in your component. At an absolute minimum, consider adding a confirmation window for your users that clearly states the outcome of the action, with an option for them to cancel if they wish.

## Syntax

```
import { getCalendarService } from 'lightning/mobileCapabilities';
updateEvent(updatedEvent: Event,
  options: CalendarServiceOptions
  ): Promise<Object>
```

## Parameters

- `updatedEvent`—(Required) An `Event` object with updated data to replace the existing data in the corresponding event on the device’s calendar.
- `options`—(Required) A [`CalendarServiceOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-calendarservice-data-types.md) object to configure the CalendarService request.

## Returns

A Promise object that resolves as a coerced version of the `Event` parameter. If an error is encountered, an error message is returned.

## Usage

Use this function to update an event on a device’s calendar.

```javascript
myCalendarService
  .updateEvent(updatedEvent, options)
  .then((results) => {
    this.updatedEvent = results;
  })
  .catch((error) => {
    console.error("Error code: " + error.code);
    +console.error("Error message: " + error.message);
  });
```

For more information on when and why CalendarService coerces (changes) event data, see [Implicit Data Coercion](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_calendarservice_in_a_lightning_component.htm#implicitdatacoercion).

**See Also**

- [Use the CalendarService API](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_calendarservice_in_a_lightning_component.htm)
