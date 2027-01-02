---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f6cc35ae41d88e1fb85a321eb9363bbfd0294109a0ffc8ad205c42ab48ab37b
title: Datatable Accessibility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-table-a11y.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-table-a11y.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1614becbdb2003930336165b97139e2bc5705027a9abc37271405f10d9275586
products:
  - Salesforce Platform
---
# Datatable Accessibility

`lightning-datatable` allows user interaction via two modes—navigation mode and action mode. Use navigation mode to navigate from one data cell to another. Use action mode to move from one data cell to another and focus on actionable elements in a cell.

**note:** This documentation uses the term _`lightning-datatable` component_ and _datatable_ interchangeably.

## Navigation Mode

To enter navigation mode, begin by pressing Tab to go into the datatable. The first data cell in the table body receives focus, skipping over the checkbox column and header. Use the arrow keys to move to other cells. If you move to another cell and then click away from the datatable, tab back into the datatable to place focus on the last cell you were on.

In navigation mode, when you tab to a cell with an actionable element such as an email link or a button, press the Enter key or spacebar to switch to action mode and focus the item. If the cell contains only one actionable item, such as a record link, pressing the enter key or spacebar activates the item.

In navigation mode, actionable elements render with `tabindex="-1"`.

For example, a telephone number that uses the standard `phone` type renders like this.

```html
<a href="tel:(415) 000-0000" tabindex="-1">(415) 000-0000</a>
```

## Action Mode

To enter action mode, press the Enter key or Spacebar. Navigate to each actionable element in the table using the Tab or arrow keys.

In action mode, pressing tab or shift+tab moves between actionable elements in the table as expected. Press the arrow keys to move between actionable elements in that direction. Focus moves to the next cell in the given direction, as long as the cell doesn't contain any actionable elements.

In action mode, actionable elements render with `tabindex="0"`.

For example, a telephone number that uses the standard `phone` type renders like this.

```html
<a href="tel:(415) 000-0000" tabindex="0">(415) 000-0000</a>
```

When an actionable element is in focus and you press Enter, the action is triggered. For example, if you tab to a telephone link and press Enter, the link's `tel` protocol causes the browser to prompt you to open the default application to dial the number.

## Keyboard Navigation

In both navigation mode and action mode, you can use the arrow keys to move around the table.

| Arrow Key | Description                                                                                                                                                                                                                       |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Up (↑)    | Moves focus to a cell above the current cell. If pressed on the header row, this key does not move focus.                                                                                                                         |
| Right (→) | Moves focus to the next cell. If pressed on the last cell of a row, this key does not move focus.                                                                                                                                 |
| Down (↓)  | Moves focus to a cell below the current cell. If pressed on a cell in the bottom row, this key does not move focus.                                                                                                               |
| Left (←)  | Moves focus to the previous cell. If pressed on the row numbering column, this key does not move focus. If the row numbering column isn't available and this key is pressed on the checkbox column, this key does not move focus. |

## Accessibility for Custom Data Types

In navigation mode, elements in a standard or custom data type don't participate in keyboard navigation. When you tab or press the arrow keys, focus moves to the cell but not to the elements within a standard or custom data type.

In this screen capture, the Name column uses a custom data type.

![Datatable that shows focus on cells in navigation mode](https://developer.salesforce.com/media/datatable_nav_mode.gif)

In action mode, interactive elements such as links and buttons can be focusable and become part of the tabbing order. For custom data types to participate in action mode, you must enable keyboard navigation on the elements in the component's custom data type template.

In this screen capture, the Name column uses a custom data type.

![Datatable that shows focus on cells and actionable elements](https://developer.salesforce.com/media/datatable_action_mode.gif)

To enable keyboard navigation in custom data types:

- Pass the attribute `tabindex="internalTabIndex"` to any component or element in the custom type. If you don't want an element to be focusable, set `tabindex=-1`.
- Set `data-navigation="enable"` on any elements within the custom type that you want to be keyboard navigable. Also set `data-navigation="enable"` on any element that has a child component that's focusable.

`lightning-datatable` passes the accessibility attribute values to the custom data type as it reacts to the user’s keyboard navigation and focus actions.


```html
<a href="#" data-navigation="enable" tabindex={internalTabIndex}>Link 1</a>
<a href="#" data-navigation="enable" tabindex={internalTabIndex}>Link 2</a>
<lightning-formatted-url
  data-navigation="enable"
  tabindex={internalTabIndex}
  value="my/path"
  target="_blank"
></lightning-formatted-url>
```

## Example: Enable Keyboard Navigation in a Custom Data Type

In your custom data type template, pass in the accessibility attributes on a component or element to make it focusable and part of the tabbing order.

Let's say you have a custom data type template `customName.html`.

```ascii
myCustomTypeDatatable
   ├──customName.html
   ├──myCustomTypeDatatable.js
   └──myCustomTypeDatatable.js-meta.xml
```

This example makes the button icon in the custom data type focusable.

![Datatable that uses a custom data type with a focusable element](https://developer.salesforce.com/media/datatable_keyboard_nav.png)

Add the `data-navigation="enable"` and `tabindex={internalTabIndex}` attributes to an element or multiple elements in your template, which makes the element focusable and part of the tabbing order.


```html
<!-- customName.html -->
<template>
  <lightning-badge
    label={typeAttributes.contactName}
    icon-name="standard:contact">
  </lightning-badge>
  <lightning-button-icon
    icon-name="utility:edit"
    alternative-text="Edit"
    class="slds-m-left_xx-small"
    title="Save"
    data-navigation="enable"
    tabindex={internalTabIndex}>
  </lightning-button-icon>
</template>
```

In your JavaScript file, define the custom data type template for `lightning-datatable`.

```javascript
// myCustomTypeDatatable.js
import LightningDatatable from "lightning/datatable";
import customNameTemplate from "./customName.html";

export default class MyCustomTypeDatatable extends LightningDatatable {
  static customTypes = {
    customName: {
      template: customNameTemplate,
      standardCellLayout: true,
      typeAttributes: ["contactName"],
    },
    // Other custom types here
  };
}
```

Since the JavaScript file imports the custom data type template `customName.html`, you don't need the `myCustomTypeDatatable.html` file. If you include it, use only an empty root `<template>` tag in the file.

Use your custom datatable in a component. For example:

```ascii
myDatatable
   ├──myDatatable.html
   ├──myDatatable.js
   └──myDatatable.js-meta.xml
```

Load the record data on your datatable.


```html
<!-- myDatatable.html -->
<template>
  <lightning-card title="Custom Data Type with Keyboard Navigation" icon-name="custom:custom62">
    <c-my-custom-type-datatable
      key-field="Id"
      data={contacts.data}
      columns={columns}
    >
    </c-my-custom-type-datatable>
  </lightning-card>
</template>
```

In your JavaScript file, define your column data and get your record data.

```javascript
// myDatatable.js
import { LightningElement, wire } from "lwc";
import getContacts from "@salesforce/apex/ContactController.getContactList";

const COLS = [
  { label: "First Name", fieldName: "FirstName" },
  { label: "Last Name", fieldName: "LastName" },
  {
    label: "Name",
    type: "customName",
    typeAttributes: {
      contactName: { fieldName: "Name" },
    },
  },
  { label: "Title", fieldName: "Title" },
  { label: "Phone", fieldName: "Phone", type: "phone" },
  { label: "Email", fieldName: "Email", type: "email" },
];

export default class MyDatatable extends LightningElement {
  columns = COLS;

  @wire(getContacts)
  contacts;
}
```

The Apex controller for this example looks like this.

```java
// ContactController.cls
public with sharing class ContactController {
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContactList() {
        return [
            SELECT
                Id, Name, FirstName, LastName, Title, Phone, Email
            FROM Contact
            LIMIT 10
        ];
    }
}
```

## Accessibility for Custom Data Types with Slot

To work with dynamic custom data types, use the `customdatatypes` slot on `lightning-datatable`. See [How to Define Custom Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/data-table-custom-types.md#how-to-define-custom-data-types).

If you use a slot for a custom data type, the custom data type can also participate in the datatable's keyboard navigation. As described in the previous sections, you must first use the `data-navigation` and `tabindex` accessibility attributes on elements in the custom data type template.


```html
<!-- exampleCustomDataType.html -->
<template>
  <img
  src={pictureUrl}
  alt="Profile photo"
  data-navigation="enable"
  tabindex={internalTabIndex}
  />
</template>
```

## Example: Enable Keyboard Navigation in a Custom Data Type with Slot

In some cases, you may want to use a custom data type with a child component. For example, the child component can include JavaScript code to handle a click event.

Let's say you have a custom data type template `customPicture.html` that's defined in `myCustomTypeDatatable.js`.

```ascii
myCustomTypeDatatable
   ├──customPicture.html
   ├──myCustomTypeDatatable.js
   └──myCustomTypeDatatable.js-meta.xml
```

This example makes an image element focusable in the child custom data type. It builds on the [custom data type with slot example](https://developer.salesforce.com/docs/platform/lwc/guide/data-table-custom-types.md#example-implement-a-datatable-with-a-dynamic-custom-data-type) to add keyboard navigation support. The accessibility attributes pass from a child component to the custom data type template.

![Datatable that uses a custom data type with a focusable element](https://developer.salesforce.com/media/datatable_keyboard_nav_slot.png)

The `customPicture.html` template contains a child component `customPic`, which handles the click event. Note that the parent `customPicture` component uses `internal-tab-index={internalTabIndex}` instead of `tabindex={internalTabIndex}`.


```html
<!-- customPicture.html -->
<template>
  <c-custom-pic
    picture-url={typeAttributes.pictureUrl}
    record-id={typeAttributes.recordId}
    internal-tab-index={internalTabIndex}
    data-navigation="enable"
  >
  </c-custom-pic>
</template>
```

In the JavaScript file, use the `getDataTypes()` function to return your custom data type template. Use the `pictureUrl` attribute to provide the source path of the contact image. Use `recordId` attribute to navigate to the corresponding contact record page when you click a contact image on the datatable.

```javascript
// myCustomTypeDatatable.js
import { LightningElement, api } from "lwc";
import customPicture from "./customPicture.html";

export default class CustomDataTypes extends LightningElement {
  @api getDataTypes() {
    return {
      customPictureType: {
        template: customPicture,
        standardCellLayout: true,
        typeAttributes: ["pictureUrl", "recordId"],
      },
      // Other custom types here
    };
  }
}
```

The `internalTabIndex` property is exposed as a public property on the `customPic` child component.

```ascii
customPic
   ├──customPic.html
   ├──customPic.js
   └──customPic.js-meta.xml
```

The child component also uses the `data-navigation` and `tabindex` accessibility attributes. It contains an image for the contact record. Using the accessibility attributes on the image ensures that it's focusable and part of the tabbing order.


```html
<!-- customPic.html -->
<template>
  <img
    src={pictureUrl}
    class="slds-avatar slds-avatar_circle slds-avatar_large"
    alt="Navigate to record page"
    onclick={handleClick}
    data-navigation="enable"
    tabindex={internalTabIndex}
  />
</template>
```

When clicked, the image redirects you to the contact record page using the [`lightning/navigation` module](https://developer.salesforce.com/docs/platform/lwc/use/use-navigate-basic.md).

```javascript
// customPic.js
import { LightningElement, api } from "lwc";
import { NavigationMixin } from "lightning/navigation";

export default class CustomPic extends NavigationMixin(LightningElement) {
  @api pictureUrl;
  @api recordId;
  @api internalTabIndex;

  handleClick() {
    // View a custom object record.
    this[NavigationMixin.Navigate]({
      type: "standard__recordPage",
      attributes: {
        recordId: this.recordId,
        actionName: "view",
      },
    });
  }
}
```

Use your custom datatable in a component. For example:

```ascii
myDatatableSlot
   ├──myDatatableSlot.html
   ├──myDatatableSlot.js
   └──myDatatableSlot.js-meta.xml
```

Load the record data on your datatable. This example includes a button that when clicked displays the custom data type via the `customdatatypes` slot.


```html
<!-- myDatatableSlot.html -->
<template>
    <lightning-card
        title="Datatable Custom Data Type (with slot)"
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
                <c-my-custom-type-datatable slot="customdatatypes"></c-my-custom-type-datatable>
            </template>
        </lightning-datatable>
    </lightning-card>
</template>

```

In your JavaScript file, define your column data and get your record data.

```javascript
// myDatatableSlot.js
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
      recordId: { fieldName: "Id" },
    },
  },
];
export default class MyDatatableSlot extends LightningElement {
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

The Apex controller for this example looks like this.

```java
// ContactController.cls
public with sharing class ContactController {
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContactList() {
        return [
            SELECT
                Id, Name, FirstName, LastName, Title, Phone, Email, Picture__c
            FROM Contact
            WHERE Picture__c != NULL
            LIMIT 10
        ];
    }
}
```

**See Also**

- [Create a Custom Data Type](https://developer.salesforce.com/docs/platform/lwc/guide/data-table-custom-types.md)
