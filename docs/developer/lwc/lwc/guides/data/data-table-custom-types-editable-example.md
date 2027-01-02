---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 174ea63bd0105dc642d481059199f0633bc101fae676ea682defa41c619ed7e5
title: Edit Template Example for Custom Data Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-table-custom-types-editable-example.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-table-custom-types-editable-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d32c57464cb8258584af7de3507d388fac63c9c154070f3a022bc014d3daa872
products:
  - Salesforce Platform
---
# Edit Template Example for Custom Data Types

This example shows a custom data type with templates containing components rather than simple markup.

**note:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has several components that demonstrate inline editing with Apex and the `lightning/uiRecordApi` module. Look for components whose names start with `datatableInline`.

This example creates a datatable with a custom datatype for the Amount.

Here’s the datatable on initial load.

![Datatable with custom type that's editable](https://developer.salesforce.com/media/datable_custom_datatype_editable_initial.png)

The `myDatatableWrapper` component contains the extended datatable component that defines the custom type.


```html
/* myDatatableWrapper.html */

<template>
  <c-my-custom-type-datatable columns={COLS} key-field="id" data={data}>
  </c-my-custom-type-datatable>
</template>
```

```javascript
// myDatatableWrapper.js

import { LightningElement } from 'lwc';
export default class MyDatatableWrapper extends LightningElement {
    COLS = [
        { label: 'Account', type: 'text', fieldName: 'account', editable: false, displayReadOnlyIcon: true},
        { label: 'Stage', type: 'text', fieldName: 'stage', editable: false, displayReadOnlyIcon: true},
        { label: 'Amount', type: 'customNumber', fieldName: 'amount', editable: true,
            typeAttributes: {
                status: {fieldName: 'status'},
                step: {fieldName: 'step'}
            }
        },
        { label: 'Due Date', type: 'date', fieldName: 'date', editable: false, displayReadOnlyIcon: true}
    ];

    data = [
        {account: 'Acme Corp.', amount: '200.00', status: 'action:user',
            step: '0.01', stage:'Value Proposition', date: '2022-02-10T00:00:00Z'},
        {account: 'Norwood Inc.', amount: '500000.00', status: 'action:user',
            step: '0.01', stage:'Closed Won', date: '2022-01-20T00:00:00Z'},
        {account: 'Edge Communications', amount: '800000.00', status: 'action:user',
            step: '0.01', stage:'Closed Won', date: '2022-02-18T00:00:00Z'},
        {account: 'Pyramid Construction Inc.', amount: '50000.00', status: 'action:user',
            step: '0.01', stage:'Closed ', date: '2022-03-10T00:00:00Z'},
        {account: 'GenePoint', amount: '30000', status: 'action:user',
            step: '0.01', stage:'Negotiation/Review	', date: '2022-05-28T00:00:00Z'},
        {account: 'Dickenson plc', amount: '1550000.00', status: 'action:user',
            step: '0.01', stage:'Closed Won', date: '2022-03-16T00:00:00Z'}
    ]
```

Here's the folder for the extended datatable with an editable custom type.

```asciidoc
myCustomTypeDatatable
   ├──customNumber.html
   ├──customNumberEdit.html
   ├──myCustomTypeDatatable.js
   └──myCustomTypeDatatable.js-meta.xml

```

Define the custom type and import the display and edit templates in the extended datatable.

```javascript
// myCustomTypeDatatable.js
import LightningDatatable from "lightning/datatable";
import customNumberTemplate from "./customNumber.html";
import customNumberEditTemplate from "./customNumberEdit.html";

export default class MyCustomTypeDatatable extends LightningDatatable {
  static customTypes = {
    customNumber: {
      template: customNumberTemplate, // display mode
      editTemplate: customNumberEditTemplate, // edit mode
      standardCellLayout: true,
      typeAttributes: ["status", "step"],
    },
  };
}
```

**note:** - You import HTML templates into the extended datatable’s JavaScript file as shown above.
- Child components used inside a custom cell (for example, `c-my-fancy-number` in `customNumber.html`) are referenced directly in the template. Don’t import them in the datatable’s JavaScript file.

The display template uses a child component to render the value.


```html
/*customNumber.html*/
<template>
  <c-my-fancy-number value={value}> </c-my-fancy-number>
</template>
```

The child component defines the data type’s display and includes logic to determine the styling that’s applied to the data.

The `myFancyNumber` component evaluates the data to apply classes, icons, and icon styling.


```html
/* myFancyNumber.html */

<template>
  <div class={computedClass}>
    <lightning-formatted-number format-style="currency" value={value}>
    </lightning-formatted-number>
    <lightning-icon
      class="slds-p-horizontal_xx-small"
      icon-name={computedIcon}
      size="xx-small"
      variant={iconVariant}
    >
    </lightning-icon>
    ({range})
  </div>
</template>
```

```javascript
// myFancyNumber.js

import { LightningElement, api, track, wire } from "lwc";

export default class MyFancyNumber extends LightningElement {
  @api value;
  get range() {
    return this.value > 50000 ? "High" : "Low";
  }
  get computedClass() {
    return this.value > 50000 ? "slds-text-color_success" : "slds-text-color_error";
  }

  get computedIcon() {
    return this.value > 50000 ? "utility:arrowup" : "utility:arrowdown";
  }

  get iconVariant() {
    return this.value > 50000 ? "success" : "error";
  }
}
```

The `customNumberEdit.html` template uses the `lightning-input` component with `type="number"`.


```html
/* customNumberEdit.html */
<template>
  <lightning-input
    type="number"
    value={editedValue}
    label={columnLabel}
    required={required}
    step={typeAttributes.step}
    data-inputable="true"
  >
  </lightning-input>
</template>
```

Here’s the datatable after a custom number type field has been edited before the table is saved. The edited field is highlighted in yellow.

![Datatable with an edited custom type field](https://developer.salesforce.com/media/datable_custom_datatype_edited.png)

### How a Custom Component Affects Editing

- **Inline edit flow**: Unchanged. Set `editable: true` on the column. Edited values appear in `editedValue`, and the table emits `onsave` with `draft-values`.
- **Keyboard and a11y**: Unchanged when `standardCellLayout: true` and the input in the edit template has `data-inputable="true"`.
- **Other behaviors**: Sorting, selection, pagination, and save handling work the same as with standard types.

For information about saving changed data, see [Display Data in a Table with Inline Editing](https://developer.salesforce.com/docs/platform/lwc/data/data-table-inline-edit.md).
