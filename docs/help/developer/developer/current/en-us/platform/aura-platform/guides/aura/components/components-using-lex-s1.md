---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 090758a168827e212ed275b50556bd74225a86e3906da2be0b0e8c7e129cc5b4
title: Use Aura Components in Lightning Experience and the Salesforce Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-using-lex-s1.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79770ab3721dc187468c65c469d7d3e5cdaf2a7b6b3f9d397f2ed2dd7f328e02
products:
  - Salesforce Platform
---

# Use Aura Components in Lightning Experience and the Salesforce Mobile App

Customize and extend Lightning Experience and the Salesforce mobile app with Aura components. Launch components from tabs, apps, and actions.

-   **[Configure Components for Custom Tabs](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-config-tab.md)**  


    Add the `force:appHostable` interface to an Aura component to allow it to be used as a custom tab in Lightning Experience, the Salesforce mobile app, and Salesforce mobile web.

-   **[Add Aura Components as Custom Tabs in a Lightning Experience App](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-tab.md)**  


    Make your Aura components available for Lightning Experience users on desktop and in the Salesforce mobile app by displaying them in a custom tab in a Lightning Experience app.

-   **[Configure Components for Custom Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-config-action.md)**  


    Add the `force:lightningQuickAction` or `force:lightningQuickActionWithoutHeader` interface to an Aura component to enable it to be used as a custom action in Lightning Experience or the Salesforce mobile app. You can use components that implement one of these interfaces as object-specific or global actions in both Lightning Experience and the Salesforce mobile app.

-   **[Configure Components for Record-Specific Actions](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-config-action-recordid.md)**  


    Add the `force:hasRecordId` interface to an Aura component to enable the component to be assigned the ID of the current record. The current record ID is useful if the component is used on a Lightning record page, as an object-specific custom action or action override in Lightning Experience or the Salesforce app, and so on.

-   **[Create an Email as a Quick Action](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-email-quick-actions.md)**  


    In a custom component, create a button to launch the email composer with pre-populated content. To launch a record create a page with pre-populated field values, use the `lightning:pageReferenceUtils` and `lightning:navigation` components together.

-   **[Override Standard Actions with Aura Components](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-action-overrides.md)**  


    Add the `lightning:actionOverride` interface to an Aura component to enable the component to be used to override a standard action on an object. You can override standard actions on most standard and all custom components. Overriding standard actions allows you to customize your org using Lightning components, including completely customizing the way you view, create, and edit records.


