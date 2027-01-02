---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c49f0d1829bf20752fe20bd1c7e38e85b5251317e552b8bc5e12f7cdc73be34b
title: Create Custom Record Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/advanced-customizations/advanced-custom-records.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/advanced-custom-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39196f1dc2ce46c5264a38f10c7939b8a05978d706474eb4e2ef710e7777bd8b
products:
  - Experiences
---

# Create Custom Record Components

The Build Your Own (LWR) template doesn’t include record components, but you can use the User Interface API to construct your own custom components.

Although many Aura template components aren’t available as Lightning web components, you can extend existing Lightning web components, as detailed in the [Lightning Web Components Reference](https://developer.salesforce.com/docs/component-library/overview/components). However, User Interface APIs aren’t yet available for related record lists, so you can’t fully construct these types of components.

**tip:** See examples of custom record home and record detail components in `customRecord/force-app/main/default/lwc` in the [code samples files](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/intro/intro-resources.md#code-sample-files).

## Create a Custom Cell for Record Lists

Let’s say you want to add a custom column to the data table in your record list component—in this case, the Account Name column.

![Record list](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_records.png)

To add a custom cell to your record list, you can extend `LightningDatatable` to define a custom data type. In this example, the name of the record is displayed in the table with a hyperlink to its record page.

```javascript
import { LightningDatatable } from ‘lightning/datatable;

export default class RecordTable extends LightningDatatable {
   // define a new custom type… the custom cell will have a markup
   // represented by the template attribute
   static customTypes = {
      ‘name’: {
         template: ‘./name.html’
   };
}
```

We then define the markup for the custom type inside our template. To display a hyperlink to a record page, we create a separate record link component and provide the values supplied by the record table component.

```javascript
// inside name.html
<template>
   <c-record-link
      object-api-name={value.objectApiName}
      record-id={value.id}
      label={value.name}>
   </c-record-link>
</template>
```

## Navigate to a Record Page or Custom Action

**note:** User Interface APIs aren’t yet available for actions. For basic record creation and editing, consider using a separate page and a `lightning-record-form` or a custom Apex controller.

Record components can extend `NavigationMixin` from `lightning/navigation`, which allows your web component to generate a URL for navigating record and object pages.

```javascript
import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class RecordList extends NavigationMixin(LightningElement) {
   ...
}
```

Using `NavigationMixin.Navigate`, you provide the desired page type and route parameters. This function generates a new URL and navigates to it, which is useful for performing actions on another page. Record `actionNames` other than `view` require a custom page.

Here’s an example for navigating to a custom page to edit a record.

```javascript
handleEdit() {
    // assumes you have created a custom page with API Name “record”
    this[NavigationMixin.Navigate]({
        type: 'comm__namedPage',
        attributes: {
            name: 'record__c'
        },
        state: {
            objectApiName: this.objectApiName,
            recordId,
            actionName: 'edit'
        }
    });
}
```

The result generates a URL that can be used for a new record page.

**important:** Custom solutions for object pages using preconfigured route parameters have only limited support. Use at your own risk. Use Salesforce-provided page templates when possible.

