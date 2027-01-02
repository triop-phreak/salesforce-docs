---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01433ae77b9f17b1901ee488390ee6d883316f90cbac9fdeb93b45a21fc1c183
title: Make a Component Aware of Its Object Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-object-context.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-object-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc19dcf428cf6bbd71b5d780e2f66720fa72a4af2b3018d77f18548a0a9f1a51
products:
  - Salesforce Platform
---
# Make a Component Aware of Its Object Context

In some use cases, it's helpful to make a component aware of its object context. For example, you want to provide the object context so that the component can return some information based on which object is being viewed on a page. To make a component aware of its object context, use the `objectApiName` property on a Lightning record page. The page then sets the property to the API name of the current object.

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has a [`wireGetObjectInfo`](https://github.com/trailheadapps/lwc-recipes/blob/master/force-app/main/default/lwc/wireGetObjectInfo) component that returns the object information for a selected object.

## Access Object Context in Lightning Experience

In the component’s JavaScript class, use the `@api` decorator to create a public `objectApiName` property.

```javascript
// testClass.js
import { LightningElement, api } from "lwc";
export default class TestClass extends LightningElement {
  @api objectApiName;
}
```

When your component is invoked in a record context in Lightning Experience or in the mobile app, the `objectApiName` is set to the API name of the object associated with the record being viewed, for example: `Warehouse__c`.

**important:** The `objectApiName` is set only when you place or invoke the component in an explicit record context. In all other cases, the `objectApiName` isn’t set, and your component shouldn’t depend on it.

## Access Object Context in Experience Builder Sites

Experience Builder sites don’t automatically bind `objectApiName` to a component’s template.

After you include the `@api` decorator to create a public `objectApiName` property on your component, add `objectApiName` in an expression in the component’s `*.js-meta.xml` file. All the page types specified in the `targets` parameter have access to the object name.

**note:** This approach works only for components where the `{!objectApiName}` is in the route.

```xml
<targetConfigs>
  <targetConfig targets="lightningCommunity__Default">
    <property
      name="objectApiName"
      type="String"
      label="Object Name"
      description="Automatically bind the page's object name to the component variable"
      default="{!objectApiName}"
    />
  </targetConfig>
</targetConfigs>
```

When your component is invoked in an object context in an Experience Builder site, the expression `objectApiName` is set to the 18-character ID of the object.

**See Also**

- [Migrate Interfaces](https://developer.salesforce.com/docs/platform/lwc/migrate/migrate-interfaces.md)
