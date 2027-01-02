---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d01e3daad8b00bc89f6fc37ed648656c0b42c8e914b994d8a02bb76c4008cccf
title: Create a Custom Data Type for lightning-tree-grid
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/tree-grid-custom-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/tree-grid-custom-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c67d6be44acbc0f30d533c4b8dcc9c078e5fc5e746c7f521a3b79db61954d176
products:
  - Salesforce Platform
---
# Create a Custom Data Type for `lightning-tree-grid`

The `lightning-tree-grid` component uses `lightning-datatable` to format data based on the type you specify for the column.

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

For more information on standard data types and their type attributes, see the [`lightning-tree-grid` reference documentation](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-tree-grid).

**note:** This documentation uses the term _`lightning-tree-grid` component_ and _tree grid_ interchangeably.

## How to Define Custom Data Types

The `lightning-tree-grid` component supports these approaches for defining custom types.

- Extend the `LightningTreeGrid` class. If your use case is simple, create a new tree grid component that defines the custom type. A simple use case means the custom type can use a standard cell layout supplied by the tree grid, and you don't require use of dynamic custom types.
- Use a slot. If you want to use dynamic custom types, pass the custom type into the `lightning-tree-grid` component in a slot. See [Pass in Custom Data Types Using a Slot](https://developer.salesforce.com/docs/platform/lwc/data/data-table-custom-types.md#pass-in-custom-data-types-using-a-slot).

## Define Your Custom Type by Extending `LightningTreeGrid`

Create your own data type to implement a custom cell, such as a custom text or number display. You can also apply a custom class for each row on your custom data type.

To define and use a custom data type, extend the `LightningTreeGrid` class of the `lightning-tree-grid` component in a new component.

**note:** You can extend from `LightningTreeGrid` only to create a tree grid with custom data types. Unless stated otherwise, extending any class besides `LightningElement` to create a Lightning web component isn’t supported.

Create a Lightning web component and define your type in an HTML template in the component folder. The template can contain the complete UI for a simple data type that doesn’t require JavaScript. The template can also embed a component that you define in another folder. For example, use a separate component when you want to include logic that determines what to display.

The UI that you include in the template can be whatever suits your use case and usability requirements.

Let’s look at the folder structure for the component `customDatatypeTreegrid`, which defines two custom types.

```ascii
customDatatypeTreegrid
   ├──customName.html
   ├──customNumber.html
   ├──customDatatypeTreegrid.js
   └──customDatatypeTreegrid.js-meta.xml
```

In your JavaScript file `customDatatypeTreegrid.js`, extend the `LightningTreegrid` class and specify your type's name and template file. This example creates a custom name type and custom number type using the `customName.html` and `customNumber.html` templates.

**note:** The names of the type and template don't have to match. The example uses `customName` for both the type name and the template file name. We recommend that you import the templates with different names to make it clear where you specify the type name and template name.

```javascript
// customDatatypeTreegrid.js
import LightningTreeGrid from "lightning/treeGrid";
import customNameTemplate from "./customName.html";
import customNumberTemplate from "./customNumber.html";

export default class CustomDatatypeTreegrid extends LightningTreeGrid {
  static customTypes = {
    customName: {
      template: customNameTemplate,
      typeAttributes: ["industryName"],
      standardCellLayout: true,
    },
    customNumber: {
      template: customNumberTemplate,
      typeAttributes: ["min"],
    },
  };
}
```

Pass in the following properties to the `customTypes` object.

| Custom Type Property | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `template`           | string  | The name of your type's imported HTML template.                                                                                                                                                                                                                                                                                                                                                             |
| `typeAttributes`     | array   | The comma-separated list of attributes to pass to the custom data template. Access your data using the `typeAttributes.attributeName` syntax.                                                                                                                                                                                                                                                               |
| `standardCellLayout` | boolean | Specifies whether the standard layout is used. The default is false. The standard layout is used by all standard data types. The default layout for custom data types is the bare layout. You can use the `standardCellLayout` to style cells for your custom data type to make them look similar to the standard data types. The `standardCellLayout` also supports accessibility and keyboard navigation. |

**note:** The first data column supports custom data types with `standardCellLayout` set to `true` only.

## Create a Custom Data Template

In your custom data template `customName.html`, add the markup for your data type. This example creates a custom type that renders a text label using a `lightning-badge` component.


```html
<!-- customName.html -->
<template>
    <template lwc:if={typeAttributes.industryName}>
        <lightning-badge label={typeAttributes.industryName} icon-name="standard:account">
        </lightning-badge>
    </template>
</template>
```

Using the `lwc:if` conditional directive makes sure that the badge is displayed only when the record includes an industry name.

## Create a Nested Custom Data Template

The `customName` example is a simple data type that's expressed with only HTML. Let's take a look at the more complex `customNumber` example, which composes a child component from a separate component bundle.


```html
<!-- customNumber.html -->
<template>
    <c-custom-datatype-number value={value}></c-custom-datatype-number>
</template>
```

The child component contains a [`lightning-formatted-number`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-number) base component that displays in red or green text color depending on its value. An icon is displayed next to the number based on its value.


```html
<!-- customDataTypeNumber.html -->
<template>
    <div class={computedClass}>
        <lightning-formatted-number format-style="currency" value={value}>
        </lightning-formatted-number>
        <template lwc:if={value}>
            <lightning-icon class="slds-p-horizontal_xx-small" icon-name={computedIcon} size="xx-small"
                variant={iconVariant}>
        </lightning-icon>
    </template>
    </div>
</template>
```

The JavaScript file contains the customization for the text colors, icon names, and icon variants.

```javascript
// customDataTypeNumber.js
import { LightningElement, api } from "lwc";

export default class CustomDatatypeNumber extends LightningElement {
  @api value;

  get computedClass() {
    return this.value > 100000000 ? "slds-text-color_success" : "slds-text-color_error";
  }

  get computedIcon() {
    return this.value > 100000000 ? "utility:arrowup" : "utility:arrowdown";
  }

  get iconVariant() {
    return this.value > 100000000 ? "success" : "error";
  }
}
```

## Example: Implement Your Treegrid with the Custom Types

Let's implement a `lightning-tree-grid` component that uses the custom data types. The first column displays the account name using the standard `text` type. The second column uses the `customName` data type and the third column uses the `customNumber` data type. The nested contact names and email use standard data types. The last column is a `button-icon` standard type that displays a record edit modal when clicked.

![Record data displayed in a treegrid with custom types](https://developer.salesforce.com/media/tree-grid-custom-data-types.png)

Display 10 account records with associated contacts in your component using an Apex controller.

```apex
// AccountController.cls
public with sharing class AccountController {
  @AuraEnabled(Cacheable=true)
    public static list<Account> getAccountsWithContacts(){
        return [SELECT Id, Name, Industry, AnnualRevenue, (SELECT Id, FirstName, LastName, Email FROM Contacts) FROM Account WITH USER_MODE LIMIT 10];
    }
}
```

To implement the treegrid with the custom data types, create a wrapper component to contain your extended treegrid component. Define the columns and fetch data. Here we use `accountsTreegrid` as the wrapper component. It extends `NavigationMixin(LightningElement)` so we can use the `lightning/navigation` module to navigate to a record edit modal.

```javascript
// accountsTreegrid.js
import { LightningElement, track, wire } from "lwc";
import { NavigationMixin } from "lightning/navigation";
import getAccountsWithContacts from "@salesforce/apex/AccountController.getAccountsWithContacts";

export default class AccountsTreegrid extends NavigationMixin(LightningElement) {
  accounts;
  error;

  @wire(getAccountsWithContacts)
  wiredAccounts({ error, data }) {
    if (data) {
      this.accounts = data.map((account) => ({
        ...account,
        _children: account.Contacts,
      }));
    } else if (error) {
      this.error = error;
      this.accounts = undefined;
    }
  }
  constructor() {
    super();
    this.columns = [
      {
        type: "text",
        fieldName: "Name",
        label: "Account Name",
      },
      {
        type: "customName",
        label: "Industry",
        typeAttributes: {
          industryName: { fieldName: "Industry" },
        },
      },
      {
        type: "customNumber",
        fieldName: "AnnualRevenue",
        label: "Annual Revenue",
      },
      {
        type: "text",
        fieldName: "FirstName",
        label: "First Name",
      },
      {
        type: "text",
        fieldName: "LastName",
        label: "Last Name",
      },
      {
        type: "email",
        fieldName: "Email",
        label: "Contact Email",
      },

      {
        type: "button-icon",
        typeAttributes: { iconName: "utility:edit", name: "edit", size: "x-small" },
      },
    ];
  }

  handleRowAction(event) {
    if (event.detail.action.name === "edit") {
      this[NavigationMixin.Navigate]({
        type: "standard__recordPage",
        attributes: {
          recordId: event.detail.row.Id,
          objectApiName: "Account",
          actionName: "edit",
        },
      });
    }
  }
}
```

The wrapper component uses `data.map` to create a new array based on the original data retrieved from the Apex controller. For each account in `data`, it creates a new object using the spread operator `...` to copy all existing properties. It then adds the `_children` property with the value of `account.Contacts`. The resulting array is directly assigned to `this.accounts`.

Finally, assign `accounts` on the `data` attribute of the `lightning-tree-grid` component.


```html
<!-- accountsTreegrid.html -->
<template>
  <lightning-card title="Treegrid with Custom Data Types" icon-name="utility:table">
    <c-custom-datatype-treegrid
      key-field="Id"
      data="{accounts}"
      columns="{columns}"
      onrowaction="{handleRowAction}"
    >
    </c-custom-datatype-treegrid>
  </lightning-card>
</template>
```

The `handleRowAction` event handler displays a record edit modal using the `lightning/navigation` module.

## Example: Implement a Treegrid with a Dynamic Custom Data Type

Let's implement a `lightning-tree-grid` component that loads a Ratings column using a custom data type. The example adds several buttons that you can click to expand or collapse nested rows. It also adds a Ratings button that you can click to display the Ratings column.

![Treegrid with a dynamic custom data type](https://developer.salesforce.com/media/treegrid-dynamic.gif)

Create your custom data type and add the custom data type component in the same folder. For example, the `customProvider.html` file contains an empty `<template>` tag and the `customRating.html` file contains the UI for the account rating.

```ascii
customProvider
   ├──customProvider.html
   ├──customProvider.js
   ├──customProvider.js-meta.xml
   └──customRating.html
```

The `customProvider.js` file imports and defines the custom data type within the same folder. It extends `LightningElement` instead of `LightningTreeGrid`, and it returns the custom data type definition via the public `getDataTypes()` method.

```javascript
// customProvider.js
import { LightningElement, api } from "lwc";
import customRatingTemplate from "./customRating.html";

export default class CustomProvider extends LightningElement {
  @api
  getDataTypes() {
    return {
      customRating: {
        template: customRatingTemplate,
        standardCellLayout: true,
        typeAttributes: ["optionValue"],
      },
      // Other custom types here
    };
  }
}
```

The `customRating` component composes a child component that renders the corresponding icon for the account rating. It uses the `lwc:if` conditional directive to render the child component only if the account has a rating value passed into the `optionValue` property.


```html
<!-- customRating.html -->
<template>
    <template lwc:if={typeAttributes.optionValue}>
        <c-custom-datatype-rating option-value={typeAttributes.optionValue}></c-custom-datatype-rating>  
    </template>
</template>
```

The `option-value` attribute passes the data to the `customDatatypeRating` child component.

```ascii
customDatatypeRating
   ├──customDatatypeRating.html
   ├──customDatatypeRating.js
   └──customDatatypeRating.js-meta.xml
```

This component receives data from the parent component through the `optionValue` property.


```html
<!-- customDatatypeRating.html -->
<template>
    <template lwc:if={optionValue}>
        <lightning-dynamic-icon 
          type="trend" 
          option={option}>
    </lightning-dynamic-icon>  
  </template>
</template>
```

In the JavaScript file, the `option` getter function calculates the value of the `option` property. If the account rating that's returned by `optionValue` is `Hot`, the `lightning-dynamic-icon` base component sets the `option` property to `up`, which displays the up trending icon. If the account rating that's returned by `optionValue` is `Warm`, the component displays the neutral trending icon. Otherwise, the component displays the down trending icon for `Cold` and unknown ratings.

```javascript
import { LightningElement, api } from "lwc";

export default class CustomDatatypeRating extends LightningElement {
  @api optionValue;

  get option() {
    return this.optionValue === "Hot" ? "up" : this.optionValue === "Warm" ? "neutral" : "down";
  }
}
```

Finally, create your `lightning-tree-grid` component wrapper.

```ascii
accountsTreegridDynamic
   ├──accountsTreegridDynamic.html
   ├──accountsTreegridDynamic.js
   └──accountsTreegridDynamic.js-meta.xml
```

Pass in the custom data type using the `customdatatypes` slot.


```html
<!-- accountsTreegridDynamic.html -->
<template>
  <lightning-card title="Treegrid Dynamic Custom Data Types" icon-name="utility:table">
    <lightning-button-group slot="actions">
      <lightning-button-icon icon-name="utility:expand_all" alternative-text="Expand all" onclick={handleExpandAll}></lightning-button-icon>
      <lightning-button-icon icon-name="utility:collapse_all" alternative-text="Collapse all" onclick={handleCollapseAll}></lightning-button-icon>
      <lightning-button-icon icon-name="utility:trending" alternative-text="Show ratings" onclick={handleCustomRating} disabled={buttonDisabled}></lightning-button-icon>
  </lightning-button-group>
    <lightning-tree-grid
      lwc:ref="treegrid"
      columns={columns}
      data={accounts}
      key-field="Id"
      onrowaction={handleRowAction}
    >
      <c-custom-provider slot="customdatatypes"></c-custom-provider>
    </lightning-tree-grid>
  </lightning-card>
</template>
```

Define your column data and pass in the `customRating` custom data type to the Rating column.

```javascript
import { LightningElement, track, wire } from "lwc";
import getAccountsWithContacts from "@salesforce/apex/AccountController.getAccountsWithContacts";

const COLS = [
  {
    type: "text",
    fieldName: "Name",
    label: "Account Name",
  },
  {
    type: "text",
    fieldName: "FirstName",
    label: "First Name",
  },
  {
    type: "text",
    fieldName: "LastName",
    label: "Last Name",
  },
  {
    type: "email",
    fieldName: "Email",
    label: "Contact Email",
  },
  {
    type: "customRating",
    label: "Rating",
    typeAttributes: {
      optionValue: { fieldName: "Rating" },
    },
  },
];

export default class AccountsTreegridDynamic extends LightningElement {
  accounts;
  error;

  showCustomTypes = false;
  buttonDisabled = false;

  @wire(getAccountsWithContacts)
  wiredAccounts({ error, data }) {
    if (data) {
      this.accounts = data.map((account) => ({
        ...account,
        _children: account.Contacts,
      }));
    } else if (error) {
      this.error = error;
      this.accounts = undefined;
    }
  }
  constructor() {
    super();
    this.columns = [...COLS].filter((col) => col.type != "customRating");
  }

  handleExpandAll() {
    this.refs.treegrid.expandAll();
  }

  handleCollapseAll() {
    this.refs.treegrid.collapseAll();
  }

  handleCustomRating() {
    this.showCustomTypes = true;
    this.columns = [...COLS];
    this.buttonDisabled = true;
  }
}
```

On initialization, the custom data type column is empty because the `showCustomTypes` property is false. The `constructor()` method removes the `customRating` column from the `columns` object and the `handleCustomRating()` method sets all columns on the `columns` object.

Additionally, the `handleExpandAll()` method calls the `expandAll()` public method on the `lightning-tree-grid` component to expand all nested rows. And the `handleCollapseAll()` method calls the `collapseAll()` public method on the `lightning-tree-grid` component. In both cases, the [`lwc:ref` directive](https://developer.salesforce.com/docs/platform/lwc/reference/reference-directives.md#lwccolonrefuniqueid) locates the `lightning-tree-grid` component in the DOM using a unique ID you specify.
