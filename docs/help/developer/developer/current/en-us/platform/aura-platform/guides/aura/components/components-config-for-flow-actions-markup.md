---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9376862ef10cf7adad997ec7bc1415a4ba1ddd25c15096556a22655beb4cc864
title: Configure the Component Markup and Design Resource for a Flow Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-config-for-flow-actions-markup.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-flow-actions-markup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f73a0fbcb7234b079718577d8f872cc21389661ea47ce2c229b0fea0efd7f069
products:
  - Salesforce Platform
---

# Configure the Component Markup and Design Resource for a Flow Action

Make your custom Aura components available as flow local actions by implementing the `lightning:availableForFlowActions` interface.

**tip:** We recommend that you omit markup from local actions. Local actions tend to execute quickly, and any markup you add to them will likely disappear before the user can make sense of it. If you want to display something to users, check out [Customize Flow Screens Using Aura Components](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-flow-screens-intro.md) instead.

Here’s sample code for a simple “Hello World” component that sets a couple of attributes.

```nolang
<aura:component implements="lightning:availableForFlowActions" access="global">
   <aura:attribute name="greeting" type="String" access="global" />
   <aura:attribute name="subject" type="String" access="global" />
</aura:component>
```

**note:** Mark your resources, such as a component, with `access="global"` to make the resource usable outside of your own org. For example, you want a component to be usable in an installed package or by a Lightning App Builder user or an Experience Builder user in another org.

To make an attribute’s value customizable in Flow Builder, add it to the component's design resource. That way, flow admins can pass values between that attribute and the flow when they configure the corresponding Core Action element.

With this sample design resource, flow admins can customize the values for the “Hello World” component’s attributes.

```nolang
<design:component>
   <design:attribute name="greeting" label="Greeting" />
   <design:attribute name="subject" label="Subject" />
</design:component>
```

A design resource describes the design-time behavior of a Lightning component—information that visual tools require to allow adding the component to a page or app. Adding this resource is similar to adding it for the Lightning App Builder.

When admins reference this component in a flow, they can pass data between the flow and the Aura component. Use the Set Input Values tab to set an attribute using values from the flow. Use the Store Output Values tab to store an attribute’s value in a flow variable.

**See Also**  


-   [*Component Library*: lightning:availableForFlowActions Interface](https://developer.salesforce.com/docs/component-library/bundle/lightning:availableForFlowActions/documentation)

-   [Configure the Client-Side Controller for a Flow Local Action](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-flow-actions-controller.md)

