---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3125f7e90c93003aec3814d5658d275a871ea8ba48799fe721c3cb4388e4ba6d
title: Create a Custom Data Type for lightning-datatable
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-table-custom-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-table-custom-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b17d96f2a371c162d7f13915309e074d84a69e40308534ff15b97401c1a612c0
products:
  - Salesforce Platform
---
# Create a Custom Data Type for `lightning-datatable`

The `lightning-datatable` component formats data based on the type you specify for the column.

Before you create your own data type, check the standard data types to see if one meets your requirements. You can use type attributes to customize the output for many types. The standard data types are:

- `action`
- `boolean`
- `button`
- `button-icon`
- `currency`
- `date`
- `date-local`
- `email`
- `location`
- `number`
- `percent`
- `phone`
- `text` (default)
- `url`

For more information on standard data types and their type attributes, see the [`lightning-datatable` reference documentation](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-datatable).

Additionally, consider [SLDS styling hooks](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css-custom-properties.md) before you create your own data type. SLDS styling hooks help you customize a supported data type across the [shadow DOM](https://developer.salesforce.com/docs/platform/lwc/create/create-dom.md). For example, you can use an SLDS styling hook to apply a different color on a `button` data type.

**note:** This documentation uses the term _`lightning-datatable` component_ and _datatable_ interchangeably.

## How to Define Custom Data Types

The `lightning-datatable` component supports these approaches for defining custom types.

- Extend the `LightningDatatable` class. If your use case is simple, create a new datatable component that defines the custom type. A simple use case means the custom type can use a standard cell layout supplied by the datatable, and you don't require use of dynamic custom types. See [Define Your Custom Type by Extending LightningDatatable](#define-your-custom-type-by-extending-lightningdatatable).
- Use a slot. If you want to use dynamic custom types, pass the custom type into the `lightning-datatable` component in a slot. See [Pass in Custom Data Types Using a Slot](https://developer.salesforce.com/docs/platform/lwc/data/data-table-custom-types.md#pass-in-custom-data-types-using-a-slot).

## Define Your Custom Type by Extending `LightningDatatable`

Create your own data type to implement a custom cell, such as a delete row button or an image, or even a custom text or number display. You can also apply a custom class for each row on your custom data type.

To define and use a custom data type, extend the `LightningDatatable` class of the `lightning-datatable` component in a new component.

**note:** You can extend from `LightningDatatable` only to create a datatable with custom data types. Unless stated otherwise, extending any class besides `LightningElement` to create a Lightning web component isn’t supported.

Create a Lightning web component and define your type in an HTML template in the component folder. The template can contain the complete UI for a simple data type that doesn’t require JavaScript. The template can also embed a component that you define in another folder. For example, use a separate component when you want to include logic that determines what to display.

The UI that you include in the template can be whatever suits your use case and usability requirements.

Let’s look at the folder structure for the component `myCustomTypeDatatable`, which defines two custom types.

```ascii
myCustomTypeDatatable
   ├──customName.html
   ├──customNumber.html
   ├──myCustomTypeDatatable.js
   └──myCustomTypeDatatable.js-meta.xml
```

In your JavaScript file `myCustomTypeDatatable.js`, extend the `LightningDatatable` class and specify your type’s name and template file. This example creates a custom name type and custom number type using the `customName.html` and `customNumber.html` templates.

**note:** The names of the type and template don't have to match. The example uses `customName` for both the type name and the template file name. We recommend that you import the templates with different names to make it clear where you specify the type name and template name.

```javascript
//myCustomTypeDatatable.js
import LightningDatatable from "lightning/datatable";
import customNameTemplate from "./customName.html";
import customNumberTemplate from "./customNumber.html";

export default class MyCustomTypeDatatable extends LightningDatatable {
  static customTypes = {
    customName: {
      template: customNameTemplate,
      standardCellLayout: true,
      typeAttributes: ["accountName"],
    },
    customNumber: {
      template: customNumberTemplate,
      standardCellLayout: false,
      typeAttributes: ["status"],
    },
    // Other custom types here
  };
}
```

**note:** You can extend from `LightningDatatable` only to create custom data types. You can also handle custom data types using slots without extending `LightningDatatable`. See [Pass in Custom Data Types Using a Slot](https://developer.salesforce.com/docs/platform/lwc/data/data-table-custom-types.md#pass-in-custom-data-types-using-a-slot).

Pass in the following properties to the `customTypes` object.

| Custom Type Property | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `template`           | string  | The name of your type's imported HTML template.                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `typeAttributes`     | array   | The comma-separated list of attributes to pass to the custom data template. Access your data using the `typeAttributes.attributeName` syntax.                                                                                                                                                                                                                                                                                                                                                        |
| `standardCellLayout` | boolean | Specifies whether the standard layout is used. The default is false. The standard layout is used by all standard data types. The default layout for custom data types is the bare layout. See [Customize Data Type Layout and Styles](https://developer.salesforce.com/docs/platform/lwc/data/data-table-custom-types-styling.md). You can use the `standardCellLayout` to style cells for your custom data type to make them look similar to the standard data types. The `standardCellLayout` also supports accessibility and keyboard navigation. |

## Create a Custom Data Template

In your custom data template `customName.html`, add the markup for your data type. This example creates a custom type that renders a text label using a `lightning-badge` component.


```html
<!--customName.html-->
<template>
  <lightning-badge label={typeAttributes.accountName} icon-name="standard:account">
  </lightning-badge>
</template>
```

The `customNumber.html` template uses the default bare layout because `myCustomTypeDatatable.js` sets `standardCellLayout: false` for `customNumber`. You can add your own styling. This example adds a small padding around the cell and floats the number to the right. An icon is displayed if the number matches criteria specified in the data definition.


```html
<!--customNumber.html-->
<template>
  <div class="slds-p-around_x-small">
    <lightning-formatted-number
      value={value}
      class="slds-float_right"
    ></lightning-formatted-number>
    <lightning-icon
      icon-name={typeAttributes.status}
      alternative-text="Employer Status"
    ></lightning-icon>
  </div>
</template>
```

**tip:** These example custom data types are simple and can be expressed with only HTML. If your custom type is more complex, create a separate component with JavaScript, HTML template, and XML configuration file. Use the custom data HTML template as a container for the component. A separate component is used in [Edit Template Example for Custom Data Types](https://developer.salesforce.com/docs/platform/lwc/data/data-table-custom-types-editable-example.md).

## Example: Implement Your Datatable with the Custom Types

Let’s implement a datatable that uses the custom types. The first column displays the account name using the custom type we created in the previous section. The `fieldName` property matches the `Name` field on the account object.

![Record data displayed in a datatable with a custom type](https://developer.salesforce.com/media/datatable_custom.png)

Display 10 account records in the datatable using an Apex controller.

```apex
public with sharing class AccountController {
    @AuraEnabled(cacheable=true)
    public static List<Account> getAccountList() {
        return [SELECT Id, Name, Industry, NumberOfEmployees FROM Account WITH USER_MODE LIMIT 10];
    }
}
```

To implement the custom type datatable, create a wrapper component to contain your extended datatable component, define the datatable’s columns, and fetch data. Here we use `myDatatable` as the wrapper.

When defining the columns, you can pass in SLDS utility classes using the `cellAttributes` property.

```javascript
/* myDatatable.js */
import { LightningElement, wire, track } from "lwc";
import getAccountList from "@salesforce/apex/AccountController.getAccountList";

const COLS = [
  {
    label: "Account Name",
    type: "customName",
    typeAttributes: {
      accountName: { fieldName: "Name" },
    },
  },
  {
    label: "Industry",
    fieldName: "Industry",
    cellAttributes: {
      class: { fieldName: "industryColor" },
    },
  },
  {
    label: "Employees",
    type: "customNumber",
    fieldName: "NumberOfEmployees",
    typeAttributes: {
      status: { fieldName: "status" },
    },
    cellAttributes: {
      class: "slds-theme_alert-texture",
    },
  },
];

export default class MyDatatable extends LightningElement {
  columns = COLS;
  @track accounts = [];

  @wire(getAccountList)
  wiredAccounts({ error, data }) {
    if (error) {
      // Handle error
    } else if (data) {
      // Process record data
      this.accounts = data.map((record) => {
        let industryColor = record.Industry === "Energy" ? "slds-text-color_success" : "";
        let status = record.NumberOfEmployees > 10000 ? "utility:ribbon" : "";
        return { ...record, industryColor: industryColor, status: status };
      });
    }
  }
}
```

`myDatatable.js` shows several ways to apply styling on a custom cell. The `Industry` column uses the `slds-text-color_success` class only if the field value matches `Energy`. The `NumberOfEmployees` column uses the `slds-theme_alert-texture` class on all rows of the column. Additionally, the `customNumber` type that’s used for the `NumberOfEmployees` column includes layout and padding classes implemented directly in the `customNumber.html` markup.

Next, pass the data returned by the `getAccountList` Apex controller to the `data` attribute in your custom type datatable component.


```html
<!--myDatatable.html-->
<template>
  <c-my-custom-type-datatable
    key-field="Id"
    data={accounts}
    columns={columns}
    show-row-number-column
  >
  </c-my-custom-type-datatable>
</template>
```

**tip:** The `datatableCustomDataType` component in the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo creates a custom data type for `lightning-datatable`.

## Pass in Custom Data Types Using a Slot

You can determine which custom data types to load dynamically at run time based on context. For example, you can pass one set of data types when the datatable displays data from a specific object and then have a different set of data types for another object.

To dynamically load a custom data type, use a data provider component and pass in your templates via the `customdatatypes` slot. To create a data provider component, import your template files and use an `@api` annotated `getDataTypes()` method in your component class.

```javascript
// myCustomDataTypesProvider.js
import { LightningElement, api } from "lwc";

import customNameTemplate from "./customNameTemplate.html";
import customNumberTemplate from "./customNumberTemplate.html";

export default class MyCustomDataTypesProvider extends LightningElement {
  @api
  getDataTypes() {
    return {
      customName: {
        template: customNameTemplate,
        standardCellLayout: true,
        typeAttributes: ["accountName"],
      },
      customNumber: {
        template: customNumberTemplate,
        standardCellLayout: false,
        typeAttributes: ["status"],
      },
    };
  }
}
```

Return the template names and properties using `getDataTypes()` instead of the `static customTypes` property. You also don’t need to extend `LightningDatatable` to create a custom type.

Your `lightning-datatable` component passes in the custom data types using a `customdatatypes` slot.

```html
<!-- myWrapperDataTable.html -->
<template>
  <lightning-datatable>
    <c-my-custom-data-types-provider slot="customdatatypes"></c-my-custom-data-types-provider>
  </lightning-datatable>
</template>
```

When passing in custom data types using a slot, the `lightning-datatable` component listens to slot changes and updates the columns accordingly.

**tip:** Custom data types passed in a slot can also support keyboard navigation. See [Accessibility for Custom Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/data-table-a11y.md#accessibility-for-custom-data-types).

## Example: Implement a Datatable with a Dynamic Custom Data Type

Let’s implement a datatable with a button that loads a Contact Picture column using a custom data type.

**tip:** This example modifies the [`datatableCustomDataType` component](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/datatableCustomDataType) in the lwc-recipes GitHub repo.

![Datatable with a dynamic custom data type](https://developer.salesforce.com/media/datatable_slot_custom_data_type.gif)

When you click the **Add Custom Type** button, the Contact Picture column is only displayed using the `customdatatypes` slot. The button is disabled after you load the custom data type.

Create your custom data type and add the custom data type component in the same folder. For example, the `customProvider.html` file contains an empty `<template>` tag and the `customPicture.html` file contains the UI for a custom data type that displays an image.

```ascii
customProvider
   ├──customProvider.html
   ├──customProvider.js
   ├──customProvider.js-meta.xml
   └──customPicture.html
```

The `customProvider.js` file imports and defines the custom data type within the same folder. It extends `LightningElement` instead of `LightningDatatable`, and it returns the custom data type definition via the public `getDataTypes()` method.

```javascript
//customProvider.js
import { LightningElement, api } from "lwc";
import customPicture from "./customPicture.html";

export default class CustomProvider extends LightningElement {
  @api
  getDataTypes() {
    return {
      customPictureType: {
        template: customPicture,
        standardCellLayout: true,
        typeAttributes: ["pictureUrl"],
      },
      // Other custom types here
    };
  }
}
```

The `customPicture.html` file displays the picture using the `typeAttributes` column property `pictureUrl`.


```html
<template>
    <img
        src={typeAttributes.pictureUrl}
        class="slds-avatar slds-avatar_circle slds-avatar_large"
        alt="Profile photo"
    />
</template>
```

Next, create your `lightning-datatable` component wrapper.

```ascii
datatableCustomDataType
   ├──datatableCustomDataType.html
   ├──datatableCustomDataType.js
   └──datatableCustomDataType.js-meta.xml
```

Pass in the custom data type using the `customdatatypes` slot.


```html
<!-- datatableCustomDataType.html -->
<template>
    <lightning-card
        title="Datatable Custom Data Type"
        icon-name="custom:custom62"
    >
        <lightning-button label="Add Custom Type" onclick={addCustomTypes} disabled={buttonDisabled}></lightning-button>
        <lightning-datatable
            key-field="Id"
            data={contacts.data}
            show-row-number-column
            column-widths-mode="auto"
            columns={columns}>
            <template if:true={showCustomTypes}>
                <c-custom-provider slot="customdatatypes"></c-custom-provider>
            </template>
        </lightning-datatable>
    </lightning-card>
</template>
```

Define your column data and pass in the `customPictureType` custom data type.

```javascript
// datatableCustomDataType.js
import { LightningElement, wire } from "lwc";
import getContacts from "@salesforce/apex/ContactController.getContactList";

const COLS = [
  { label: "First Name", fieldName: "FirstName" },
  { label: "Last Name", fieldName: "LastName" },
  { label: "Title", fieldName: "Title" },
  { label: "Phone", fieldName: "Phone", type: "phone" },
  { label: "Email", fieldName: "Email", type: "email" },
  {
    label: "Contact Picture",
    type: "customPictureType",
    typeAttributes: {
      pictureUrl: { fieldName: "Picture__c" },
    },
    cellAttributes: { alignment: "center" },
  },
];
export default class DatatableCustomDataType extends LightningElement {
  columns = COLS;

  @wire(getContacts)
  contacts;

  showCustomTypes = false;
  buttonDisabled = false;

  addCustomTypes() {
    this.showCustomTypes = true;
    this.columns = [...COLS];
    this.buttonDisabled = true;
  }
  constructor() {
    super();
    this.columns = [...COLS].filter((col) => col.type != "customPictureType");
  }
}
```

On initialization, the custom data type column is empty because the `showCustomTypes` property is false. The `constructor()` method removes the `customPictureType` column from the `columns` object and the `addCustomTypes()` method sets all columns on the `columns` object.

## Usage Considerations

If the standard data types don't meet your requirements, use a custom data type to define how a cell displays your data. With custom data types, you can also [customize data type layout and styles](https://developer.salesforce.com/docs/platform/lwc/guide/data-table-custom-types-styling.md). Similar to a standard data type, you can [make a custom data type editable](https://developer.salesforce.com/docs/platform/lwc/guide/data-table-custom-types-editable.md). To support keyboard navigation in a custom data type, see [Accessibility for Custom Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/data-table-a11y.md#accessibility-for-custom-data-types).

When sorting with a standard data type, you can identify which column is being sorted via the `onsort` event handler using `event.detail.fieldName`. For an example, see the [lightning-datatable reference documentation](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-datatable).

However, when sorting a custom data type, you can't use `event.detail.fieldName` as it returns `undefined`. To sort a custom data type, pass in the field name to your sorting function. This example shows how to sort when your custom data type returns the `Picture__c` field name.

```javascript
handleSorting(event) {
    const { fieldName, sortDirection } = event.detail;
    this.sortBy == undefined ? this.sortBy = "Picture__c" : this.sortBy = fieldName;
    this.sortDirection = sortDirection;
    this.sortData(this.sortBy, this.sortDirection);
}
```

Using a `connectedCallback()` method in a custom class that extends `LightningDatatable` overrides the parent `connectedCallback()`
implementation on the `lightning-datatable` component. If you provide your own `connectedCallback()` method,
run `super.connectedCallback()` before your own code to ensure the datatable is initialized correctly.

```javascript
export default class MyCustomTypeDatatable extends LightningDatatable {
  connectedCallback() {
    // Call the parent's connectedCallback() first
    // to ensure the core datatable setup is initialized.
    super.connectedCallback();

    // Add your custom initialization logic here, if needed.
  }
}
```

Using a `lightning-datatable` within a custom data type cell isn't supported. The rendering of a `lightning-datatable` as a child of another `lightning-datatable` leads to undesired style inheritance or styles leaking from the parent data table to the child data table.

**See Also**

- [Pass Markup into Slots](https://developer.salesforce.com/docs/platform/lwc/create/create-components-slots.md)
- [Dispatch a Custom Event From a Custom Data Type](https://developer.salesforce.com/docs/platform/lwc/guide/data-table-custom-types-events.md)
- [Datatable Accessibility](https://developer.salesforce.com/docs/platform/lwc/guide/data-table-a11y.md)
