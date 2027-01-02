---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f97a03bd1cc5ad787beef3523e8341f168daf32c50226af5db01f07225e38c9
title: Configure Components for Lightning Pages and the Lightning App Builder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-config-for-app-builder.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-app-builder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccaac4e196c405c71bbcac2dfc8a65e49877926511e8a0f19f4d95ddd53cc329
products:
  - Salesforce Platform
---

# Configure Components for Lightning Pages and the Lightning App Builder

There are a few steps to take before you can use your custom Aura components in either Lightning pages or the Lightning App Builder.

## 1. Add a New Interface to Your Component

To appear in the Lightning App Builder or on a Lightning page, a component must implement one of these interfaces.

| Interface                               | Description                                                                                                                           |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `flexipage:availableForAllPageTypes`    | Makes your component available for record pages and any other type of page, including a Lightning app’s utility bar.                  |
| `flexipage:availableForRecordHome`      | If your component is designed for record pages only, implement this interface instead of `flexipage:availableForAllPageTypes`.        |
| `clients:availableForMailAppAppPage`    | Enables your component to appear on a Mail App Lightning page in the Lightning App Builder and in the Outlook and Gmail integrations. |
| `lightning:availableForForecastingPage` | Makes your component available for the forecasts page in Lightning.                                                                   |

Here’s the sample code for a simple “Hello World” component.



```nolang
<aura:component implements="flexipage:availableForAllPageTypes" access="global">
    <aura:attribute name="greeting" type="String" default="Hello" access="global" />
    <aura:attribute name="subject" type="String" default="World" access="global" />

    <div style="box">
      <span class="greeting">{!v.greeting}</span>, {!v.subject}!
    </div>
</aura:component>
```

**note:** Mark your resources, such as a component, with `access="global"` to make the resource usable outside of your own org. For example, if you want a component to be usable in an installed package or by a Lightning App Builder user or an Experience Builder user in another org.

## 2. Add a Design Resource to Your Component Bundle

Use a design resource to control which attributes are exposed to builder tools like the Lightning App Builder, Experience Builder, or Flow Builder. A design resource lives in the same folder as your .cmp resource, and describes the design-time behavior of the Aura component—information that visual tools need to display the component in a page or app.

For example, if you want to restrict a component to one or more objects, set a default value on an attribute, or make an Aura component attribute available for administrators to edit in the Lightning App Builder, you need a design resource in your component bundle.

Here’s the design resource that goes in the bundle with the “Hello World” component.



```nolang
<design:component label="Hello World">
    <design:attribute name="subject" label="Subject" description="Name of the person you want to greet" />
    <design:attribute name="greeting" label="Greeting" />
</design:component>
```

Design resources must be named _componentName_`.design`.

## Optional: Add an SVG Resource to Your Component Bundle

You can use an SVG resource to define a custom icon for your component when it appears in the Lightning App Builder’s component pane. Include it in the component bundle.

Here’s a simple red circle SVG resource to go with the “Hello World” component.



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

SVG resources must be named _componentName_`.svg`.

## Optional: Add an AI Component Description to the Design Resource

Add an AI-related description to your component to make it accessible to [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm). The Setup agent can analyze and recommend custom components when creating a new Lightning page as a result of a user utterance. For the Setup agent to analyze if your custom component fits the requirements outlined in the user’s utterance, the component must contain an AI-related description of what it does as well as AI descriptions of its attributes.

See [Aura Component Bundle Design Resources](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder_design_files.htm) for more information.

**See Also**

- [Aura Component Bundle Design Resources](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-app-builder-design-files.md)
- [Tips and Considerations for Configuring Components for Lightning Pages and the Lightning App Builder](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-app-builder-tips.md)
- [Component Bundles](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-bundle.md)
