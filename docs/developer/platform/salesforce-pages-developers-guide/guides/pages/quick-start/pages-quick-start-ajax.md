---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c7e6d0c43eb5cebe00de0b19e4891b5882f26a36598e9bde407010fb989d5f6
title: Use Ajax in a Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/quick-start/pages-quick-start-ajax.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-quick-start-ajax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 682735237d03ca234f84ebfcaf33479f846bb91ac65bc5c1a4fa384a26dcedac
products:
  - Salesforce Platform
---

# Use Ajax in a Page

Some Visualforce components are Ajax aware. With these components, you can add Ajax behaviors to a page without writing any JavaScript.

-   **[Implement Partial Page Updates with Command Links and Buttons](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-quick-start-ajax-partial-page-updates.md)**  


    One of the most widely used Ajax behaviors is a partial page update, in which only a specific portion of a page updates following some user action, rather than a reload of the entire page. The simplest way to implement a partial page update is to use the `reRender` attribute on an `<apex:commandLink>` or `<apex:commandButton>` tag. When a user clicks the button or link, only the identified component and all of its child components refresh.

-   **[Provide Status for Asynchronous Operations](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-quick-start-ajax-async-status.md)**  


    Ajax behaviors, such as partial page updates, are asynchronous events that occur in the background while a user continues to work. With the `<apex:actionStatus>` component, you can display status messages that alert the user of any background activity currently in progress.

-   **[Apply Ajax Behavior to Events on Any Component](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-quick-start-ajax-partial-page-update-any-component.md)**  


    Implement a partial page update without using command links or buttons. For example, a user can hover over a component to trigger the update.


