---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cee51fa3e5732c506bba97ad141855240b6dd471f7a8fafb2285e50f5c9d4ac8
title: Configure Drag-and-Drop Aura Components for Experience Builder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/components-config-for-builder.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/components-config-for-builder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78d2009c4c5021aa1e6bb5e66bd32801956df63da698005382126ef92e57858e
products:
  - Experiences
---

# Configure Drag-and-Drop Aura Components for Experience Builder

Before you can use a custom Aura component in Experience Builder, there a few configuration steps to take.

## 1. Add an Interface to Your Component

To appear as a drag-and-drop component in Experience Builder, a component must implement the `forceCommunity:availableForAllPageTypes` interface.

After you create the Aura component, it appears in the Components panel of all Aura sites in your org.

![Components panel](https://developer.salesforce.com/media/communities-dev/components_panel.png)

Here’s the sample code for a simple “Hello World” component. A component must be named _componentName_.cmp.

**note:** To make a resource, such as a component, usable outside of your own org, mark it with `access="global"`. For example, use `access="global"` if you want a component to be usable in an installed package or by a Experience Builder user in another org.


```nolang
<aura:component implements="forceCommunity:availableForAllPageTypes" access="global">
    <aura:attribute name="greeting" type="String" default="Hello" access="global" />
    <aura:attribute name="subject" type="String" default="World" access="global" />

    <div>{!v.greeting}, {!v.subject}!</div>
</aura:component>
```

**note:** When you add custom components to your site, they can bypass the object- and field-level security (FLS) you set for the guest user profile. Lightning components don’t automatically enforce [CRUD and FLS ](https://developer.salesforce.com/page/Enforcing_CRUD_and_FLS)when referencing objects or retrieving the objects from an Apex controller. This means that the framework continues to display records and fields for which users don’t have CRUD permissions and FLS visibility. You must manually enforce CRUD and FLS in your Apex controllers.

## 2. Add a Design Resource to Your Component Bundle

A [design resource](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-basics-designresource.md#expose-component-attributes-in-experience-builder) controls which component attributes are exposed in Experience Builder. The design resource lives in the same folder as your .cmp resource, and describes the design-time behavior of the Aura component—information that visual tools need to display the component in a page or app.

For example, to set a default value for an attribute, or make a Aura component attribute available for administrators to edit in Experience Builder, your component bundle needs a design resource.

Here’s the design resource that goes in the bundle with the “Hello World” component. A design resource must be named _componentName_.design.


```nolang
<design:component label="Hello World">
    <design:attribute name="greeting" label="Greeting" />
    <design:attribute name="subject" label="Subject" description="Name of the person you want to greet" />
</design:component>
```

## Optional. Add an SVG Resource to Your Component Bundle

To define a custom icon for your component, add an SVG resource to the component bundle. The icon appears next to the component in the Experience Builder Components panel.

If you don’t include an SVG resource, the system uses a default icon (![Default component icon](https://developer.salesforce.com/media/communities-dev/components_icon.png)).

Here’s a simple red circle SVG resource to go with the “Hello World” component. An SVG resource must be named _componentName_.svg.


```xml
<?xml version="1.0"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
 
<svg xmlns="http://www.w3.org/2000/svg"
     width="400" height="400">
  <circle cx="100" cy="100" r="50" stroke="black"
    stroke-width="5" fill="red" />
</svg>
```

## Optional. Add a CSS Resource to Your Component Bundle

To style your custom component, add a CSS resource to the component bundle.

Here’s the CSS for a simple class to go with the “Hello World” component. A CSS resource must be named _componentName_.css.


```nolang
.THIS .greeting {
    color: #ffe4e1;
    font-size: 20px;
}
```

After you create the class, apply it to your component.


```nolang
<aura:component implements="forceCommunity:availableForAllPageTypes" access="global">
    <aura:attribute name="greeting" type="String" default="Hello" access="global" />
    <aura:attribute name="subject" type="String" default="World" access="global" />

    <div class="greeting">{!v.greeting}, {!v.subject}!</div>
</aura:component>
```

**See Also**  


-   [*Lightning Aura Components Developer Guide*: Browser Support for Aura Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/intro_browsers.htm)

