---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39e9f27721e19002d43cc327019b146223d4d5815cec5efda7db405238bc6a5a
title: Visualforce Components and Features to Avoid in the Salesforce Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-components-to-avoid.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-components-to-avoid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0721780182a285815b7d8255baeee3d25073fd1c11c18796afd701196da46138
products:
  - Salesforce Platform
---

# Visualforce Components and Features to Avoid in the Salesforce Mobile App

Most core Visualforce components (those components in the `apex` namespace) function normally within the Salesforce mobile app. Unfortunately, that doesn’t mean they’re optimized for mobile, or that every feature works with the app. You can improve the mobile user experience of your Visualforce pages by following some straightforward rules.

In general, avoid structural components, like `<apex:pageBlock>` and child components, and other components that mimic the Salesforce look and feel, such as `<apex:pageBlockTable>`. If you must use these components, set them to one column, using `<apex:pageBlockSection columns="1">`, instead of the default of two columns.

Avoid wide, non-wrapping components, especially `<apex:detail>`, `<apex:enhancedList>`, `<apex:listViews>`, and `<apex:relatedList>`, which are all unsupported. Keep device width in mind when creating tables with `<apex:dataTable>`.

Avoid using `<apex:inlineEditSupport>`. Inline editing is a user interface pattern that works well for mouse-based desktop apps, but it’s difficult to use on a touch-based device, especially on phones where the screen is small.

Using `<apex:inputField>` is fine for fields that display as a basic input field, like text, email, and phone numbers, but avoid using it for field types that use an input widget, such as date and lookup fields.

Don’t use `<apex:scontrol>`. sControls aren’t supported anywhere in the Salesforce mobile app.

PDF rendering, by setting `renderAs="PDF"` on `<apex:page>`, isn’t supported for pages in the Salesforce mobile app.

-   **[Unsupported Visualforce Components](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-components-unsupported.md)**  


    Here’s a list of Visualforce components that aren’t supported in the Salesforce mobile app, and shouldn’t be used in Visualforce pages that will be used with the Salesforce mobile app.


