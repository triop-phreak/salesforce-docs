---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70c66c58eee20d098caae629fbe005c5e7e9ee14a8ef76d825af7c3187813aa5
title: Customize Data Type Layout and Styles
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-table-custom-types-styling.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-table-custom-types-styling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5df83f12d9e289c18b67dfb57445e1440343cb1046949b607483ca459583b03d
products:
  - Salesforce Platform
---
# Customize Data Type Layout and Styles

You can customize the look of `lightning-datatable` cells that use custom data types.

**note:** This documentation uses the term _`lightning-datatable` component_ and _datatable_ interchangeably.

## Use a Layout for a Custom Data Type

A custom cell can use a standard or bare layout.

Standard layout:

- Spreads content evenly across the cell, with the first item flush to the left border and the last item flush to the right border
- Aligns text to the left and vertically to the center
- Adds a small padding to the left and right of the content
- Supports accessibility and keyboard navigation for editable types

The bare layout, which is the default layout for custom cells:

- Aligns text to the left and vertically to the center
- Removes padding from the left and right of the content
- Doesn’t support accessibility and keyboard navigation for editable types

The standard data types supported in `lightning-datatable` all use the standard layout.

To use the standard layout, specify `standardCellLayout: true` when you define your custom types.

```javascript
static customTypes = { customName: { template: customNameTemplate, standardCellLayout: true,
typeAttributes: ['accountName'], }, // Other types here }
```

See [Create a Custom Data Type](https://developer.salesforce.com/docs/platform/lwc/data/data-table-custom-types.md).

When you create a custom data type and use the default bare layout, you can apply your own styles, align content in a column, configure text wrapping and clipping.

To support accessibility and keyboard navigation for a custom data type, use a slot for the custom data type. See [Accessibility for Custom Data Types](https://developer.salesforce.com/docs/platform/lwc/data/data-table-custom-types.md#accessibility-for-custom-data-types).

## Apply Styles on a Column

To apply styling to all rows in a column, pass the CSS classes to `cellAttributes` in the column configuration.

```javascript
const COLS = [
  {
    label: "Employees",
    type: "number",
    fieldName: "NumberOfEmployees",
    cellAttributes: {
      class: "slds-theme_shade slds-theme_alert-texture",
    },
  },
];
```

To apply styling to particular rows, use the `fieldName` attribute to wire up the CSS classes to your data definition. This example uses the `fieldName` property `industryClass` to apply blue text to rows that are in the Energy industry.

```javascript
/* myDatatable.js */
import { LightningElement, wire, track } from 'lwc';
import getAccountList from '@salesforce/apex/AccountController.getAccountList';

const COLS = [{
    label: 'Industry', fieldName: 'Industry',
    cellAttributes: {
        class: { fieldName: 'industryClass' },
    }
}, // Other columns here
];

export default class MyDatatable extends LightningElement {
    columns = COLS;
    @track accounts = [];

    @wire(getAccountList)
    wiredAccounts({error, data}) {
        if (error) {
            // Handle error
        } else if (data) {
            // Process record data
            this.accounts = data.map((record) => {
                let industryClass = record.Industry === 'Energy' ? 'slds-text-color_success' : '';
                return {...record, industryClass: industryClass}
            });

        }
    }
```

Custom classes are currently not supported. To apply custom styling, use the SLDS utility classes. For example, apply text color using the [SLDS text utility classes](https://www.lightningdesignsystem.com/utilities/text/).

## Align Content in a Custom Cell

You can align content in a column that uses the standard layout on a custom data type. In your `cellAttributes` definition, pass in the `alignment` property.

```javascript
const COLS = [
  {
    label: "Account Name",
    type: "customName",
    fieldName: "Name",
    cellAttributes: {
      alignment: "right",
    },
  },
];
```

Supported `alignment` values are `left`, `center`, and `right`.

By default, standard number types align to the right. Standard number types include the `currency`, `number`, and `percent` data types.

## Text Wrapping and Clipping

When you create a custom data type, implement the text wrapping and clipping with the SLDS utility classes `slds-hyphenate` and `slds-truncate`. These classes enable the custom data cell to display correctly when users change the wrap text selection in the datatable column header. Text wrapping expands the rows vertically to reveal more content. Text clipping truncates the content to a single line within the column.

Let’s say you have a custom data type template that displays account names. The column displays with the text clipped by default, which truncates content with a trailing ellipsis.


```html
<template>
  <template lwc:if={wrapText}>
    <div class="slds-hyphenate">{typeAttributes.accountName}</div>
  </template>
  <template lwc:else>
    <div class="slds-truncate">{typeAttributes.accountName}</div>
  </template>
</template>
```

You can also create a getter that returns the SLDS utility classes based on the `wrapText` value.

To display wrapped text, select **Wrap text** from the dropdown menu on the column header.

Alternatively, to display wrapped text on a column when the datatable loads, pass in `wrapText: true` to the column definition.

```javascript
const COLS = [
  {
    label: "Account Name",
    type: "customText",
    wrapText: true,
    typeAttributes: {
      accountName: { fieldName: "Name" },
    },
  },
];
```

You can control how many lines are displayed when column content is wrapped. Set `wrap-text-max-lines` in your extended datatable component to display a number of lines before hiding the rest. The datatable applies [line clamping](https://www.lightningdesignsystem.com/utilities/line-clamp) to allow for multi-line text truncation.


```html
<template>
  <c-my-custom-type-datatable
    key-field="id"
    data={accounts}
    columns={columns}
    wrap-text-max-lines="2"
  >
  </c-my-custom-type-datatable>
</template>
```

**note:** `wrap-text-max-lines` isn't supported for [Internet Explorer 11](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-supported-browsers.md). The entire text in a column appears if `wrapText` is true.

**See Also**

- [_Lightning Design System_: Hyphenation](https://www.lightningdesignsystem.com/utilities/hyphenation/)
- [_Lightning Design System_: Truncation](https://www.lightningdesignsystem.com/utilities/truncation/)
