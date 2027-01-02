---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3b76170e61a8709801e760418ddfe60a3c260de5594b7f1fe03e24051ca52e8
title: Build a Flow Screen Component for Multiple Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-screen-generic-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-screen-generic-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8b10fd71784cfd740e4d203000491a250d59e5e4d67730df2d6caed6c93d45a
products:
  - Salesforce Platform
---
# Build a Flow Screen Component for Multiple Objects

You can build a single flow screen component that works with any sObject, instead of building one component per object. For example, you can build one data table component and reuse it in flows that operate on accounts, contacts, cases, or any other object. With Flow Builder, admins can pick the object type when they add the component to a screen.

To enable multiple objects on a component, declare a generic type in the component's configuration file using the `propertyType` subtag. Properties that reference the generic type then accept the concrete object type the admin selects at flow design time.

## Declare a Generic Type

In the component's `.js-meta.xml` file, add a `propertyType` subtag inside the `targetConfig` for `lightning__FlowScreen`. The `propertyType` tag declares the named type that `property` tags can reference.

| Attribute     | Required | Description                                                                                                                                        |
| ------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`        | Yes      | The identifier for the generic type. Use this name, wrapped in curly braces, as the `type` value of any property that should use the generic type. |
| `extends`     | Yes      | The base type the generic type extends. Must be `SObject`. Generic Object is not supported.                                                        |
| `label`       | No       | The label for the type in the Flow Builder **Object Type** field. Defaults to the `name` value if omitted.                                         |
| `description` | No       | The description shown in the Flow Builder **Object Type** field for this type. Use it to help admins understand what kind of object to select.     |

```xml
<!-- dataTable.js-meta.xml -->
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>68.0</apiVersion>
  <isExposed>true</isExposed>
  <targets>
    <target>lightning__FlowScreen</target>
  </targets>
  <targetConfigs>
    <targetConfig targets="lightning__FlowScreen">
      <propertyType
        name="T"
        extends="SObject"
        label="Object"
        description="Select the object whose records you want to display in this table."
      />
      <property name="records" type="{T[]}" label="Records" />
    </targetConfig>
  </targetConfigs>
</LightningComponentBundle>
```

## Reference the Generic Type in Properties

In the same `targetConfig`, reference the generic type by name in curly braces as the `type` value of any `property` subtag. Use `{T}` for a single sObject and `{T[]}` for a collection.

```xml
<!-- Single record -->
<property name="selectedRecord" type="{T}" label="Selected Record" />

<!-- Collection of records -->
<property name="records" type="{T[]}" label="Records" />
```

In the component's JavaScript file, declare matching `@api` properties.

```javascript
// dataTable.js
import { LightningElement, api } from "lwc";

export default class DataTable extends LightningElement {
  @api records = [];
}
```

## Share a Generic Type Across Multiple Properties

If you declare multiple properties that all use the same `propertyType`, the admin maps the type once and all properties share the same concrete object. For example, a component that accepts both an input record and produces an output record can use the same type for both.

```xml
<!-- dataTable.js-meta.xml (excerpt) -->
<propertyType
  name="T"
  extends="SObject"
  label="Object"
  description="Select the object for this component."
/>
<property name="inputRecord"  type="{T}" role="inputOnly"  label="Input Record" />
<property name="outputRecord" type="{T}" role="outputOnly" label="Output Record" />
```

Because both properties reference the same `propertyType`, the admin selects the object only once. All properties that reference `{T}` remain in sync. This is an advantage over using Apex generic sObjects in flows, where each parameter must be mapped to a concrete object independently.

## Add the Component to a Flow Screen in Flow Builder

1. Open your screen flow in Flow Builder.
2. On a screen element, add the generic-type component.
3. In the component's property panel, locate the **Object Type** control. Select the sObject that this instance of the component should work with.
4. After you select the object, the component's properties that reference the generic type update to accept values of the selected type. Map each property to the appropriate flow variable.

## Custom Property Editors for Advanced Type Mapping

For most use cases, Flow Builder's built-in **Object Type** control is sufficient. For a more customized type-mapping experience, build a custom property editor and register it using the `configurationEditor` attribute on the `targetConfig` tag. For example, you can restrict which objects the admin can select, or show additional context alongside the picker.

For a complete example, see [Generic SObject Input for Screen Components](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-custom-property-editor-sobject-lwc-example.md).

**See Also**

- [Configure a Component for Flow Screens](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-flow-screens.md)
- [Control Navigation in Flow Screen Components](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-screen-navigate.md)
- [Display Flow Stages in a Flow Screen Component](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-screen-stages.md)
- [Generic SObject Input for Screen Components](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-custom-property-editor-sobject-lwc-example.md)
- [Runtime Considerations for Flow Screen Components](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-runtime-considerations.md)
