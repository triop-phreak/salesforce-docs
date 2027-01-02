---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3474bb9af5bec24a3216c4cfb5c53ee2e748c47babc7803c9df20e627b5e1b70
title: getContacts(options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/contactsservice/reference-lightning-contactsservice-getcontacts.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-contactsservice-getcontacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84e4f648ea51561d9c3fd324c205ff5b5949d1278e692972452ff6592f545aec
products:
  - Salesforce Platform
---
# `getContacts(options)`

Allows the user to pick one or more contacts from the device’s Contacts app. If needed, presents a permissions pop-up to the user to request access to contacts first, and then presents the user with the contacts selector.

## Syntax

```javascript
import { getContactsService } from 'lightning/mobileCapabilities';
getContacts(OPTIONS: ContactsServiceOptions): Promise<Object>
```

## Parameters

- `options`—(Required) A [`ContactsServiceOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-contactsservice-data-types.md) object to configure the ContactsService request.

## Returns

- A Promise object that resolves as an array of [`Contact`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-contactsservice-data-types.md) objects. If an error is encountered, the array is empty.

- A rejected promise returns a [`ContactsServiceFailure`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-contactsservice-data-types.md) object containing details about the error.

## Usage

This function presents a contacts selection list, and then returns a list of the contacts that were selected.

```javascript
myContactsService
  .getContacts(options)
  .then((results) => {
    this.contacts = results;
  })
  .catch((error) => {
    this.contacts = [];
    console.error("Error code: " + error.code);
    +console.error("Error message: " + error.message);
  });
```

When this function is called, a list view displaying device contacts is displayed on the mobile device. The user can select any number of contacts, and then tap the check mark icon to continue.

- `getContacts()` is a synchronous function. That is, JavaScript execution pauses while the selection list is on screen. The user must finish selecting contacts and tap the continue button, or cancel the operation, for the promise to resolve. Your component’s execution resumes when the promise resolves.
- When contacts are selected, the result is returned via a fulfilled promise. Handle successful results in a `then` clause.
- If an error occurs, the error is returned via a rejected promise. Handle errors in a `catch` clause.
- If the user cancels contact selection, the promise is rejected with a `ContactsServiceFailure.code`value of `USER_DISMISSED`.
- The contacts selection list is a device-native window, and can’t be customized.
- While you can’t customize the contacts selection window itself, you can present a custom interface before contacts selection. After contacts selection, you can present another custom interface to offer additional options or features for processing the selected contacts.

**See Also**

- [ContactsService Example](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_contactsservice_example.htm)
- [ContactsService Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-contactsservice-data-types.md)
