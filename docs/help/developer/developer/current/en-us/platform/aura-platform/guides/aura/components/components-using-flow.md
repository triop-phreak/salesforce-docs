---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16524ae566213c863f7e1aa0b68bb1244b2c51bdcc028328ab40fcded853d8e2
title: Use Aura Components with Flows
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-using-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3aed03d58603828e6fcf8844a242889c8db64c2e383703343accc335f636480
products:
  - Salesforce Platform
---

# Use Aura Components with Flows

Customize the look-and-feel and functionality of your flows by adding Lightning components to them. Or wrap a flow in an Aura component to configure the flow at runtime, such as to control how a paused flow is resumed.

-   **[Considerations for Configuring Components for Flows](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-flow-screens-tips.md)**  


    Before you configure an Aura component for a flow, determine whether it should be available in flow screens or as flow actions and understand how to map data types between a flow and an Aura component. Then review some considerations for defining attributes and how components behave in flows at runtime.

-   **[Customize Flow Screens Using Aura Components](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-flow-screens-intro.md)**  


    To customize the look and feel of your flow screen, build a custom Aura component. Configure the component and its design resource so that they’re compatible with flow screens. Then in Flow Builder, add a screen component to the screen.

-   **[Create Flow Local Actions Using Aura Components](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-flow-actions.md)**  


    To execute client-side logic in your flow, build or modify custom Aura components to use as local actions in flows. For example, get data from third-party systems without going through the Salesforce server, or open a URL in another browser tab. Once you configure the Aura component’s markup, client-side controller, and design resource, it’s available in Flow Builder as a Core Action element.

-   **[Embed a Flow in a Custom Aura Component](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-flow-cmp.md)**  


    Once you embed a flow in an Aura component, use JavaScript and Apex code to configure the flow at run time. For example, pass values into the flow or to control what happens when the flow finishes. `lightning:flow` supports only screen flows and autolaunched flows.

-   **[Display Flow Stages with an Aura Component](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-flow-stages.md)**  


    If you’ve added stages to your flow, display them to flow users with an Aura component, such as `lightning:progressindicator`.


