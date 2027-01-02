---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e98bfad87f608d3882cb3e5d86ea0fb4953b2e78734a50a68696fb56ceec8b59
title: Base Component Composition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/base-components/base-components-compose.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/base-components-compose.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a17477871216f24b50773d07b2924232418564de0f1b355fd34c1ea4214edc0
products:
  - Salesforce Platform
---
# Base Component Composition

As modular building blocks, base components follow several structures: _composition_ or _flat_ structure. Understanding the differences can be helpful as you work with base components or build your own custom components.

## Composition Structure

Many base components can compose other base components. We sometimes refer to this relationship as parent and child components. A common pattern for working with base components is to compose them declaratively like this.


```html
<lightning-breadcrumbs>
    <lightning-breadcrumb label="Parent Account" href="path/to/place/1">
    </lightning-breadcrumb>
    <lightning-breadcrumb label="Case" href="path/to/place/2">
    </lightning-breadcrumb>
</lightning-breadcrumbs>
```

You can create multiple instances of a nested base component via data from a JavaScript object. For example, if you have a large list to iterate through, you can use the `for:each` directive to display a list of menu items on the `lightning-button-menu` component.


```html
<lightning-button-menu alternative-text="Show menu">
<template for:each={menuItems} for:item="item" >  
    <lightning-menu-item 
        label={item.label}
        value={item.value}
        key={item.value}>
    </lightning-menu-item>
</template>
</lightning-button-menu>
```

In the component's JavaScript file, pass in the label and value pairs to `lightning-menu-item`.

```javascript
menuItems = [
  { label: "Not Started", value: "red" },
  { label: "In Progress", value: "yellow" },
  { label: "Done", value: "green" },
];
```

## Base Components That Use Composition

Here are some examples of base components that compose other base components.

| Parent                          | Child                                   | Description                                                     |
| ------------------------------- | --------------------------------------- | --------------------------------------------------------------- |
| `lightning-accordion`           | `lightning-accordion-section`           | Displays content in sections that can be expanded and collapsed |
| `lightning-breadcrumbs`         | `lightning-breadcrumb`                  | Displays a hierarchy path of the page you're visiting           |
| `lightning-button-group`        | `lightning-button`                      | Displays a group of buttons                                     |
| `lightning-button-menu`         | `lightning-menu-item`                   | Displays a dropdown menu with a list of action items            |
| `lightning-layout`              | `lightning-layout-item`                 | Displays content in a responsive grid system                    |
| `lightning-progress-indicator`  | `lightning-progress-step`               | Displays an indication on the progress of a process             |
| `lightning-record-edit-form`    | `lightning-input-field`                 | Displays a form for record editing                              |
| `lightning-record-view-form`    | `lightning-output-field`                | Displays record data                                            |
| `lightning-tabset`              | `lightning-tab`                         | Displays content in sections that can be shown one at a time    |
| `lightning-vertical-navigation` | `lightning-vertical-navigation-section` | Displays a list of links for navigation                         |

Base component composition is made possible by using slots in the parent components. For more information, see [Pass Markup to a Base Component Slot](https://developer.salesforce.com/docs/platform/lwc/guide/base-components-slot.md).

## Flat Structure

Some base components, such as `lightning-combobox` and `lightning-select`, render child components internally. This presents a flatter component surface for you to work with.


```html
<lightning-select
    label="Quantity"
    value={value}
    options={options}
    onchange={handleChange}></lightning-select>
```

In this `lightning-select` example, you can use a getter to pass in the options. The component takes care of rendering the `<select>` and `<option>` tags.

```javascript
import { LightningElement } from "lwc";
export default class SelectExample extends LightningElement {
  value = "";
  get options() {
    return [
      { label: "choose one...", value: "" },
      { label: "one", value: "1" },
      { label: "two", value: "2" },
      { label: "three", value: "3" },
    ];
  }
  handleChange(event) {
    this.value = event.detail.value;
  }
}
```

When you compare composition and flat structures, the latter uses an attribute like `options` for you to pass in your configuration information.

## Base Components That Use A Flat Structure

Here are some examples of base components that use a flat structure.

| Base Component                                                                                                                            | Usage                                                                                                           |
| ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| [`lightning-checkbox-group`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-checkbox-group) | Pass in the label and value that describe checkbox options to the `options` attribute.                          |
| [`lightning-combobox`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-combobox)             | Pass in the label and value that describe a menu item to the `options` attribute.                               |
| [`lightning-dual-listbox`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-dual-listbox)     | Pass in the label and value that describe a menu item to the `options` attribute.                               |
| [`lightning-datatable`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-datatable)           | Pass in the label, fieldName, and type to the `columns` attribute. Pass in column data to the `data` attribute. |
| [`lightning-map`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-map)                       | Pass in the map markers to the `map-markers` attribute.                                                         |
| [`lightning-pill-container`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-pill-container) | Pass in the pill items to the `items` attribute.                                                                |
| [`lightning-radio-group`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-radio-group)       | Pass in the label and value that describe radio options to the `options` attribute.                             |
| [`lightning-select`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-select)                 | Pass in the label and value that describe an option to the `options` attribute.                                 |
| [`lightning-tree`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-tree)                     | Pass in the tree items to the `items` attribute.                                                                |

The flatter structure in a base component is made possible by using an attribute to pass in configuration information and data. For more information, see [Pass Configuration and Data to a Base Component](https://developer.salesforce.com/docs/platform/lwc/guide/base-components-attributes.md).

## Composition and Flat Structure Differences

As you build with base components and create your own components, it's helpful to understand the use cases for composition vs flat structures.

- Consider composition for general use cases, such as when you want to break down complexity of code and logic
- Consider a flat structure when you render large numbers of elements through composed components

If you end up with a heavily composed structure, consider moving the logic from child components back to a parent component. Doing so allows your parent component to inline as many of the elements, which improves performance by avoiding the rendering of more custom components where possible.

Keep in mind that the number of elements, functions, and event handlers increase component size and has performance implications especially when you are working with large numbers of such components on a page. If possible, move expensive operations higher up the component tree and reduce the number of operations a leaf component handles.

Additionally, consider these performance guidelines.

- Avoid or consolidate unnecessary DOM elements and event handlers.
- Reduce unnecessary rendering and rerendering.

For frequently reused components, expensive operations impact performance exponentially. Here are several ways to reduce performance overhead.

- Avoid making deep copies of large objects.
- Avoid processing collections of records or other data.
- Avoid forced rerendering and other DOM manipulations.
