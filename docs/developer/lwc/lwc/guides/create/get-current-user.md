---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20b5fac6aefa56d0e218e7312910ae84fb30384f479999fd58497797b396715e
title: Get Information About the Current User
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/get-current-user.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/get-current-user.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0813870f6ad39e72c919e63e44cef831afb644ac7a4224222b09e33108502f61
products:
  - Salesforce Platform
---
# Get Information About the Current User

To get information about the current user, use the `@salesforce/user` scoped module.

```javascript
import property from "@salesforce/user/property";
```

- `property`—The supported properties are `Id`, which is the user’s ID, and `isGuest`, which is a boolean value indicating whether the user is a guest user. Use the `isGuest` property to check whether or not the user is authenticated in the Experience Builder site.

This sample code imports the current user ID and assigns it to the `userId` property to provide access in the HTML template.

```
import { LightningElement } from 'lwc';
import Id from '@salesforce/user/Id';

export default class MiscGetUserId extends LightningElement {
    userId = Id;
}

```

To reference a user ID in a template, use `{property}` syntax, which is the same syntax you use to reference any JavaScript property.

```html
<!-- miscGetUserId -->
<template>
  <lightning-card title="MiscGetUserId" icon-name="custom:custom19">
    <div class="slds-m-around_medium">
      <p>User Id:</p>
      {userId}
    </div>
  </lightning-card>
</template>
```

**note:** You can use `@salesforce/user` in a [TypeScript file](https://developer.salesforce.com/docs/platform/lwc/guide/ts.md). This scoped module corresponds to the `user.d.ts` type definition in the [@salesforce/lightning-types](https://www.npmjs.com/package/@salesforce/lightning-types) npm package.

**See Also**

- [@salesforce Modules](https://developer.salesforce.com/docs/platform/lwc/reference/reference-salesforce-modules.md)
- [_Salesforce Help_: Configure the Guest User Profile](https://help.salesforce.com/articleView?id=rss_config_guest_user_profile.htm&type=5)
