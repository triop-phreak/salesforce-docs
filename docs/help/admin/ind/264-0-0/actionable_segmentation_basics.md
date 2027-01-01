---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 488b24bdf576b440262b8d676e6ac9223d392046a2f5f963fb79278399206d41
title: Actionable Segmentation Basics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_basics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_basics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e847d30149a5b7525a88e72705995c8b174026f7053d4b4f3dec847d90a1e8ff
description: Get to know actionable list definitions and actionable lists, which are the key elements of the Actionable Segmentation feature.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Actionable Segmentation Basics

Get to know actionable list definitions and actionable lists, which are the key elements of the Actionable Segmentation feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

## Actionable List Definitions and Datasets

Create actionable list definitions that enable you to build datasets containing records joining information across multiple objects according to your business requirements. For example, if a business requirement is to sell a wealth plan designed for high net worth individuals or households whose net worth is greater than US$1 million, then your org admin can create a dataset containing such records by performing cross-object joins of Account, Contact, Lead, Financial Account, and other related objects. 

You can create an actionable list definition either by creating a Data Processing Engine definition from scratch or by using a predefined Data Processing Engine definition.

In the Data Processing Engine definition, you can specify cross-object join criteria to transform the data in the format you want. After you save, activate, and run a Data Processing Engine definition, a dataset is created. The dataset is saved in a shared space in Salesforce, which is associated with the actionable list definition.

After the actionable list definition is created, you can configure the columns and list member statuses, and then activate the actionable list definition. After an actionable list definition is activated, it’s available for your sales managers or executives to create actionable lists easily and quickly. 

Admins create and activate actionable list definitions.

Understand the end-to-end workflow and the key steps involved in creating and activating an actionable list definition by creating a Data Processing Engine definition from scratch:

![ListDefinitionWorkflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_segmentation/242_list_definition_workflow.png)

   
| Step | Action | Where | Result |
| --- | --- | --- | --- |
| 1 | Create an actionable list definition | Actionable Segmentation Settings page | Data Processing Engine Builder is launched |
| 2 | Add nodes such as data sources, joins, and writeback objects | Data Processing Engine Builder | A data processing engine definition ready for activation |
| 3 | Save, activate, and run the data processing engine definition | Data Processing Engine Builder | A dataset is created and saved in CRM Analytics |
| 4 | Configure dataset columns and list member statuses | Actionable Segmentation Settings page | Actionable list definition ready for activation |
| 5 | Activate the actionable list definition | Actionable Segmentation Settings page | Actionable list definition is available to create an actionable list |
| 6 | Create a flow to refresh datasets periodically | Salesforce Flows | Dataset with latest records |

## Actionable Lists

Actionable lists help you to create and curate meaningful client segments using actionable list definitions. When creating an actionable list, you must specify the actionable list definition that is created by your org admin. The dataset associated with the actionable list definition is used as a data source for creating an actionable list. You can fetch records from the dataset by specifying filter criteria to shortlist the records and select them to add to the list. 

![Create List](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_segmentation/HNI_list.png)

For example, for the high net worth business requirement example, you create and activate an actionable list definition that has an associated dataset of 1000 such records. Sales executives can create smaller and effective actionable lists from this dataset so that the outreach programs are implemented more effectively. For example, you can create an actionable list of high net worth individuals (net worth greater than US$1 million) from New York.

After actionable lists are created, list creators can set priority, assign OmniScripts for guided interactions, and assign list members to relevant agents or executives to perform outreach initiatives.

#### See Also

- [Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_intro.htm&type=5&language=en_US)