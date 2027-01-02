---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aafe1aae1715c549db1a1d0a793332cd818254075d056de515bb91b8ffdab920
title: Manage Calendar Events on a Mobile Device
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/calendarservice/use-calendarservice.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-calendarservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f91fb4225b9affc46c70eb03b4899003b4fbd1070ad139235463f64e90cba9e1
products:
  - Mobile App
---

# Manage Calendar Events on a Mobile Device

A Lightning web component can use a device’s calendar functionality to create, read, update, and delete calendar events to and from the device. When these calendar-related actions occur, the event data is returned to the Lightning web component that invoked it.

Calendar events are managed locally on the mobile device, and don’t need a network connection. However, CalendarService requires access to platform-specific APIs that are available only within compatible Salesforce mobile apps.

**important:** CalendarService does not and cannot function when running in a web browser, whether on a desktop or mobile device.

- **[CalendarService User Experience](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-calendarservice-intro.md)**


    Your component can deliver any user experience you like. There are a number of common calendar-based features where CalendarService might be suitable.

- **[Use the CalendarService API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-calendarservice-in-a-lightning-component.md)**


    To develop a Lightning web component with calendar-based features, use the CalendarService API as your method for accessing a device’s native calendar functionality.

- **[CalendarService Example](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-calendarservice-example.md)**


    Here’s a basic example of a Lightning web component that displays calendar events and allows the user to perform basic calendar-related functions.

- **[Compatibility and Requirements](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-calendarservice-compatibility.md)**


    CalendarService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It requires access to device hardware and device platform APIs. This access is only available when CalendarService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device. **

- **[Considerations and Limitations](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-calendarservice-considerations.md)**


    Keep the following in mind when developing features that use the CalendarService API.

**See Also**

- [_Lightning Web Components Developer Guide:_ CalendarService API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-calendarservice.html)
