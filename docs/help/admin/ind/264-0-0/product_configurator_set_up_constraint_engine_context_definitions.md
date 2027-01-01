---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4abb5a40a5bcd74c840e5163db9abda4aa9c0066ede4e32ef02f56f575623589
title: Set Up Context Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_set_up_constraint_engine_context_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_constraint_engine_context_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e93a780ee2aed38539041fd59d7c67000bbdcee68c74bfc3a897e485adae6ce
description: Update the extended SalesTransactionContext context definition and set up a custom asset context definition.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Context Definitions

Update the extended SalesTransactionContext context definition and set up a custom asset context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Update the Extended SalesTransactionContext Context Definition

To use the custom ConstraintEngineNodeStatus field, update the extended SalesTransactionContext context definition ​that's configured for the default pricing procedure on the Revenue Settings page.

Constraint Rules Engine uses the extended SalesTransactionContext context definition to read and write each line item's configuration state as it runs CML. The ConstraintEngineNodeStatus and AssetConstraintEngineNodeStatus attributes and their mappings, along with the TransactionType mappings, are required setup rather than optional refinements. Complete them before you use Constraint Rules Engine.

When you extend a base context definition instead of cloning it, the base definition's standard attributes and mappings carry over, but the CML-required items don't. The ConstraintEngineNodeStatus and AssetConstraintEngineNodeStatus attributes and their mappings point to the ConstraintEngineNodeStatus\_\_c custom field that you create, so they aren't part of the base SalesTransactionContext. Add these attributes and mappings yourself after you extend the definition.

### Add Attributes

Edit the extended SalesTransactionContext context definition and add these attributes.

   
| Add Attribute To | Attribute Name | Type | Data Type |
| --- | --- | --- | --- |
| SalesTransactionItem node | ConstraintEngineNodeStatus | INPUTOUTPUT | STRING |
| AssetActionSource | AssetConstraintEngineNodeStatus | INPUTOUTPUT | STRING |

See [Edit Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&language=en_US) and [Add Attributes](https://help.salesforce.com/s/articleView?id=ind.context_service_view_edit_saved_context_definitions.htm&language=en_US).

### Map Attributes

If you're using Business Rules Engine and want to set up Constraint Rules Engine, or want to use both engines, the TransactionType attribute mapping switches between the rules engines at the transaction level.

Open the extended SalesTransactionContext context definition, go to the Map Data tab, and map the necessary attributes.

Before you map these attributes, [turn on Transaction processing for quotes and orders on the Revenue Settings page](https://help.salesforce.com/s/articleView?id=ind.qocal_configure_transaction_processing.htm&language=en_US).

  
| Mapping Name | Attribute | Map To |
| --- | --- | --- |
| QuoteEntitiesMapping | ConstraintEngineNodeStatus | ConstraintEngineNodeStatus\_\_c field on the QuoteLineItem object |
| QuoteEntitiesMapping | TransactionType on the SalesTransaction node | TransactionType field on the Quote object |
| OrderEntitiesMapping | ConstraintEngineNodeStatus | ConstraintEngineNodeStatus\_\_c field on the OrderItem object |
| OrderEntitiesMapping | TransactionType on the SalesTransaction node | TransactionType field on the Order object |
| AssetEntitiesMapping | AssetConstraintEngineNodeStatus | ConstraintEngineNodeStatus\_\_c field on the AssetActionSource object |

Then, edit AssetToSalesTransactionMapping. Select the data source as **Context Definition**, select your extended Sales Transaction context definition, and find the SalesTransactionItem node listed. Then, map the AssetConstraintEngineNodeStatus attribute to the ConstraintEngineNodeStatus\_\_c field on the SalesTransactionItem node.

See [Add Context Mapping](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&language=en_US).

### Activate Context Definition

Activate the updated SalesTransactionContext context definition.

An extended context definition starts without a default mapping, because inherited mappings come across as non-default. Designate one mapping as the default before you activate the extended definition. Otherwise, activation fails.

See [Activate a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_activate_context_definition.htm&language=en_US).

## Set Up Custom Asset Context Definition

Set up an asset context definition to get asset data based on the selected context. Use this asset data when you configure asset-based rules and constraints in the Constraint Builder or Constraint Studio, and apply other filters on the data as needed.

An asset context is required to create asset-based configuration rules and constraints. If you don't define one, Constraint Rules Engine doesn't fetch any asset data.

When you extend a base context definition instead of cloning it, the base definition's own standard attributes and mappings are preserved, and you can use Sync to pick up later updates to the base.

Designate one mapping as the default before you activate the extended definition. Extended context definitions start without a default mapping.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note You can set up a custom asset context definition only from Summer ’25 and onwards.

### Create Custom Asset Context Definitions

To fetch assets for a specific account, product, or a custom or standard field of the asset, define a custom asset context definition.

1. Extend the standard AssetContext\_\_stdctx context definition.
2. Customize the mappings according to your requirements.

See [Extend a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_extend_context_definitions.htm&language=en_US) and [Edit Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_view_edit_saved_context_definitions.htm&language=en_US).

### Select an Asset Context for Constraint Rules Engine

Select the asset context for Constraint Rules Engine to apply asset-based configuration rules and constraints.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Select an asset context for Product Configurator only if your constraint model uses assets.

1. From Setup, in the Quick find box, enter Revenue Settings, and then select **Revenue Settings**.
2. In the Set Up Asset Context for Product Configurator section, select the asset context definition that you want to use.

After you select the asset context definition, filter the asset data directly in the Constraint Builder or Constraint Studio based on your requirements when you define configuration rules and constraints.

To learn about creating rules and constraints by using Constraint Rules Engine, see [Use Constraint Builder With Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_builder.htm&release=264.0.0&type=5 "Use Constraint Builder to create constraint models that manage complex configuration and validation for your products. Constraint models describe real-world entities and define their relationships with one another. Constraint Builder uses constraints in addition to if-then rules to customize complex products quickly and accurately.").