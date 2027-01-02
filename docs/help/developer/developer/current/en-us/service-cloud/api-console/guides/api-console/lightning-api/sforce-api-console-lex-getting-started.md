---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fba9562690d4307200d296aa59cd617955984c936872eefc7f2e66c647115f08
title: Lightning Console API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/sforce-api-console-lex-getting-started.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lex-getting-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1dd3bda212a7e0ad44fbe46c035d9f0df340d2fe29da2ade1aca86e0b1b16dc0
products:
  - Service Cloud
---

# Lightning Console API

Lightning console apps allow users to quickly find the information they need, and make edits while viewing multiple records on one screen. The Lightning Console JavaScript API gives you programmatic access to Lightning console apps, so you can fully integrate Lightning console apps with Aura components and Lightning web components while extending them to meet your business needs.

|Required Editions|
|-----------------|
|Available in: Lightning Experience|
|Available in: **Essentials**, **Professional**, **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions Lightning console apps are available for an extra cost to users with Salesforce Platform user licenses for certain products. Some restrictions apply. For pricing details, contact your Salesforce account executive.|

The Lightning Console JavaScript API includes three libraries, the navigation item API, the utility bar API, and the workspace API.

-   The navigation item API provides methods that can be used from Aura components to interact with the console’s navigation menu. This API is used in Lightning console apps only.
-   The utility bar API provides methods that can be used from Aura components and Lightning web components in the utility bar to open, resize, or minimize a utility. This API is used in Lightning apps with standard or console navigation.
-   The workspace API provides methods for Aura components and Lightning web components for opening, closing, and getting information about workspace tabs and subtabs. This API is used in Lightning console apps only.



For a full list of methods in each API, see [Methods for Lightning Console JavaScript API](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-lightning.md).



You can build Lightning components using two programming models: the Lightning Web Components model and Aura Components model. Although both models can coexist and interoperate on a page, we recommend that you build your apps with Lightning Web Components, which use HTML and modern JavaScript.

**note:** Only the utility bar and workspace APIs are currently supported for Lightning web components.

-   **[How are the Classic and Lightning Console APIs Different?](https://developer.salesforce.com/docs/service/api-console/sforce-api-console-js-lightning-ui-matters.md)**  


    The user interface of your org dictates which development tools you can use with the Salesforce console.

-   **[Lightning Console JavaScript API](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-js-getting-started.md)**  


    Lightning console apps allow users to quickly find the information they need, and make edits while viewing multiple records on one screen. The Lightning Console JavaScript API gives you programmatic access to Lightning console apps, so you can fully integrate Lightning console apps with Aura components and Lightning web components while extending them to meet your business needs.


