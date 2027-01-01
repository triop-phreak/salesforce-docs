---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e46bd2e58e049676bd7a9a24eb10afe3f385ed0edec3e5ab106e55c0fcc2ad71
title: Joins
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_join.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_join.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a88e77fe889a1fc15a040ca0276bfeeee97105adb6afbd83f847b6ce971eb117
description: Join data from two nodes to create an output based on matching field values. Combining data into a single join node allows for further transformations, such as formulas or aggregations.
products:
  - Cross Cloud
release: "264"
---
# Joins

Join data from two nodes to create an output based on matching field values. Combining data into a single join node allows for further transformations, such as formulas or aggregations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

## Purpose of Joining Data

Joining nodes enriches a primary data source with related information from another source. Use joins to create a unified view of business data for analysis and reporting. For example, join a node with sales orders to a node with account details so each order includes customer information.

## Join Types and Configuration Options

When you configure a Join node, select two source nodes and define the matching criteria (join keys). You can also define behavior for unmatched records and for cases with multiple matches.

The join type determines which records are included in the output when matching values are found or missing in either source.

 
| Join Type | Description |
| --- | --- |
| Left Outer | All records from the first source node and matching records from the second source node. Unlike a lookup, a left outer join includes all matched rows in the target when multiple rows match. |
| Right Outer | All records from the second source node and matching records from the first source node. |
| Outer | All records from both source nodes. |
| Inner | Only matching records from both source nodes. |
| Single-Value Lookup | All records from the left source node and only the first matching record values found in the right source node. Use this option when you expect one unique match. To make sure that the grain of the results doesn’t change, the lookup outputs one row for each row in the left source node. |
| Multi-Value Lookup | All records from the left source and values from all matching records from the right source. This option isn’t supported for Data 360 runtime definitions. |

![Join node configurations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/data_processing_engine_join.png)

## Considerations and Limitations

Keep these constraints in mind to help definitions run efficiently.

- Field Aliases: Review autopopulated aliases and rename them to ensure uniqueness across both source nodes. Downstream nodes use these aliases to reference fields.
- Field Mapping: Map one or more fields from each source node to define the output data. After you create a Join node, you can review these fields in the generated output.
- Join Keys: Define matching criteria by using up to five fields.
- Field Compatibility: Join keys must use identical data types. For example, you can't join a text field with a number field.
- Node Limit: A definition can include up to 20 join nodes.
- Cartesian Product Risk: Multi-value lookup on nodes with many matches can significantly increase row count and impact performance.
- Null Values: Joins don't match null values.
- Preview Limitations: The Preview tab shows only the first value in a multi-value column.
- Field Removal Dependencies: If an upstream source field is removed, manually remove dependent references in the Join node to resolve errors.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_example.png)

Example

A marketing team wants to send targeted promotions based on the customer location and education. To gather the required data, the team joins records from two objects: Customer City and Customer Education Level. The outputs vary based on the join type.

![Examples of how outputs appear based on the join type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/dpe_join_example.png)

Consolidate Contact Information with Multi-Value Lookups

Use a multi-value lookup to consolidate contact details for each account. In this example, the Accounts node is the left source and the Contacts node is the right source. The join key is Account ID.

The output includes one row per account from the left source and all matching contact values from the right source.

Account

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:66.66666666666666%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Account ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Account Name</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">001</td><td class="slds-cell-wrap" style="vertical-align:top;">Acme Corp</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">002</td><td class="slds-cell-wrap" style="vertical-align:top;">Global Tech</td></tr></tbody></table>

Contact

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:20%"> <col style="width:40%"> <col style="width:40%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Contact ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Account ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Contact Name</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">C1</td><td class="slds-cell-wrap" style="vertical-align:top;">001</td><td class="slds-cell-wrap" style="vertical-align:top;">John Doe</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">C2</td><td class="slds-cell-wrap" style="vertical-align:top;">001</td><td class="slds-cell-wrap" style="vertical-align:top;">Jane Smith</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">C3</td><td class="slds-cell-wrap" style="vertical-align:top;">002</td><td class="slds-cell-wrap" style="vertical-align:top;">Bob Jones</td></tr></tbody></table>

Multi-value Lookup

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:14.285714285714285%"> <col style="width:28.57142857142857%"> <col style="width:28.57142857142857%"> <col style="width:28.57142857142857%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Account ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Account Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Contact ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Contact Name</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">001</td><td class="slds-cell-wrap" style="vertical-align:top;">Acme Corp</td><td class="slds-cell-wrap" style="vertical-align:top;">C1, C2</td><td class="slds-cell-wrap" style="vertical-align:top;">John Doe, Jane Smith</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">002</td><td class="slds-cell-wrap" style="vertical-align:top;">Global Tech</td><td class="slds-cell-wrap" style="vertical-align:top;">C3</td><td class="slds-cell-wrap" style="vertical-align:top;">Bob Jones</td></tr></tbody></table>

Sample DPE JSON for Lookup Joins

```json
{
	"FullName": "Test_DPE_Multi_Lookup_Join_CRMA_1",
	"Metadata": {
		"processType": "DataProcessingEngine",
		"status": "Inactive",
		"label": "Test_DPE_Multi_Lookup_Join_CRMA_1",
		"isTemplate": false,
		"executionPlatformType": "CRMA",
		"executionPlatformObjectType": "None",
		"dataSpaceApiName": "default",
		"definitionRunMode": "Batch",
		"datasources": [
			{
				"name": "Account",
				"label": "Account",
				"sourceName": "Account",
				"type": "StandardObject",
				"fields": [
					{
						"name": "Id",
						"dataType": "Text",
						"alias": "Id",
						"displaySequence": 1
					},
					{
						"name": "Name",
						"dataType": "Text",
						"alias": "Name",
						"displaySequence": 1
					},
					{
						"name": "BillingCity",
						"dataType": "Text",
						"alias": "BillingCity",
						"displaySequence": 1
					},
					{
						"name": "AnnualRevenue",
						"dataType": "Numeric",
						"alias": "AnnualRevenue",
						"displaySequence": 1
					}
				]
			},
			{
				"name": "Test_Object",
				"label": "Test Object",
				"sourceName": "Test_Object__c",
				"type": "StandardObject",
				"fields": [
					{
						"name": "Boolean_Field__c",
						"dataType": "Text",
						"alias": "Boolean_Field_c",
						"displaySequence": 1
					},
					{
						"name": "Number_Field__c",
						"dataType": "Numeric",
						"alias": "Number_Field_c",
						"displaySequence": 1
					},
					{
						"name": "Text_Field__c",
						"dataType": "Text",
						"alias": "Text_Field_c",
						"displaySequence": 1
					},
					{
						"name": "Name",
						"dataType": "Text",
						"alias": "Name",
						"displaySequence": 1
					}
				]
			}
		],
		"joins": [
			{
				"name": "Join",
				"label": "Join",
				"type": "Lookup",
				"hasLookUpMultipleValues": true,
				"primarySourceName": "Account",
				"secondarySourceName": "Test_Object",
				"joinKeys": [
					{
						"primarySourceFieldName": "BillingCity",
						"secondarySourceFieldName": "Text_Field_c"
					}
				],
				"fields": [
					{
						"sourceName": "Account",
						"sourceFieldName": "AnnualRevenue",
						"alias": "AnnualRevenue"
					},
					{
						"sourceName": "Account",
						"sourceFieldName": "BillingCity",
						"alias": "BillingCity"
					},
					{
						"sourceName": "Account",
						"sourceFieldName": "Id",
						"alias": "Id"
					},
					{
						"sourceName": "Account",
						"sourceFieldName": "Name",
						"alias": "Name"
					},
					{
						"sourceName": "Test_Object",
						"sourceFieldName": "Boolean_Field_c",
						"alias": "Boolean_Field_c"
					},
					{
						"sourceName": "Test_Object",
						"sourceFieldName": "Name",
						"alias": "Name_TO"
					},
					{
						"sourceName": "Test_Object",
						"sourceFieldName": "Number_Field_c",
						"alias": "Number_Field_c"
					},
					{
						"sourceName": "Test_Object",
						"sourceFieldName": "Text_Field_c",
						"alias": "Text_Field_c"
					}
				]
			}
		],
		"writebacks": [
			{
				"name": "Writeback",
				"label": "Writeback",
				"sourceName": "Formula",
				"targetObjectName": "Test_Multi_Lookup_DS_1",
				"storageType": "Analytics",
				"fields": [
					{
						"sourceFieldName": "mValField",
						"targetFieldName": "Name"
					},
					{
						"sourceFieldName": "BillingCity",
						"targetFieldName": "BillingCity"
					},
					{
						"sourceFieldName": "Number_Field_c",
						"targetFieldName": "Number_Field_c"
					},
					{
						"sourceFieldName": "AnnualRevenue",
						"targetFieldName": "AnnualRevenue"
					},
					{
						"sourceFieldName": "Id",
						"targetFieldName": "Id"
					}
				]
			}
		],
		"transforms": [
			{
				"name": "Formula",
				"label": "Formula",
				"sourceName": "Join",
				"expressionFields": [
					{
						"expression": "ARRAYJOIN({Name_TO} )",
						"alias": "mValField",
						"dataType": "Text",
						"length": 80
					}
				],
				"partitionBy": [
					"Id"
				],
				"orderBy": [
					{
						"name": "Name",
						"orderType": "Ascending"
					}
				],
				"transformationType": "ComputeRelative"
			}
		]
	}
}
```

#### See Also

- [Lookup](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_join_lookup_multivalue.htm&language=en_US)