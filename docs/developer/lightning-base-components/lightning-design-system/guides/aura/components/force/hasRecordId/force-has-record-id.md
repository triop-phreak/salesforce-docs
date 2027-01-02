---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a8ae225217b89e6a61ef01e4a70f6bcd30f9fa55e25e77b64c2ff1c1a937ca9
title: Has Record Id
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/force/hasRecordId/force-has-record-id.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-has-record-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14e3223009311447f971776f583229c2d743b3bd723315e3f923ccba47395a36
products:
  - Salesforce Platform
---
# Has Record Id

**`force:hasRecordId`**

Indicates that a component takes a record (SObject) as an attribute.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


Add the `force:hasRecordId` interface to an Aura component to enable the component to be assigned the ID of the current record. The current record ID is useful if the component is used on a Lightning record page, as an object-specific custom action or action override in Lightning Experience or the Salesforce mobile app, and so on. This interface has no effect except when used within Lightning Experience, the Salesforce mobile app, and Aura-based Experience Builder sites.

This interface is a marker interface. A marker interface is a signal to the component’s container to add the interface’s behavior to the component. You don’t need to implement any specific methods or attributes in your component, you simply add the interface name to the component’s `implements` attribute.

The `force:hasRecordId` interface does two things to a component that implements it.

- It adds an attribute named recordId to your component. This attribute is of type String, and its value is an 18-character Salesforce record ID, for example: 001xx000003DGSWAA4. If you added it yourself, the attribute definition would look like the following markup:

```xml
<aura:attribute name="recordId" type="String" />
```

**note:** If your component implements `force:hasRecordId`, you don’t need to add a `recordId` attribute to the component yourself. If you do add it, don’t change the access level or type of the attribute or the component will cause a runtime error.

- When your component is invoked in a record context in Lightning Experience or the Salesforce mobile app, the `recordId` is set to the ID of the record being viewed.

The `recordId` attribute is set only when you place or invoke the component in an explicit record context. For example, when you place the component directly on a record page layout, or invoke it as an object-specific action from a record page or object home. In all other cases, such as when you invoke the component as a global action, or create the component programmatically inside another component, `recordId` isn’t set, and your component shouldn’t depend on it. These unsupported contexts include a few contexts that might seem like they should have access to the current record. Examples of these other contexts include the following:

- Invoking the component from a global action (even when you’re on a record page)
- Invoking the component from header or footer navigation in an Experience Builder site (even if the page shows a record)

`force:hasRecordId` and `force:hasSObjectName` are unsupported in these contexts. While the marker interfaces still add the relevant attribute to the component, accessing either attribute generally returns `null` or `undefined`.

## Example

This example shows the markup required to add the `force:hasRecordId` interface to an Aura component.

```xml
<aura:component implements="force:lightningQuickAction,force:hasRecordId">

    <!-- ... -->

</aura:component>
```

The component’s controller can access the ID of the current record from the `recordId` attribute, using `component.get("v.recordId")`. The `recordId` attribute is automatically added to the component by the `force:hasRecordId` interface.

For more information, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder_intro.htm).



**Specifications**

## Attributes

| Name       | Description   | Type   | Default | Required |
| ---------- | ------------- | ------ | ------- | -------- |
| `recordId` | The record ID | string |         |          |


