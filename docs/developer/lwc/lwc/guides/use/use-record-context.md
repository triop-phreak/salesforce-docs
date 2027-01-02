---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9d291aa6b5fd4a18f07d4bada0a2a7d4cf6667c6ca27f2c950d7f7db22b4ab9
title: Make a Component Aware of Its Record Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-record-context.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-record-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63432dafaf8cc9831c5b20f7bec00222da35cb13588d86b1bdf1745815b972aa
products:
  - Salesforce Platform
---
# Make a Component Aware of Its Record Context

In some use cases, it's helpful to make a component aware of its record context. For example, you want to provide the record context so that the component can return and display child record information on a viewed record page. To make a component aware of its object context, use the `recordId` property on a Lightning record page. The page then sets the property to the ID of the current record.

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has a [`wireGetRecordDynamicContact`](https://github.com/trailheadapps/lwc-recipes/blob/master/force-app/main/default/lwc/wireGetRecordDynamicContact) component that returns some data on a contact record that's being viewed.

## Access Record Context in Lightning Experience

In the component’s JavaScript class, use the `@api` decorator to create a public `recordId` property.

```javascript
// testClass.js
import { LightningElement, api } from "lwc";
export default class TestClass extends LightningElement {
  @api recordId;
}
```

When your component is invoked in a record context in Lightning Experience or in the mobile app, recordId is set to the 18-character ID of the record, for example: `001xx000003DGSWAA4`.

## Access Record Context from a Child Component

Place the component with the `recordId` property directly on a record context for it to be auto-populated. If you have a child component that requires the `recordId` value, retrieve the record ID on the container component and pass it to the child.


```html
<!-- myApp.html -->
<template>
    <c-component record-id={recordId}> </c-component>
</template>
```

Include the `recordId` property in your JavaScript class.

```javascript
// myApp.js
import { LightningElement, api } from "lwc";

export default class extends LightningElement {
  @api recordId;
}
```

In the child component `c/component`, you can retrieve record data by using the [`getRecord` wire adapter](https://developer.salesforce.com/docs/platform/lwc/reference/wire-adapters/reference-wire-adapters-record.md) or another wire adapter depending on your use case. For example, you can pass the record ID to a child component that loads a map based on an account's billing address.

**important:** The `recordId` is set automatically only when you place or invoke the component in an explicit record context. In all other cases, the `recordId` isn’t set, and your component can’t depend on it. You can set the `recordId` yourself in such cases. For example, components used for [quick actions](https://developer.salesforce.com/docs/platform/lwc/use/use-quick-actions.md) can explicitly set the `recordId` if they need access to the record ID when used on a record page.

## Access Record Context in Experience Builder Sites

Experience Builder sites don’t automatically bind `recordId` to a component’s template.

After you include the `@api` decorator to create a public `recordId` property on your component, add `recordId` in an expression in the component’s `*.js-meta.xml` file. All the page types specified in the `targets` parameter have access to the record ID.

```xml
<targetConfigs>
  <targetConfig targets="lightningCommunity__Default">
    <property
      name="recordId"
      type="String"
      label="Record ID"
      description="Specify {!recordId} in the Record ID field on the component property in Experience Builder."
    />
  </targetConfig>
</targetConfigs>
```

To bind the page's record ID to the component variable:

1. In Experience Builder, open the Components panel and drag your component to the editable area.
2. Select the component on the main page canvas or on the Page Structure panel. When you select the component, the component's Record ID property displays in the floating property editor.
3. In the Record ID property field, enter `{!recordId}`.

For more information, see [Edit Pages and Components in Experience Builder](https://help.salesforce.com/s/articleView?id=sf.community_builder_edit_pages.htm).

When your component is invoked in a record context in an Experience Builder site, the expression `"{!recordId}"` is set to the 18-character ID of the record.

**See Also**

- [Migrate Interfaces](https://developer.salesforce.com/docs/platform/lwc/migrate/migrate-interfaces.md)
