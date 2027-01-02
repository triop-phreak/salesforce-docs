---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd5e75f89ee50bf05a1ca8d436e32a022eb55088928804b1c92555cf4aa674e1
title: Access and Manage Contacts on a Mobile Device
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/contactsservice/use-contactsservice.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-contactsservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 164a41e4c54f8b6a237a5a9921be3521750b33368b0a3f3c9d9e1f9a5823001c
products:
  - Mobile App
---

# Access and Manage Contacts on a Mobile Device

A Lightning web component can use a mobile device’s contacts features to select contacts from the device's address book or save new contacts to it. When contacts are selected, they’re returned to the Lightning web component that invoked it. Your component can then import the contacts into Salesforce, attach contact data to a record, or otherwise process the contacts as needed. Your component can also take contact information from Salesforce and export it to create a new contact on the device.

Contacts are accessed locally on the mobile device, and ContactsService doesn’t require a network connection. However, ContactsService requires access to platform-specific APIs that are available only within compatible Salesforce mobile apps.

**important:** ContactsService does not and cannot function when running in a web browser, whether on a desktop or mobile device.

- **[ContactsService User Experience](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-contactsservice-intro.md)**


    Your component can deliver any user experience you desire, but there’s a common flow for any component that imports or exports contact data.

- **[Use the ContactsService API](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-contactsservice-in-a-lightning-component.md)**


    To develop a Lightning web component with contacts-based features, use the ContactsService API as your method for selecting contacts from a device’s address book.

- **[ContactsService Example](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-contactsservice-example.md)**


    Here’s a minimal but complete example of a Lightning web component that uses ContactsService to select on-device contacts and then process the contact data in the component.

- **[Compatibility and Requirements](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-contactsservice-compatibility.md)**


    ContactsService is a JavaScript module that provides an API to Lightning web components to make mobile hardware and platform (operating system) features available in JavaScript. It **requires** access to device hardware and device platform APIs. This access is only available when ContactsService runs within a compatible Salesforce mobile app. **It does not and cannot function when running in a standard web browser, whether the browser runs on a desktop or mobile device.**

- **[Considerations and Limitations](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-contactsservice-considerations.md)**


    Keep the following in mind when developing features that use the ContactsService API.

**See Also**

- [_Lightning Web Components Developer Guide:_ ContactsService API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-contactsservice.html)
