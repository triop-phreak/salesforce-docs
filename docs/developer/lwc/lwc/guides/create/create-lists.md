---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7d4c7e42725d8a461b29c417649c6054e628e4de7eea3f43e81f5a43dc08569
title: Render Lists
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-lists.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-lists.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4057a6f3b7af1e8f18cd9d27b757185ca1221d59e04d7fa441a206ae0b0e93ba
products:
  - Salesforce Platform
---
# Render Lists

To render a list of items, use `for:each` directive or the `iterator` directive to iterate over an array. Add the directive to a nested `<template>` tag that encloses the HTML elements you want to repeat.

The `iterator` directive has `first` and `last` properties that let you apply special behaviors to the first and last items in an array.

Regardless of which directive you use, you must use a `key` directive to assign a unique ID to each item. When a list changes, the framework uses the `key` to rerender only the item that changed. The `key` in the template is used for performance optimization and isn’t reflected in the DOM at run time.

**tip:** To follow along in a code editor, open the `helloForEach` and `helloIterator` components from the [github.com/trailheadapps/lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo. You can also copy the code to the [component IDE](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-lwc.md).

## `for:each`

When using the `for:each` directive, use `for:item="currentItem"` to access the current item.

To assign a key to the first element in the nested template, use the `key={uniqueId}` directive.

This example iterates over an array called `contacts`, which is defined in the component’s JavaScript class.


```html
<!-- helloForEach.html -->
<template>
  <lightning-card title="HelloForEach" icon-name="custom:custom14">
    <ul class="slds-m-around_medium">
      <template for:each={contacts} for:item="contact">
        <li key={contact.Id}>{contact.Name}, {contact.Title}</li>
      </template>
    </ul>
  </lightning-card>
</template>
```

```
import { LightningElement } from 'lwc';

export default class HelloForEach extends LightningElement {
    contacts = [
        {
            Id: '003171931112854375',
            Name: 'Amy Taylor',
            Title: 'VP of Engineering'
        },
        {
            Id: '003192301009134555',
            Name: 'Michael Jones',
            Title: 'VP of Sales'
        },
        {
            Id: '003848991274589432',
            Name: 'Jennifer Wu',
            Title: 'CEO'
        }
    ];
}

```

![List of names and titles.](https://developer.salesforce.com/media/list.png)

**important:** Every item in a list must have a `key`. When a list changes, the framework uses the `key` to identify each item so that it can rerender only the item that changed. The `key` must be a string or a number, it can't be an object. You can’t use `index` as a value for `key`. Assign unique keys to an incoming data set. To add new items to a data set, use a private property to track and generate keys.

## `iterator`

To apply a special behavior to the first or last item in a list, use the `iterator` directive, `iterator:iteratorname={array}`. Use the `iterator` directive on a `template` tag. `iteratorname` must be lowercase.

Use _`iteratorname`_ to access these properties:

- `value`—The value of the item in the list. Use this property to access the properties of the array. For example, `{iteratorname}.value.{propertyName}`.
- `index`—The index of the item in the list.
- `first`—A boolean value indicating whether this item is the first item in the list.
- `last`—A boolean value indicating whether this item is the last item in the list.

This sample code uses the same array as the previous example. To apply special rendering to the first and last items in the list, the code uses the `first` and `last` properties with the `lwc:if` directive.

If the item is first in the list, the `<div>` tag renders with the styling defined in the CSS `list-first` class. If the item is last in the list, the `<div>` tag renders with the styling defined in the CSS `list-last` class.


```html
<template>
  <lightning-card title="HelloIterator" icon-name="custom:custom14">
    <ul class="slds-m-around_medium">
      <template iterator:it={contacts}>
        <li key={it.value.Id}>
          <div lwc:if={it.first} class="list-first"></div>
          {it.value.Name}, {it.value.Title}
          <div lwc:if={it.last} class="list-last"></div>
        </li>
      </template>
    </ul>
  </lightning-card>
</template>
```

```css
.list-first {
  border-top: 1px solid black;
  padding-top: 5px;
}

.list-last {
  border-bottom: 1px solid black;
  padding-bottom: 5px;
}
```

![List of names and titles with the first name and title rendered in bold.](https://developer.salesforce.com/media/list_iterator.png)

## Example

The `wireGetPicklistValues` component in the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo uses the `lightning-input` base component to display a list of picklist values.

**See Also**

- [HTML Template Directives](https://developer.salesforce.com/docs/platform/lwc/reference/reference-directives.md)
