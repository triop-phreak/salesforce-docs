---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f46878976172737f58b61cde044b2f55a36703406da0821066987fcd9a6739f
title: Considerations for Setting Up Trade Promotion Effectiveness
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_considerations_tpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_considerations_tpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73a655ff51294258045156c6c5bee46cf68d1867556e33eece1d229b8e00379f
description: To retrieve data from TPM, configure the MuleSoft Accelerator for Consumer Goods with TPE APIs.
products:
  - Consumer Goods
release: "264"
---
# Considerations for Setting Up Trade Promotion Effectiveness

To retrieve data from TPM, configure the MuleSoft Accelerator for Consumer Goods with TPE APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Consumer Goods Cloud Trade Promotion Management for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Dataset Requirements

Use Mulesoft Accelerator for Consumer Goods to retrieve data from TPM in a single dataset (.csv),  convert the dataset to the applicable format, and import the dataset to CRM Analytics using the Salesforce CRM Analytics Connector - Mule 4. You can schedule CRM Analytics recipes to load the whole dataset or make new additions and modifications to existing datasets. Before you configure the TPE setup wizard, ensure that your dataset has the following prefixes based on its type:

Before you configure the TPE setup wizard, ensure that your dataset has the following prefixes based on its type:

 
| Dataset Type | Prefix |
| --- | --- |
| Promotion | TPE\_Promo\_ |
| Promotion tactic | TPE\_PrTactic\_ |
| Account plan | TPE\_AccPlan\_ |
| Exported measure codes | TPE\_KPIList\_ |

## Salesforce Objects

Ensure that your Salesforce org is configured for data sync or direct data. These objects are required in your Salesforce org.

- Account
- Product2
- cgcloud\_\_Promotion\_\_c
- cgcloud\_\_Promotion\_Template\_\_c
- cgcloud\_\_Tactic\_\_c
- cgcloud\_\_Tactic\_Template\_\_c
- StoreAssortment
- Assortment
- cgcloud\_\_Product\_Assortment\_Template\_\_c
- AssortmentProduct
- cgcloud\_\_Sales\_Organization\_User\_\_c
- cgcloud\_\_Sales\_Organization\_\_c
- cgcloud\_\_Product\_Category\_Share\_\_c
- cgcloud\_\_KPI\_Definition\_\_c