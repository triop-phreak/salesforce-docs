---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6610236b08cd791a9ad053e25e404836f4728e0e7077f0fcbf0d29bee6a117c
title: Dynamic Revenue Orchestrator Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/dynamic-revenue-orchestrator-std-objects-parent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-std-objects-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74c3fc9d62be9a47a314b3e276da541a02dd150a25911f5010b166f104a9cc73
products:
  - Revenue Cloud
---

# Dynamic Revenue Orchestrator Standard Objects

The Dynamic Revenue Orchestrator data model provides objects and fields to manage details of a product’s fulfillment.

-   **[AssetFulfillmentDecomp](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-assetfulfillmentdecomp.md)**  


    Represents the relationship between an ordered asset and its corresponding fulfillment asset. This object is available in API version 62.0 and later.

-   **[FulfillmentAsset](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentasset.md)**  


    Represents an instance of a technical product used to provide a customer asset. This object is available in API version 61.0 and later.

-   **[FulfillmentAssetAttribute](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentassetattribute.md)**  


    Represents an attribute of a fulfillment asset. This object is available in API version 61.0 and later.

-   **[FulfillmentAssetRelationship](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentassetrelationship.md)**  


    Represents a relationship between two fulfillment assets. This object is available in API version 61.0 and later.

-   **[FulfillmentAssetStatePeriod](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentassetstateperiod.md)**  


    Represents the period during which the fulfillment asset configuration is applicable. This object is available in API version 67.0 and later.

-   **[FulfmtAssetStatePeriodAttr](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentassetstateperiodattribute.md)**  


    Represents the key-value pair of a fulfillment asset attribute applicable during a specific asset state period. This object is available in API version 67.0 and later.

-   **[FulfillmentFalloutRule](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentfalloutrule.md)**  


    Represents the fulfillment fallout handling rule. This object is available in API version 61.0 and later.

-   **[FulfillmentLineAttribute](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentlineattribute.md)**  


    Represents an attribute of a fulfillment order line. This object is available in API version 61.0 and later.

-   **[FulfillmentLineRel](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentlinerel.md)**  


    Represents a relationship between two fulfillment order lines. This object is available in API version 61.0 and later.

-   **[FulfillmentLineSourceRel](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentlinesourcerel.md)**  


    Represents the relationship between a fulfillment order line and its decomposition source. This object is available in API version 61.0 and later.

-   **[FulfillmentPlan](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentplan.md)**  


    Represents a set of steps to be created to fulfill the order. This object is available in API version 61.0 and later.

-   **[FulfillmentStep](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentstep.md)**  


    Represents a task that's required to perform a certain action as part of order fulfillment. This task can be manual or automated. This object is available in API version 61.0 and later.

-   **[FulfillmentStepDefinition](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentstepdefinition.md)**  


    Represents a definition of a step that must be executed during fulfillment orchestration. This object is available in API version 61.0 and later.

-   **[FulfillmentStepDefinitionGroup](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentstepdefinitiongroup.md)**  


    Represents a set of fulfillment step definitions. This object is available in API version 61.0 and later.

-   **[FulfillmentStepDependency](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentstepdependency.md)**  


    Represents a dependency between tasks by defining the order between a task and one that depends on it. This object is available in API version 61.0 and later.

-   **[FulfillmentStepDependencyDef](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentstepdependencydef.md)**  


    Represents a dependency that must be created between two fulfillment step records. This object is available in API version 62.0 and later.

-   **[FulfillmentStepJeopardyRule](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentstepjeopardyrule.md)**  


    Represents the duration and tolerance for the step in the fulfillment process to allow the overall tracking of rules and risks. This object is available in API version 61.0 and later.

-   **[FulfillmentStepSource](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentstepsource.md)**  


    Represents a link between a fulfillment step and the corresponding order lines. This object is available in API version 61.0 and later.

-   **[FulfillmentTaskAssignmentRule](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmenttaskassignmentrule.md)**  


    Represents a set of actions that assign a task to a user or queue. This object is available in API version 63.0 and later.

-   **[FulfillmentWorkspace](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentworkspace.md)**  


    Represents a visual designer for fulfillment plans that can have multiple step groups and their dependencies. This object is available in API version 61.0 and later.

-   **[FulfillmentWorkspaceItem](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentworkspaceitem.md)**  


    Represents information about the attributes that are used in the definition for a fulfillment step group. This object is available in API version 61.0 and later.

-   **[ProductDecompEnrichmentRule](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productdecompenrichmentrule.md)**  


    Represents mappings between fields and attributes. Enrichment rules are part of a decomposition rule, and are used to propagate data to fulfillment order lines. This object is available in API version 61.0 and later.

-   **[ProdtDecompEnrchVarMap](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-prodtdecompenrchvarmap.md)**  


    Represents the mapping of a field context tag or an attribute to a variable within an expression set. This object is available in API version 64.0 and later.

-   **[ProductFulfillmentDecompRule](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productfulfillmentdecomprule.md)**  


    Represents a rule that determines how an order is broken into sub-orders with specific technical details that help in order fulfillment. It can be applied to a commercial or a technical product. This object is available in API version 61.0 and later.

-   **[ProductFulfillmentScenario](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productfulfillmentscenario.md)**  


    Represents a link between a product and the corresponding group of fulfillment steps that's necessary to fulfill that product. This object is available in API version 61.0 and later.

-   **[SalesTrxnDeleteEvent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-salestrxndeleteevent.md)**  


    Represents the platform event that triggers the deletion of sales transaction fulfillment request records when the corresponding reference records are deleted. This object is available in API version 64.0 and later.

-   **[SalesTransactionFulfillReq](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-salestransactionfulfillreq.md)**  


    Represents the statuses of all the sub-orders that belong to the selected commercial or technical product. This object is available in API version 62.0 and later.

-   **[ValTfrm](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-valtfrm.md)**  


    Represents mappings between fields and attributes. Enrichment rules are part of a decomposition rule, and are used to propagate data to fulfillment order lines. This object is available in API version 61.0 and later.

-   **[ValTfrmGrp](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-valtfrmgrp.md)**  


    Represents a rule that determines how an order is broken into sub-orders with specific technical details that help in order fulfillment. The rule can be applied to a commercial or a technical product. This object is available in API version 61.0 and later.


**See Also**  


-   [*Object Reference for the platform*: Overview of Salesforce Objects and Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm)
-   [*SOAP API Developer Guide*: Introduction to SOAP API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm)

