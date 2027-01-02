---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5ac4f10069c48162bd0e8c489805f375056dda0f6ce34974d6cfd746f4be09b
title: Apex Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/ls-apex-reference.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-apex-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9694f074dc685ad81e8d7ced59e8201a2350dc1dcabdc355e76ccc779b0bb828
products:
  - Life Sciences
---

# Apex Reference

This Apex reference goes into detail about the built-in Apex classes, interfaces, methods, or enums for Life Sciences Cloud.

For Apex-related objects and SOAP API calls, see [Objects and SOAP API Calls and Headers for Apex](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/soap-apex.htm) in the *SOAP API Developer Guide*.

**note:** When you write triggers on `ContentDocument` and `ContentDocumentLink`, exclude execution for the `CloudIntegrationUser` user type.

-   **[ActivityPlanToTerritories(activityPlanId, territoryIds)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-reference/apex-activityplantoterritories-activityplantoterritories.md)**  


    Creates an instance of the ActivityPlanToTerritories class to pair a source activity plan with territory IDs.

-   **[ExternalCustomSearchCalloutService](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-reference/apex-externalcustomsearchcalloutservice.md)**  


    Connects Search Before Create to an external system to search for and download provider records.

-   **[embeddedai Namespace](https://developer.salesforce.com/docs/health-cloud-dev-guide/guides/apex/reference/ns-embeddedai/apex-namespace-embeddedai.md)**  


    The `embeddedai` namespace provides classes and methods to manage and represent records and data in Apex to support embedded AI features.

-   **[ConnectApi Namespace](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-reference/apex-classes-connect-api.md)**  


    The `ConnectApi` namespace (also called Connect in Apex) provides classes for accessing the same data available in Connect REST API. Use Connect in Apex to create custom experiences in Salesforce.


