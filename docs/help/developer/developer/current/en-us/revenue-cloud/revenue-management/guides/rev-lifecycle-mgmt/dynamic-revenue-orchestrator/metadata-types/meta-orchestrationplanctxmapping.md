---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2f946227118f40f2962fca66018223a4720355bc0e21b0bf31e4bbff26e1df3
title: OrchestrationPlanCtxMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/metadata-types/meta-orchestrationplanctxmapping.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/meta-orchestrationplanctxmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db263ca37ac01fabf030e7ba4cd64ec329ebd0ad0eee017c499720c7f2fcb95e
products:
  - Revenue Cloud
---

# OrchestrationPlanCtxMapping

Represents the context mapping that Dynamic Revenue Orchestrator (DRO) uses to generate and orchestrate a plan for an object, such as a non-sales transaction for billing or another generic business process.

## Parent Type

[Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) `fullName`

## File Suffix and Directory Location

OrchestrationPlanCtxMapping components have the suffix `.orchestrationPlanCtxMapping` and are stored in the `orchestrationPlanCtxMappings` folder.

## Version

OrchestrationPlanCtxMapping components are available in API version 67.0 and later.

## Fields

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`context​Definition`|string|Required. [ContextDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_contextdefinition.htm) that the orchestration use case is based on.|
|`contextItem​Node`|string|Name of the item-level node in the context definition. The item node represents the line items or child records of the root node, such as the items in an order.|
|`contextMapping`|string|Required. Name of the context mapping that maps the source object fields to the nodes in the context definition.|
|`context​RootNode`|string|Required. Name of the root node in the context definition. The root node represents the parent record that the orchestration plan is generated for, such as an order.|
|`label`|string|Required. UI label for the orchestration plan context mapping.|
|`objectName`|string|Required. API name of the object that the orchestration plan is generated for. The combination of `objectName` and `orchestrationType` must be unique.|
|`orchestration​Type`|PlanUsageType (enumeration of type string)|Required. Type of orchestration plan that this context mapping applies to. Valid values are `Billing`, `Fulfillment`, `Generic`, `IntegrationOrchestrator`, `InsuranceRuleAction`, `OrderFulfillment`, or `StageManagement`.|

## Declarative Metadata Sample Definition

This sample shows the definition of an OrchestrationPlanCtxMapping component for a fulfillment plan that orchestrates an order.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<OrchestrationPlanCtxMapping xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Order Fulfillment Context Mapping</label>
    <orchestrationType>Fulfillment</orchestrationType>
    <contextDefinition>SalesTransactionContext__stdctx</contextDefinition>
    <objectName>Order</objectName>
    <contextMapping>OrderEntitiesMapping</contextMapping>
    <contextRootNode>SalesTransaction</contextRootNode>
    <contextItemNode>SalesTransactionItem</contextItemNode>
</OrchestrationPlanCtxMapping>
```

This sample `package.xml` references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>OrchestrationPlanCtxMapping</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based.htm).

