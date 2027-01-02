---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98483f362aa0bd48748e9b2c59bb42268b3bc44b083d7584ab28c7b41fff552f
title: Lightning Quick Action Without Header
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/force/lightningQuickActionWithoutHeader/force-lightning-quick-action-without-header.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/force-lightning-quick-action-without-header.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f5688069dc85f4528606d31c48a17f5407598750efe9972e455ef605c5b02c1
products:
  - Salesforce Platform
---
# Lightning Quick Action Without Header

**`force:lightningQuickActionWithoutHeader`**

Indicates that a component can be used as a custom action.

**For Use In**

Lightning Experience, Salesforce Mobile App


**Develop**


Add the `force:lightningQuickActionWithoutHeader` interface to an Aura component to allow it to be used as a custom action in Lightning Experience or the Salesforce mobile app. You can use these components as object-specific or global actions in both Lightning Experience and the Salesforce mobile app.

When used as actions, components that implement the `force:lightningQuickActionWithoutHeader` interface display in a panel without additional controls. The component should provide a complete user interface for the action. If you implement `force:lightningQuickActionWithoutHeader`, you can’t implement `force:lightningQuickAction` within the same component.

This interface is a marker interface. A marker interface is a signal to the component’s container to add the interface’s behavior to the component. You don’t need to implement any specific methods or attributes in your component, you simply add the interface name to the component’s `implements` attribute.

## Example

```
<!--quickAdd.cmp-->
<aura:component implements="force:lightningQuickActionWithoutHeader">

    <!-- Very simple addition -->

    <lightning:input type="number" name="myNumber" aura:id="num1" label="Number 1"/> +
    <lightning:input type="number" name="myNumber" aura:id="num2" label="Number 2"/>

    <br/>
    <lightning:button label="Add" onclick="{!c.clickAdd}"/>

</aura:component>
```

For more information, and an example including controller code, see [Configure Components for Custom Actions](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_using_lex_s1_config_action.htm).



**Specifications**


![No specifications to show](https://developer.salesforce.com/media/no-specs.png)



