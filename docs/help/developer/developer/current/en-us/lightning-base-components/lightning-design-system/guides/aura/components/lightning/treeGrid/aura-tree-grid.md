---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b084230a4615111b09c54e0a645df701b74b09be9f74aa30c8fbbf19532dd8c3
title: Tree Grid
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/treeGrid/aura-tree-grid.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-tree-grid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ec313f1c2bed6c8e348dd7648ce9b58aa0051f8afb4c13d9a8e5b76767dce8f
products:
  - Salesforce Platform
---

# Tree Grid

**`lightning:treeGrid`**

Displays a hierarchical view of data in a table. This component requires API version 42.0 and later.

For Aura components only. For LWC development, use [`lightning-tree-grid`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-tree-grid.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Lightning Out (Beta), Standalone Lightning App


**Example**





**Develop**


A `lightning:treeGrid` component displays hierarchical data in a table. Its appearance resembles `lightning:datatable`, with the exception that each row can be expanded to reveal a nested group of items. Rows that contain nested data display a chevron icon to denote that they can be expanded or collapsed. This visual representation is useful for displaying structured data such as account hierarchy or forecasting data. Each column can be displayed based on the data type. For example, a phone number is displayed as a hyperlink with the `tel:` URL scheme by specifying the `phone` type. The default type is `text`.

This component implements styling from [trees](https://v1.lightningdesignsystem.com/components/trees/) in the Lightning Design System.

These `lightning:datatable` features aren't available on `lightning:treeGrid`.

- Infinite scrolling
- Inline editing
- Passing in a fixed width value to a column
- Specifying the maximum number of rows that can be selected
- Handling of `resize` when a column is resized

Supported features include:

- Displaying and formatting of columns with appropriate data types
- Header-level actions
- Row-level actions
- Resizing of columns
- Selecting of rows
- Sorting of columns by ascending and descending order
- Text wrapping and clipping
- Row numbering column
- Cell content alignment
- Appending an SLDS icon to column data
- Displaying a custom icon to expand and collapse a tree item
- Hiding the tree grid header
- Hiding the tree grid borders

This component provides styling for up to 20 nested levels. For tree grids that require more than 20 nested levels, build your own component.

A checkbox is displayed by default in the first column. Set the `hideCheckboxColumn` attribute to `true` to remove the checkbox.

Initialize your data using the `data`, `columns`, and `keyField` attributes via the `init` handler. This example creates a table with 5 columns, where the first column displays a checkbox for row selection. Selecting the checkbox enables you to select the entire row of data and triggers the `onrowselection` event handler. The `expandedRows` attribute is optional, which expands nested items on a row when provided. Selecting a row using the checkbox does not select the rows nested below it.

```html
<aura:component>
  <aura:handler name="init" value="{!this}" action="{!c.init}" />
  <aura:attribute name="gridColumns" type="List" />
  <aura:attribute name="gridData" type="Object" />
  <aura:attribute name="gridExpandedRows" type="List" />
  <lightning:treeGrid
    columns="{! v.gridColumns }"
    data="{! v.gridData }"
    expandedRows="{! v.gridExpandedRows }"
    keyField="name"
    aura:id="mytree"
  />
</aura:component>
```

The client-side controller creates selectable rows with or without nested data. The Account Owner column displays labels with an associated URL. Nested items must be defined using the `_children` key.

```javascript
({
  init: function (cmp) {
    var columns = [
      {
        type: "text",
        fieldName: "accountName",
        label: "Account Name",
      },
      {
        type: "number",
        fieldName: "employees",
        label: "Employees",
      },
      {
        type: "phone",
        fieldName: "phone",
        label: "Phone Number",
      },
      {
        type: "url",
        fieldName: "accountOwner",
        label: "Account Owner",
        typeAttributes: {
          label: { fieldName: "accountOwnerName" },
        },
      },
    ];
    cmp.set("v.gridColumns", columns);
    var nestedData = [
      {
        name: "123555",
        accountName: "Rewis Inc",
        employees: 3100,
        phone: "837-555-1212",
        accountOwner: "http://example.com/jane-doe",
        accountOwnerName: "Jane Doe",
      },
      {
        name: "123556",
        accountName: "Acme Corporation",
        employees: 10000,
        phone: "837-555-1212",
        accountOwner: "http://example.com/john-doe",
        accountOwnerName: "John Doe",
        _children: [
          {
            name: "123556-A",
            accountName: "Acme Corporation (Bay Area)",
            employees: 3000,
            phone: "837-555-1212",
            accountOwner: "http://example.com/john-doe",
            accountOwnerName: "John Doe",
            _children: [
              {
                name: "123556-A-A",
                accountName: "Acme Corporation (Oakland)",
                employees: 745,
                phone: "837-555-1212",
                accountOwner: "http://example.com/john-doe",
                accountOwnerName: "John Doe",
              },
              {
                name: "123556-A-B",
                accountName: "Acme Corporation (San Francisco)",
                employees: 578,
                phone: "837-555-1212",
                accountOwner: "http://example.com/jane-doe",
                accountOwnerName: "Jane Doe",
              },
            ],
          },
        ],
      },
    ];
    cmp.set("v.gridData", nestedData);
    var expandedRows = ["123556"];
    cmp.set("v.gridExpandedRows", expandedRows);
  },
});
```

To retrieve which rows are currently expanded, use the `getCurrentExpandedRows()` method.


```javascript
({
  getExpandedRows: function (cmp, event, helper) {
    cmp.set("v.currentExpandedRows", "");
    var treeGridCmp = cmp.find("mytree");
    cmp.set(
      "v.currentExpandedRows",
      treeGridCmp.getCurrentExpandedRows().toString()
    );
  },
});
```

Additionally, you can toggle nested items using `expandAll()` and `collapseAll()`. For example, you want to expand all nested items.

```javascript
({
  expandAllRows: function (cmp, event) {
    var tree = cmp.find("mytree");
    tree.expandAll();
  },
});
```

## Retrieving Data Using an Apex Controller

The tree grid can be used to display accounts with contacts as nested items. Create an Apex controller that queries the fields you want to display. In this case, the controller returns the contacts for each account.

```apex
public with sharing class AccountController {
  @AuraEnabled
  public static List<Account> getAccountContacts() {
    List<Account> accountcontacts = [SELECT Id, Name, Phone,
      (SELECT Contact.Name, Phone FROM contacts) FROM Account];
    return accountcontacts;
  }
}
```

Wire this up to your component via the `controller` attribute. Make sure `keyField` is set to `Id` since this is the unique identifier for accounts.

```html
<aura:component controller="AccountController">
  <aura:handler name="init" value="{!this}" action="{!c.doInit}" />
  <aura:attribute name="gridColumns" type="List" />
  <aura:attribute name="gridData" type="Object" />
  <lightning:treeGrid
    columns="{! v.gridColumns }"
    data="{! v.gridData }"
    keyField="Id"
    aura:id="mytree"
  />
</aura:component>
```

The client-side controller defines the columns and calls a helper function to load the accounts and contact data.

```javascript
({
  doInit: function (cmp, event, helper) {
    cmp.set("v.gridColumns", [
      { label: "Account Name", fieldName: "Name", type: "text" },
      { label: "Phone", fieldName: "Phone", type: "phone" },
    ]);
    helper.getAcctContacts(cmp);
  },
});
```

The helper function calls the Apex controller to query record data and set the response data on the `gridData` attribute.

```javascript
({
  getAcctContacts: function (cmp) {
    var action = cmp.get("c.getAccountContacts");
    action.setCallback(this, function (response) {
      var state = response.getState();
      if (state === "SUCCESS") {
        var data = response.getReturnValue();
        //Change "Contacts" key to "_children"
        for (var i = 0; i < data.length; i++) {
          data[i]._children = data[i]["Contacts"];
          delete data[i].Contacts;
        }
        cmp.set("v.gridData", data);
      }
      // error handling when state is "INCOMPLETE" or "ERROR"
    });
    $A.enqueueAction(action);
  },
});
```

The table displays two columns, Account Name and Phone. Accounts with contacts are displayed with a chevron to denote that they can be expanded to reveal those contacts.

## Working with Column Data

Use the following column properties to customize your data.

| Property       | Type    | Description                                                                                                                                                                                                                                                                                                               |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| fieldName      | string  | Required. The name that binds the columns properties to the associated data. Each `columns` property must correspond to an item in the data array.                                                                                                                                                                        |
| label          | string  | Required. The text label displayed in the column header.                                                                                                                                                                                                                                                                  |
| type           | string  | Required. The data type to be used for data formatting. For more information, see Formatting with Data Types.                                                                                                                                                                                                             |
| actions        | object  | Appends a dropdown menu of actions to a column. You must pass in a list of label-name pairs.                                                                                                                                                                                                                              |
| cellAttributes | object  | Provides additional customization, such as appending an icon to the output. For more information, see [Appending an Icon to Column Data](#appending-an-icon-to-column-data).                                                                                                                                              |
| iconName       | string  | The Lightning Design System name of the icon. Names are written in the format `standard:opportunity`. The icon is appended to the left of the header label.                                                                                                                                                               |
| initialWidth   | integer | The width of the column when it's initialized, which must be within the `minColumnWidth` and `maxColumnWidth` values, or within 50px and 1000px if they are not provided.                                                                                                                                                 |
| sortable       | boolean | Specifies whether the column can be sorted. The default is false.                                                                                                                                                                                                                                                         |
| typeAttributes | object  | Provides custom formatting with component attributes for the data type. For example, `currencyCode` for the `currency` type. For more information, see Formatting with Data Types.                                                                                                                                        |
| wrapText       | boolean | Specifies whether text in a column is wrapped when the table renders. Wrapped text vertically expands a row to reveal its full content. Displaying a number of lines and clipping the rest using `wrapTextMaxLines` isn't supported. For more information, see [Text Wrapping and Clipping](#text-wrapping-and-clipping). |

## Formatting with Data Types

The table determines the format based on the type you specify. Each data type is associated to a base Lightning component. For example, specifying the `text` type renders the associated data using a `lightning:formattedText` component. Some of these types allow you to pass in the attributes via the `typeAttributes` property to customize your output.

The first data column in the table supports the following data types.

| Type        | Description                                                                      | Supported Type Attributes                                                                                                                               |
| ----------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| button      | Displays a button using `lightning:button`                                       | disabled, iconName, iconPosition, label, name, title, variant                                                                                           |
| button-icon | Displays a button icon using `lightning:buttonIcon`                              | alternativeText, class, disabled, iconClass, iconName, name, title, variant                                                                             |
| currency    | Displays a currency using `lightning:formattedNumber`                            | currencyCode, currencyDisplayAs, minimumIntegerDigits, minimumFractionDigits, maximumFractionDigits, minimumSignificantDigits, maximumSignificantDigits |
| date        | Displays a date and time based on the locale using `lightning:formattedDateTime` | day, era, hour, hour12, minute, month, second, timeZone, timeZoneName, weekday, year                                                                    |
| number      | Displays a number using `lightning:formattedNumber`                              | minimumIntegerDigits, minimumFractionDigits, maximumFractionDigits, minimumSignificantDigits, maximumSignificantDigits                                  |
| percent     | Displays a percentage using `lightning:formattedNumber`                          | Same as number type                                                                                                                                     |
| text        | Displays text using `lightning:formattedText`                                    | linkify                                                                                                                                                 |
| url         | Displays a URL using `lightning:formattedUrl`                                    | label, target                                                                                                                                           |

All other columns support the following data types.

| Type        | Description                                                                                                                                                              | Supported Type Attributes                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| action      | Displays a dropdown menu using `lightning:buttonMenu` with actions as menu items                                                                                         | rowActions (required), menuAlignment (defaults to `right`)                                                             |
| boolean     | Displays the icon utility:check if the value is true, and a blank value otherwise.                                                                                       | N/A                                                                                                                    |
| button      | Displays a button using `lightning:button`                                                                                                                               | disabled, iconName, iconPosition, label, name, title, variant                                                          |
| button-icon | Displays a button icon using `lightning:buttonIcon`                                                                                                                      | alternativeText, class, disabled, iconClass, iconName, name, title, variant                                            |
| currency    | Displays a currency using `lightning:formattedNumber`                                                                                                                    | currencyCode, currencyDisplayAs                                                                                        |
| date        | Displays a date and time based on the locale using `lightning:formattedDateTime`                                                                                         | N/A                                                                                                                    |
| date-local  | Displays a simple date that is formatted based on the locale. The value passed is assumed to be in the browser local time zone and there is no time zone transformation. | day, month, year                                                                                                       |
| email       | Displays an email address using `lightning:formattedEmail`                                                                                                               | N/A                                                                                                                    |
| location    | Displays a latitude and longitude of a location using `lightning:formattedLocation`                                                                                      | latitude, longitude                                                                                                    |
| number      | Displays a number using `lightning:formattedNumber`                                                                                                                      | minimumIntegerDigits, minimumFractionDigits, maximumFractionDigits, minimumSignificantDigits, maximumSignificantDigits |
| percent     | Displays a percentage using `lightning:formattedNumber`                                                                                                                  | Same as number type                                                                                                    |
| phone       | Displays a phone number using `lightning:formattedPhone`                                                                                                                 | N/A                                                                                                                    |
| text        | Displays text using `lightning:formattedText`                                                                                                                            | N/A                                                                                                                    |
| url         | Displays a URL using `lightning:formattedUrl`                                                                                                                            | label, target                                                                                                          |

To customize the formatting based on the data type, pass in the attributes for the corresponding base Lightning component. For example, pass in a custom `currencyCode` value to override the default currency code.

```javascript
var columns = [
  {
    label: "Amount",
    fieldName: "amount",
    type: "currency",
    typeAttributes: { currencyCode: "EUR" },
  },
  // other column data
];
```

When using currency or date and time types, the default user locale is used when no locale formatting is provided. For more information on attributes, see the corresponding component documentation.

## Appending an Icon to Column Data

To append an icon to your data output, use the `cellAttributes` property to pass in these attributes.

| Attribute           | Description                                                                                                             |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| iconName            | Required. The Lightning Design System name of the icon, for example, utility:down.                                      |
| iconLabel           | The label for the icon to be displayed to the right of the icon.                                                        |
| iconPosition        | The position of the icon relative to the data. Valid options include `left` and `right`. This value defaults to `left`. |
| iconAlternativeText | Descriptive text for the icon.                                                                                          |

You can add an icon with or without a label. This example defines two columns with icons. The first column specifies the `utility:event` icon for all rows using the `iconName` cell attribute, and the icon displays to the left of the data without a label. The second column uses computed values for the `iconName` and `iconLabel` and displays the icon to right of the data.



```html
var columns = [
   // simple icon
    { label: 'Close date', fieldName: 'closeDate', type: 'date', sortable: true, cellAttributes: { iconName: 'utility:event', iconAlternativeText: 'Close Date' }},
   // icon appended with a label
    { label: 'Confidence', fieldName: 'confidence', type: 'percent', cellAttributes:
           { iconName: { fieldName: 'confidenceDeltaIcon' }, iconLabel: { fieldName: 'confidenceDelta' }, iconPosition: 'right', iconAlternativeText: 'Percentage Confidence' }}
    // other column data
    ];
```



## Creating Header-Level and Row-Level Actions

Header-level actions refer to tasks you can perform on a column of data, while row-level actions refer to tasks you can perform on a row of data, such as updating or deleting the row. Creating actions in `lightning:treeGrid` is similar to creating actions in `lightning:datatable`. For more information, see the `lightning:datatable` documentation.

## Asynchronous Loading of Nested Items

If you have a large number of nested items that would delay the loading of your data, consider loading your nested items asynchronously. The nested items are displayed only when you expand the particular row. To do so, initialize your data without nested items.

```javascript
var mydata = [
    {
        "name": "123556-A",
        "accountName": "Acme Corporation (Bay Area)",
        :
        :
        "_children": []
    }, //more data
];
```

Define the nested items separately.

```javascript

    childrenData: {
        "123556-A": [
            {
                "name": "123556-A-A",
                "accountName": "Acme Corporation (Oakland)",
                :
                :
            },
            {
                "name": "123556-A-B",
                "accountName": "Acme Corporation (San Francisco)",
                :
                :
            }
        ],

```

Handle asynchronous loading of nested items when a row is expanded using the `ontoggle` action. Find the name of the row being expanded and check if data for the nested items is already available before retrieving and displaying the nested items.

```javascript
({
  handleRowToggle: function (cmp, event, helper) {
    var rowName = event.getParam("name");
    var hasChildrenContent = event.getParam("hasChildrenContent");
    if (!hasChildrenContent) {
      // Retrieve and display the nested items
      // by passing in the original data, row name, and data for the nested items
    }
  },
});
```

The `ontoggle` action returns these parameters.

| Parameter          | Type    | Description                                                                                                                                                                                                                |
| ------------------ | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| name               | String  | The unique ID for the row that's toggled.                                                                                                                                                                                  |
| isExpanded         | Boolean | Specifies whether the row is expanded or not.                                                                                                                                                                              |
| hasChildrenContent | Boolean | Specifies whether any data is available for the nested items of this row. <ul><li>`FALSE`: `_children` is an empty array, null, undefined, or an empty array.</li><li>`TRUE`: `_children` has a non-empty array.</li></ul> |
| row                | Object  | The toggled row data.                                                                                                                                                                                                      |

## Resizing the Tree Grid and its Columns

The width and height of the tree grid is determined by the container element. A scroller is appended to the tree grid body if there are more rows to display. For example, you can restrict the height to 300px by applying CSS styling to the container element.

```html
<div style="height: 300px;">
  <!-- lightning-tree-grid goes here -->
</div>
```

By default, columns are resizable. Users can click and drag the width to a minimum of 50px and a maximum of 1000px. Users can also resize the column width using the keyboard. For more information, see the _Accessibility_ section.

**Working with Column Widths**

You can customize the column widths in many ways. To specify your own width and disable resizing for a specific column, pass in `fixedWidth` to the column property. To specify an initial width and enable resizing for a specific column, pass in `initialWidth` to the column property.

```javascript
columns = [
  {
    label: "Amount",
    fieldName: "amount",
    type: "currency",
    initialWidth: 80,
  },
  // other column data
];
```

Columns have a default minimum width of 50px and maximum width of 1000px. To change the minimum and maximum width of columns, use the `minColumnWidth` and `maxColumnWidth` attributes. For example, if you want a user to be able to resize a column to a minimum of 80px, set `minColumnWidth="80"`.


```html
<lightning:treeGrid
  keyField="id"
  columns="{! v.columns }"
  data="{! v.data }"
  minColumnWidth="80" />
```

To prevent users from resizing columns, specify `resizeColumnDisabled` in our markup. The table can still adjust its column widths when you resize the browser window or the width of the parent container changes.

`lightning:treeGrid` doesn't support the `resize` event. and the `fixedWidth` column property.

## Managing the Resizing of Column Widths

The `columnWidthsMode` attribute accepts values of `fixed` (default) or `auto`. To provide granular control on your column widths, use this attribute with the `initialWidth` column property.

Widths for the following columns are fixed and cannot be changed.

- Row Number column
- Selection (checkbox) column
- Action column

## Implementing Fixed Width Mode

Render columns with equal widths using `columnWidthsMode="fixed"`, which is the default setting. Any content that's too long to be displayed is clipped and appears with a trailing ellipsis. The column width is calculated by taking total available width and dividing equally among the columns.

You can specify your own widths using `initialWidth` only. The widths of the remaining columns without a specified `initialWidth` are equal.

Setting new data on the columns doesn't trigger resizing for columns, unless the new column definition specifies a change in `initialWidth` values. In `fixed` mode, the columns automatically resize and maintain equal widths when:

- The browser window is resized
- The parent container width for the datatable is changed
- The `rowNumberOffset` value is changed
- More or less data is passed in

When you manually resize a column to a larger width, the other columns maintain their widths, displaying a scrollbar to enable scrolling to the end of the table columns. When you manually resize to a smaller width, the other columns also maintain their widths.

You can resize manually using a mouse or a keyboard. On a keyboard, press enter in the header cell, tab to reach the resizer (column divider), and press the left or right arrow keys. On a touchscreen device, tap on the desired column resizer area, move to the desired width, and then release.

## Implementing Auto Width Mode

To trigger resizing of columns according to the length or size of data in a column, set `columnWidthsMode="auto"`. In `auto` width mode, the columns automatically resize when:

- Data changes in at least one row and the number of rows stays the same
- The column definition changes, such as a change in a column property or the number of columns

Pass a new reference of columns with changes for resize to take effect. The columns don't resize if there's only a change in the number of records in the data.

Column widths are calculated based on the width of the content displayed in the column and the total width of the table. Specify your own widths for particular columns using the `initialWidth` property. The widths of the columns without the `initialWidth` property are calculated based on the width of the content in the column and the remaining table width. If the columns definition is passed but no data is set yet, the columns are rendered based on the width of the column labels.

A column's width is limited by the `maxColumnWidth` value, or 1000px by default. If a column width is calculated to be wider than the `maxColumnWidth` value, the content is truncated and displayed with an ellipsis. If the column also specifies `wrapText: true`, the column results in a narrower width than if the column has clipped text.

A column's width is also limited by the `minColumnWidth` value, or 50px by default. If a column width is calculated to be narrower than the `minColumnWidth` value, the width is set to minimum column width and may have extra white space.

When you manually resize a column, the other columns maintain their widths. This behavior also occurs when a column is manually resized in `fixed` mode.

The columns keep their width ratios while adjusting the column widths when:

- The browser window is resized
- The parent container width for the datatable is changed
- The `rowNumberOffset` value is changed

Auto width mode is supported for containers with block display, which corresponds to the `display: block` CSS property. This component doesn't fully support containers with `display:inline-block` or flex properties.

### Selecting Rows Programmatically

The `selectedRows` attribute enables you to preselect rows.

```html
<lightning:treeGrid
  columns="{! v.columns }"
  data="{! v.data }"
  keyField="name"
  selectedRows="{! v.selectedRows }"
/>
```

To select a row programmatically, pass in the row `keyField` value.

```javascript
var selectedRows = ["123556", "123556-A"];
cmp.set("v.selectedRows", selectedRows);
```

The `maxRowSelection` attribute is currently not supported.

### Disabling Rows Programmatically

Use the `disabledRows` attribute to prevent users from changing the selection status of specified rows. Pass row identifiers into `disabledRows` to prevent the rows from being selected. Pass row identifiers into both `disabledRows` and `selectedRows` to prevent the rows from being deselected.

```html
<lightning:treeGrid
  columns="{! v.columns }"
  data="{! v.data }"
  keyField="name"
  selectedRows="{! v.selectedRows }"
/>
```

To disable a row programmatically, pass in the row `keyField` value to the `disabledRows` attribute.

```javascript
var disabledRows = ["123556", "123556-A"];
cmp.set("v.disabledRows", disabledRows);
```

## Sorting Data By Column

To enable sorting of row data by a column label, set `sortable` to `true` for the column on which you want to enable sorting. Clicking a column header sorts rows by ascending order, and clicking it subsequently reverses the order. Handle the `onsort` event handler to update the table with the new column index and sort direction.

For more information, see the `lightning:datatable` documentation.

## Text Wrapping and Clipping

You can wrap or clip text within columns, which either expands the rows to reveal more content or truncates the content to a single line within the column.

To toggle between the two views, select _Wrap text_ or _Clip text_ from the dropdown menu on the column header.

If the number of characters is more than what the column width can display, content is clipped by default. Text wrapping is supported only for the following data types.

- currency
- date
- email
- location
- number
- percent
- phone
- text
- url

For `text` data type, text clipping converts newline characters to spaces and condenses multiple spaces or tabs to one space. Text clipping suppresses line breaks, truncates content to fit a single line in the column, and adds a trailing ellipsis. Text wrapping breaks lines and hyphenates words as needed to fit the column.

To enable text wrapping by default, set `wrapText` to true on the `columns` property.

```javascript
var columns = [
  {
    label: "Description",
    fieldName: "description",
    type: "text",
    wrapText: true,
  },
  //other column data
];
```

Setting the maximum number of lines to display with text wrapping is currently not supported. Handling the header action event is currently not supported.

## Customizing the Icon on the Tree Item

`lightning-tree-grid` displays a chevron icon next to tree grid items that contain nested data. By default, the icon is the `utility:chevronright` SLDS icon. To use another SLDS icon, pass in the `iconName` property with the utility icon name to the `row-toggle-icon` attribute. The icon rotates 90 degrees when the tree grid item expands.

```javascript
var treeicon = { iconName: 'utility:right' };
cmp.set('v.rowToggleIcon', treeicon);
```

To use different icons in the expanded and collapsed state, pass in an object with the `expanded.iconName` and `collapsed.iconName` property.

```javascript
var treeicons = {
    expanded: {
        iconName: 'utility:add',
    },
    collapsed: {
        iconName: 'utility:dash',
    },
};
```

To use a custom icon instead of an SLDS icon, use the `iconSrc` property to specify the path of the resource for your icon. Define a static resource in your org and upload your icon's SVG resource to it. The SVG code must include an element with an ID that you can reference. For more information on importing a static resource, see [$Resource](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/expr_resource_value_provider.htm) in the _Lightning Aura Components Developer Guide_.

To display an icon next to your column data instead, see [Appending an Icon to Column Data](#appending-an-icon-to-column-data).

## Accessibility

`lightning:treeGrid` renders a `<table>`with a `treegrid` role and an assertive live region that announces whether the table is in navigation mode or action mode. The label toggles the action mode when you press the Enter key or Space Bar on a cell. It toggles back to navigation mode when you press the Esc key to return focus to the cell. The component also announces the width of the a column during a resize.

Each row header renders with an `ariaLabel` attribute with the labels you provide for the column definition. By default, the row number column renders with `aria-label="Row Number"` and cannot be changed. When row selection is enabled, each row renders with `aria-selected` set to true or false depending on whether the row is selected. Each cell renders with a `gridcell` role.

**Provide an Accessible Label for the Table**

Use the `ariaLabel` attribute to provide a more descriptive label for the datatable for assistive technology. The label is passed down to the rendered `table` element as the `aria-label` attribute. On pages with multiple tables, `ariaLabel` helps users identify which table they're accessing.

Set a descriptive text value to the `ariaLabel` attribute on `lightning:treeGrid`.

```html
<lightning:treeGrid ariaLabel="Active Cases per Contact" />
```

Change the ARIA label dynamically.

```javascript
myLightningDataTableElement.ariaLabel = "Escalated Cases per Contact";
```

The `aria-label` attribute doesn't support empty strings. If you set `ariaLabel=""`, the table's `aria-label` attribute is hidden, not rendered with an empty string. An empty label string can confuse screen readers.

## Navigate Using Arrow Keys

Although `lightning:treeGrid` implements `lightning:datatable` internally, there are differences in how keyboard navigation works. Consider these navigation guidelines.

- Tab to place focus on the tree grid. The first time you focus on the tree grid, the focus is placed on the first data row.
- When focus is on the entire data row, the row displays with a dark border across all the data cells in that row.
- To navigate between cells on the data row, use the Right and Left Arrow keys.
- To navigate between rows, use the Up and Down Arrow keys.
- To select a row using the checkbox column, navigate to the row first. Then, use the Right and Left Arrow keys to get to the checkbox column. To select the checkbox when focus is on the checkbox column, press the Space key. If the row has nested items, the first Right Arrow key press expands the nested items. Press the Right Arrow key again to place focus on the checkbox column.

## Expand and Collapse Rows

- When focus is on the entire data row, use the Right and Left Arrow keys.
- When focus is on a data cell with a chevron, press Enter or the Spacebar to activate the chevron. Press Enter or the Spacebar again to expand or collapse the row.

When focus is on the entire data row, pressing Enter or the Spacebar has no effect on navigation or interaction.

When focus is on a cell that contains a link, press Enter to activate the link. If the link is a URL, the browser directs you to the website. If the link is a phone number or email, your browser prompts you to open the appropriate app for the link.

## Resize Columns Using Arrow Keys

To resize a column, navigate to the header column using the arrow keys first. Use any combination of Up, Down, Left, and Right keys.

- Tab to place focus on the tree grid.
- To navigate between columns, use the Right and Left Arrow keys.
- To navigate to a header column, use the Up Arrow key.

Then, press the Enter key to activate the column header. Use the Right Arrow key to get to the column divider. To resize a column, you can increase or decrease its width using one of the following key combinations.

- Right and Left Arrow keys
- Up and Down Arrow keys
- Page Up and Page Down keys

When you resize a column, the new column width is announced by assistive technology. To finish resizing the column and return to navigation mode, press the Esc key.



**Specifications**



