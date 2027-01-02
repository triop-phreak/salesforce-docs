---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b993419bafaa10762e9d5df413186bb91c4b27b206fe8eaf301b6b0a48345d6c
title: Dynamic Revenue Orchestrator Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-dynamic-revenue-orchestrator-objects.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-dynamic-revenue-orchestrator-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52f18dcfdd88da90896d5171e87cead06c8a4bd7ed6737ed84eab92629b73571
products:
  - Revenue Cloud
---

# Dynamic Revenue Orchestrator Objects

This table provides the deployment sequence, object types, API names, and lookup fields for Dynamic Revenue Orchestrator objects in Revenue Management.

|Object Use Type|Object Name|Object API|Deployment Sequence|Lookup Fields (Foreign Keys)|
|---------------|-----------|----------|-------------------|----------------------------|
|Configuration|Fulfillment Step Definition Group|FulfillmentStepDefinitionGroup|1|None|
|Configuration|Fulfillment Step Definition|FulfillmentStepDefinition|2|Ruleset, ExpressionSet, FulfillmentStepDefinitionGroup, IntegrationProviderDef, User, Queue|
|Configuration|Fulfillment Step Dependency Definition|FulfillmentStepDependencyDef|3|FulfillmentStepDefinition|
|Configuration|Product Fulfillment Scenario|ProductFulfillmentScenario|4|FulfillmentStepDefinitionGroup, Ruleset, Product2, ProductClassification, FlowDefinition, StageDefinition, FlowRecord, FlowOrchestration|
|Configuration|Fulfillment Workspace|FulfillmentWorkspace|5|None|
|Configuration|Fulfillment Workspace Item|FulfillmentWorkspaceItem|6|FulfillmentWorkspace, FulfillmentStepDefinitionGroup|
|Configuration|Fulfillment Fallout Rule|FulfillmentFalloutRule|7|IntegrationProviderDef, Group|
|Configuration|Fulfillment Step Jeopardy Rule|FulfillmentStepJeopardyRule|8|IntegrationProviderDef|
|Configuration|Fulfillment Task Assignment Rule|FulfillmentTaskAssignmentRule|9|Ruleset, ExpressionSet, User, Queue|
|Configuration|Product Fulfillment Decomposition Rule|ProductFulfillmentDecompRule|1|Ruleset, Product2, ProductClassification|
|Configuration|Value Transformation Group|ValTfrmGrp|2|None|
|Configuration|Value Transformation|ValTfrm|3|ValTfrmGrp, AttributePicklistValue|
|Configuration|Product Decomposition Enrichment Rule|ProductDecompEnrichmentRule|4|ProductFulfillmentDecompRule, ExpressionSet, AttributeDefinition, ValTfrmGrp, DecisionMatrixDefinition|
|Configuration|Product Decomposition Enrichment Variable Mapping|ProdtDecompEnrchVarMap|5|ProductDecompEnrichmentRule, AttributeDefinition|

**See Also**  


-   [*Revenue Cloud Developer Guide*: Dynamic Revenue Orchestrator Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/dynamic_revenue_orchestrator_std_objects_parent.htm)
-   [Explore the Revenue Cloud Data Model](https://help.salesforce.com/s/articleView?id=ind.data_model_overview.htm)

