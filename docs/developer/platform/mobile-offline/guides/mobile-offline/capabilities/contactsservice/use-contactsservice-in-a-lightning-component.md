---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20863972f72fbac04c53a33217308aa5052b7fe77168fe3d2ca4076502435019
title: Use the ContactsService API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/contactsservice/use-contactsservice-in-a-lightning-component.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-contactsservice-in-a-lightning-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68d90c3005c676f98d765b1d0474658013dd98b6ac8c713046fd6baece0c9f6c
products:
  - Mobile App
---

# Use the ContactsService API

To develop a Lightning web component with contacts-based features, use the ContactsService API as your method for selecting contacts from a device’s address book.

1.  Import ContactsService into your component definition to make the ContactsService API functions available to your code.
2.  Test to make sure ContactsService is available before you call contacts-related functions.
3.  Use the `getContacts()` function to select and access contacts.

## Add ContactsService to a Lightning Web Component

In your component’s JavaScript file, import ContactsService using the standard JavaScript `import` statement. Specifically, import the [`getContactsService()`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-contactsservice-factory.html) factory function from the `lightning/mobileCapabilities` module, like so:

```javascript
import { getContactsService } from "lightning/mobileCapabilities";
```

After it’s imported into your component, use the factory function to get an instance of ContactsService. With your ContactsService instance, use the utility functions and constants to verify availability. Then use contacts-related functions to select contacts from the device.

## Test ContactsService Availability

ContactsService depends on physical device hardware and platform features. A component that uses ContactsService renders without errors on a desktop computer or in a mobile browser, but contacts-related functions fail. To avoid these errors, check if ContactsService functionality is available before you use it.

```javascript
handleGetContactsClick(event) {
    const myContactsService = getContactsService();
    if(myContactsService.isAvailable()) {
        // Perform contacts-related operations
    }
    else {
        // ContactsService not available, or consuming app hasn’t implemented it
        // Not running on hardware with contacts, address book, etc.
        // Handle with message, error, beep, and so on
    }
}


```

## Select Contacts from Device

It’s straightforward to create a custom contacts processing feature using ContactsService.

1.  Open the contacts selection list view using `getContacts()`.
2.  Your user selects contacts from the list.
3.  Process the results (the contacts data for the selected contacts).

For example:

```javascript
// Select on-device contacts, and then process them
myContactsService
  .getContacts(options)
  .then((results) => {
    // Do something with the contacts data
    this.contacts = results;
    console.log(results);
  })
  .catch((error) => {
    // Handle cancellation, or selection errors here
    this.contacts = [];
    console.error("Error code: " + error.code);
    +console.error("Error message: " + error.message);
  });
```

See [`getContacts(options)`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-contactsservice-getcontacts.html) for more details about how to handle contacts data, handle errors, and so on.

## Save a Contact to Device

To save a contact to the device's address book, construct a valid `Contact` object and pass it to the `putContact()` method.

1.  Create a `Contact` object in your JavaScript code with the desired details (name, phone, email, etc.). This data often comes from a Salesforce record.
2.  Call `putContact()`, passing the `Contact` object.
3.  Process the result, which is a `Contact` object of the successfully saved record, or handle the error.

For example:

```javascript
// First, create a contact object from your source data
const contactToSave = {
  name: {
    familyName: "Doe",
    givenName: "John",
  },
  phoneNumbers: [
    {
      label: "Work",
      value: "415-555-1212",
    },
  ],
  emails: [
    {
      label: "Work",
      value: "john.doe@example.com",
    },
  ],
};
// Now, save the contact to the device
myContactsService
  .putContact(contactToSave)
  .then((result) => {
    // The contact was successfully saved.
    console.log("Contact saved:", result);
  })
  .catch((error) => {
    // Handle errors here, such as the user denying permission or a failure to save.
    console.error("Error code: " + error.code);
    console.error("Error message: " + error.message);
  });
```

See the [ContactsService API reference](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-contactsservice.html) for full details about the `Contact` object structure.

**See Also**

- [_Lightning Web Components Developer Guide:_ ContactsService API](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-contactsservice.html)
- [ContactsService Example](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-contactsservice-example.md)
