---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4acee6991d297f03d97ef7e2f537aae1f663d0a0d967b407b26b5dbbe31d20f4
title: Lightning Console JavaScript API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/sforce-api-console-js-getting-started.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-js-getting-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1711aff497fc3bbeb056dd4b61997f50d313740fa18a638a255056ebd0fe956f
products:
  - Service Cloud
---

# Lightning Console JavaScript API

Lightning console apps allow users to quickly find the information they need, and make edits while viewing multiple records on one screen. The Lightning Console JavaScript API gives you programmatic access to Lightning console apps, so you can fully integrate Lightning console apps with Aura components and Lightning web components while extending them to meet your business needs.

|Required Editions|
|-----------------|
|Available in: Lightning Experience|
|Available in: **Essentials**, **Professional**, **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions Lightning console apps are available for an extra cost to users with Salesforce Platform user licenses for certain products. Some restrictions apply. For pricing details, contact your Salesforce account executive.|

The Lightning Console JavaScript API includes three libraries: the navigation item API, the utility bar API, and the workspace API.

-   The navigation item API provides methods that can be used from Aura components to interact with the console’s navigation menu. This API is used in Lightning console apps only.
-   The utility bar API provides methods that can be used from Aura components and Lightning web components in the utility bar to open, resize, or minimize a utility. This API is used in Lightning apps with standard or console navigation.
-   The workspace API provides methods for Aura components and Lightning web components for opening, closing, and getting information about workspace tabs and subtabs. This API is used in Lightning console apps only.



For a full list of methods in each API, see [Methods for Lightning Console JavaScript API](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-lightning.md).



You can build Lightning components using two programming models: the Lightning Web Components model and Aura Components model. Although both models can coexist and interoperate on a page, we recommend that you build your apps with Lightning Web Components, which use HTML and modern JavaScript.

**note:** Only the utility bar and workspace APIs are currently supported for Lightning web components.

-   **[Lightning Console JavaScript API Syntax](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-js-lightning-syntax.md)**  


    Use Lightning Console JavaScript API methods in the JavaScript file of a Lightning web component or in the JavaScript controller of an Aura component.

-   **[Using Background Utility Items](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-js-lightning-background-utility-item.md)**  


    Implement the `lightning:backgroundUtilityItem` interface to create a component that fires and responds to events without rendering in the utility bar.

-   **[Using Pop-Out Utilities](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-utility-popout.md)**  


    Utilities that support pop-out can be “popped out” of the utility bar and into their own separate child windows.

-   **[Using Events with the Lightning Console JavaScript API](https://developer.salesforce.com/docs/service/api-console/sforce-api-console-js-events.md)**  


    The Lightning framework uses event-driven programming, which allows you to create handlers to respond to interface events as they occur. The Lightning Console JavaScript API provides several events specific to Lightning console apps.

-   **[Use Page Context in the Utility Bar API](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-js-lightning-utility-bar-page-context.md)**  


    In both Lightning console apps and standard navigation apps, utilities can respond to the context of the current page. For a Lightning web component, use the `CurrentPageReference` wire adapter. For an Aura component, specify `implements="force:hasRecordId"` to access the `recordId` of the record a user is viewing.

-   **[Using Page References to Open Console Workspace Tabs and Subtabs](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-open-pagereference.md)**  


    You can navigate to different page types, including a URL addressable custom component. To make a custom component URL addressable using LWC, use the `lightning__UrlAddressable` target. To make an Aura component URL addressable, implement the `lightning:isUrlAddressable` interface on your custom component.

-   **[Debugging](https://developer.salesforce.com/docs/service/api-console/sforce-api-console-js-best-practices.md)**  


    Use your browser’s console and JavaScript error messages to debug Lightning pages built with the Lightning Console JavaScript API. Here are several recommendations on debugging your Lightning Console API code.

-   **[Methods for Lightning Console JavaScript API](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-lightning.md)**  


    If your org is using Lightning Experience, use Lightning Console JavaScript API methods.

-   **[Events for](https://developer.salesforce.com/docs/service/api-console/guide/events/sforce-api-console-events-lightning.md)**  


    Use events and handlers in your Aura components and controllers to respond to events like workspace tabs opening, closing, or gaining focus. In Lightning web components, subscribe to Aura application events using their corresponding Lightning message channels.


**See Also**  


-   [Methods for Lightning Console JavaScript API](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-lightning.md)

