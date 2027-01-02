---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db303befa8bd10c5b68f64a364edc21289e69012aed4a09bacfd1ca1be980bc0
title: Import Objects and Fields from @salesforce/schema
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/apex/apex-schema.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-schema.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dca89bc9c66eb84bf0bbbd3be838fb434d88b3c064576b9039f3d253beb0caa0
products:
  - Salesforce Platform
---
# Import Objects and Fields from `@salesforce/schema`

If you import references to objects and fields, Salesforce verifies that the objects and fields exist (which also catches typos), prevents objects and fields from being deleted, and cascades any renamed objects and fields into your component's source code. It also ensures that dependent objects and fields are included in change sets and packages. Importing references to objects and fields ensures that your code works, even when object and field names change.

If a component gets an object via an Apex class and imports references to the object from `@salesforce/schema`, call `getSObjectValue()` to get a field value from the object.

```javascript
getSObjectValue(sobject, fieldApiName);
```

- **`{sobject}`**—The object returned by the Apex method.
- **`{fieldApiName}`**—The API name of the field. The value can be either a string or reference to a field imported from `@salesforce/schema`.
  - In your `fieldApiName` input, you can specify up to three **relationship fields** to reference parent objects and fields. Follow this format: `<SObjectName>.<relationship-1>.<relationship-2>.<relationship-3>.<fieldName>`.

Let’s look at the `apexStaticSchema` component from [lwc-recipes](https://github.com/trailheadapps/lwc-recipes). The component gets its data from an Apex method that returns a single contact.

![Shows a contact, Amy Taylor, with title, VP of Engineering, and email address.](https://developer.salesforce.com/media/apex_static_schema.png)

```apex
// ContactController.cls
public with sharing class ContactController {
    @AuraEnabled(cacheable=true)
    public static Contact getSingleContact(){
        return [SELECT Id, Name, Title, Phone, Email, Picture__c FROM Contact LIMIT 1];
    }

}
```

The JavaScript imports the `getSObjectValue` function and the `getSingleContact` method from `@salesforce/apex`. It imports references to contact fields from `@salesforce/schema`.

The Apex method is wired to the `contact` property. The `name`, `title`, and `email` properties in the template have getters that call `getSObjectValue()` to extract the value from the specified field.

```javascript
// apexStaticSchema.js
import { LightningElement, wire } from "lwc";
import { getSObjectValue } from "@salesforce/apex";
import getSingleContact from "@salesforce/apex/ContactController.getSingleContact";

import NAME_FIELD from "@salesforce/schema/Contact.Name";
import TITLE_FIELD from "@salesforce/schema/Contact.Title";
import EMAIL_FIELD from "@salesforce/schema/Contact.Email";

export default class ApexStaticSchema extends LightningElement {
  @wire(getSingleContact) contact;

  get name() {
    return this.contact.data ? getSObjectValue(this.contact.data, NAME_FIELD) : "";
  }
  get title() {
    return this.contact.data ? getSObjectValue(this.contact.data, TITLE_FIELD) : "";
  }
  get email() {
    return this.contact.data ? getSObjectValue(this.contact.data, EMAIL_FIELD) : "";
  }
}
```


```html
<!-- apexStaticSchema.html -->
<template>
  <lightning-card title="ApexStaticSchema" icon-name="custom:custom63">
    <template lwc:if={contact.data}>
      <div class="slds-m-around_medium">
        <p>{name}</p>
        <p>{title}</p>
        <p><lightning-formatted-email value={email}></lightning-formatted-email></p>
      </div>
    </template>
    <template lwc:elseif={contact.error}>
      <c-error-panel errors={contact.error}></c-error-panel>
    </template>
  </lightning-card>
</template>
```

**See Also**

- [Import References to Salesforce Objects and Fields](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md)
