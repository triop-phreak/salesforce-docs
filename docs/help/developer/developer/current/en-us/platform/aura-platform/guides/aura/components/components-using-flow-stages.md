---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3da49a3c910dc48f86f6e8075f806e77219a38d481f233cd1ae69fe20354d930
title: Display Flow Stages with an Aura Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-using-flow-stages.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-flow-stages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b39ca0032e2f57fc14149d32351012761e1951f3a356f282eb71f2db4f74814b
products:
  - Salesforce Platform
---

# Display Flow Stages with an Aura Component

If you’ve added stages to your flow, display them to flow users with an Aura component, such as `lightning:progressindicator`.

To add a progress indicator component to your flow, you have two options:

-   Wrap the progress indicator with a `lightning:flow` component in a parent component.

    ```nolang
    <aura:component>
       <lightning:progressindicator/>
       <lightning:flow/>
    </aura:component>
    ```

-   Add the progress indicator to your flow screen directly, by using a screen component.

-   **[Display Flow Stages by Wrapping a Progress Indicator](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-flow-stages-wrapper.md)**  


    If you’re tracking stages in your flow, display them at runtime by creating a custom component that wraps a progress indicator with the `lightning:flow` component. Use the progress indicator to display the flow’s active stages and current stage, and use the `lightning:flow` component to display the flow’s screens. To pass the flow’s active stages and current stage to the progress indicator, use the `lightning:flow` component's `onstatuschange` action.

-   **[Display Flow Stages with a Progress Indicator on the Flow Screen](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-flow-screens-stages.md)**  


    If you track stages in your flow, display them at runtime by adding a custom component to the flow’s screens. Create a progress indicator component that displays the flow’s active stages and current stage, and make sure that it’s available for flow screens. When you add the component to each flow screen, pass the `$Flow.ActiveStages` and `$Flow.CurrentStage` global variables into the component’s attributes.


**See Also**  


-   [*Salesforce Help:* Show Users Progress Through a Flow with Stages](https://help.salesforce.com/articleView?id=flow_build_stages.htm)
-   [Display Flow Stages with a Progress Indicator on the Flow Screen](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-flow-screens-stages.md)

