---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5e3f9b5fd2fa40c27605924fc5ba67d1bd2c3b8e8f71c0f84e69efa9d279760
title: isAvailable()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/contactsservice/reference-lightning-contactsservice-isavailable.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-contactsservice-isavailable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d46d5d3807c77ebb4d826c8378553c2848e52c917ab443e724857fa464eb5d96
products:
  - Salesforce Platform
---
# `isAvailable()`

Use this function to determine whether ContactsService functionality is available.

## Syntax

```javascript
import { getContactsService } from 'lightning/mobileCapabilities';
isAvailable(): Boolean
```

## Parameters

None.

## Returns

Returns `true` when used on a [supported device](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_contactsservice_compatibility.htm) and `false` otherwise.

## Usage

Use this function to disable or hide contacts-related features on platforms where contacts aren’t supported. For example:

```javascript
handleFindMeClick() {
  const myContactsService = getContactsService();
  if (myContactsService.isAvailable()) {
    // Perform contacts-related operations
  }
  else {
    // ContactsService isn’t available, or consuming app hasn’t implemented it
    // Not running on a device with a contacts address book, etc.
    // Handle with message, error, beep, and so on
  }
}
```

**See Also**

- [ContactsService Example](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_contactsservice_example.htm)
