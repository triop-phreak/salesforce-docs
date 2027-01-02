---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bb20213d5fedc7b9761d1d43a3ba1baeb7a63d908db6fbab7ec6be1fa280688
title: Tree
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/tree/aura-tree.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-tree.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94e0bbccac73ceab578d0a770ea1cb28c36054efb026e396641cfe4fad5988ba
products:
  - Salesforce Platform
---

# Tree

**`lightning:tree`**

Displays a nested tree. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-tree`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-tree.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:tree` component displays visualization of a structural hierarchy, such as a sitemap for a website or a role hierarchy in an organization. Items are displayed as hyperlinks and items in the hierarchy can be nested. Items with nested items are also known as branches.

This component implements styling from [trees](https://v1.lightningdesignsystem.com/components/trees/) in the Lightning Design System.

To create a tree, pass in an array of key-value pairs to the `items` attribute.

| Key      | Type    | Description                                                                                                                            |
| -------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| label    | string  | Required. The title and label for the hyperlink.                                                                                       |
| metatext | string  | Text to provide users with supplemental information and aid with identification or disambiguation.                                     |
| items    | object  | Nested items as an array of key-value pairs.                                                                                           |
| name     | string  | The unique name for the item for the `onselect` event handler to return the tree item that was clicked.                                |
| href     | string  | The URL for the link.                                                                                                                  |
| expanded | boolean | Specifies whether a branch is expanded. An expanded branch displays its nested items visually. The default is false.                   |
| disabled | boolean | Specifies whether an item is disabled. A disabled item is grayed out and can't be focused or perform any action. The default is false. |

Here's an example of a tree with more than one level of nesting.

```html
<aura:component>
  <aura:handler name="init" value="{!this}" action="{!c.doInit}" />
  <aura:attribute name="items" type="Object" />
  <lightning:tree items="{! v.items }" header="Roles" />
</aura:component>
```

The tree is created during component initialization.

```javascript
({
  doInit: function (cmp, event, helper) {
    var items = [
      {
        label: "Western Sales Director",
        name: "1",
        expanded: true,
        items: [
          {
            label: "Western Sales Manager",
            name: "2",
            expanded: true,
            items: [
              {
                label: "CA Sales Rep",
                name: "3",
                expanded: true,
                items: [],
              },
              {
                label: "OR Sales Rep",
                name: "4",
                expanded: true,
                items: [],
              },
            ],
          },
        ],
      },
      {
        label: "Eastern Sales Director",
        name: "5",
        expanded: false,
        items: [
          {
            label: "Easter Sales Manager",
            name: "6",
            expanded: true,
            items: [
              {
                label: "NY Sales Rep",
                name: "7",
                expanded: true,
                items: [],
              },
              {
                label: "MA Sales Rep",
                name: "8",
                expanded: true,
                items: [],
              },
            ],
          },
        ],
      },
    ];
    cmp.set("v.items", items);
  },
});
```

To retrieve the selected item Id, use the `onselect` attribute and bind it to your event handler, which is shown by `handleSelect()` in the next example. The `select` event is also fired when you select an item with an `href` value.

```javascript
({
  handleSelect: function (cmp, event, helper) {
    //return name of selected tree item
    var myName = event.getParam("name");
    alert("You selected: " + myName);
  },
});
```

You can add or remove items in a tree. Let's say you have a tree that looks like this.

```javascript
var items = [
  {
    label: "Go to Record 1",
    href: "#record1",
    items: [],
  },
  {
    label: "Go to Record 2",
    href: "#record2",
    items: [],
  },
  {
    label: "Go to Record 3",
    href: "#record3",
    items: [],
  },
];
```

This example adds a nested item at the end of the tree.

```javascript
({
  addItem: function (cmp, event, helper) {
    var items = cmp.get("v.items");
    var branch = items.length - 1;
    var label = "New item added at " + branch;
    var newItem = {
      label: label,
      expanded: true,
      disabled: false,
      items: [],
    };
    items[branch].items.push(newItem);
    cmp.set("v.items", items);
    alert("Added new item at branch: " + branch);
  },
});
```

When providing an `href` value to an item, the `onselect` event handler is triggered before navigating to the hyperlink.

## Selecting a Tree Item Programmatically

To select a tree item using JavaScript, pass in the tree item name using `selectedItem`.

This example selects the "United States Sales" tree item on load. Press the "Change Selected" button to select the "Americas" tree item.

```html
<aura:component>
  <aura:handler name="init" value="{!this}" action="{!c.init}" />
  <aura:attribute name="items" type="Object" />

  <lightning:tree items="{!v.items }" selectedItem="{!v.selected }" />
  <lightning:button label="Change Selected" onclick="{!c.handleClick}" />
</aura:component>
```

Define the items in your JavaScript code and pass in the selected item name.

```javascript
({
  doInit: function (cmp, event, helper) {
    var items = [
      {
        label: "Asia Pacific Sales",
        name: "Asia Pacific Sales",
        items: [
          {
            label: "Asia Sales",
            name: "Asia Sales",
            items: [],
          },
        ],
      },
      {
        label: "Europe Sales",
        name: "Europe Sales",
        items: [
          {
            label: "UK Sales",
            name: "UK Sales",
            items: [],
          },
          {
            label: "EU Sales",
            name: "EU Sales",
            items: [],
          },
        ],
      },
      {
        label: "Americas",
        name: "Americas",
        items: [
          {
            label: "Northern America Sales",
            name: "Northern America Sales",
            items: [
              {
                label: "United States Sales",
                name: "United States Sales",
                items: [],
              },
            ],
          },
        ],
      },
    ];
    cmp.set("v.items", items);
    cmp.set("v.selected", "United States Sales");
  },

  handleClick: function (cmp, event, helper) {
    cmp.set("v.selected", "Americas");
  },
});
```

## Expanding and Collapsing A Branch

To expand and collapse a branch programmatically, get the tree items and update the `expanded` attribute.

```javascript
var myitems = cmp.find("mytree").get("v.items");

// expand the first branch
myitems[0].expanded = true;

// collapse the first branch
myitems[0].expanded = false;

// replace the tree items with the latest expanded state
cmp.set("v.items", myitems);
```

## Design Guidelines

Use `lightning:tree` if your app has layered navigation that can’t be represented in a simple tab set. A tree helps users navigate to pages and quickly find a nested child page without loading each page.

You can use `lightning:tree` with `lightning:breadcrumbs` to further help users navigate the hierarchy.

Trees can have unlimited nesting, but we recommend flatter trees as they are generally easier to navigate.

Not all items in the list need a corresponding page. Instead, you can group related pages together using a label header without providing an unnecessary landing page.

## Accessibility

You can use the keyboard to navigate the tree. Tab into the tree and use the Up and Down Arrow key to focus on tree items. To collapse an expanded branch, press the Left Arrow key. To expand a branch, press the Right Arrow key. Pressing the Enter key or Space Bar is similar to an onclick event, and performs the default action on the item.



**Specifications**



