---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c44216f5fba24c23c787b8dfa427b4e44efaf493689e9b713dd2849481e587e
title: Set Relationships Among DMOs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts_consumption_set_relationships_dmos.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts_consumption_set_relationships_dmos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ade18af53bb9cfa0c4e5c20d65afb051db0ac0569f82913ac503acce20dcf130
description: Set the relationships among the DMOs. These relationships help you determine forecast rollups in the Choose Forecasting Dimensions section while creating a consumption forecast type.
products:
  - Sales Cloud
release: "264"
---
# Set Relationships Among DMOs

Set the relationships among the DMOs. These relationships help you determine forecast rollups in the Choose Forecasting Dimensions section while creating a consumption forecast type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong> with Sales, and in <strong>Agentforce 1 Sales Edition</strong></td></tr></tbody></table>

This table illustrates relationships for the computing storage business example.

DMO Relationships      
| Object | Field | Cardinality | Related Object | Related Field | Details |
| --- | --- | --- | --- | --- | --- |
| StoragesService | Account | N:1 | Account | Account Id | An account can have multiple products or services (StorageService). |
| StorageUsage | StorageService | N:1 | StorageService | Id | A product or service can have multiple consumptions. |

1. Go to the Data Model tab.
2. Click the DMO in which you want to set the relationship and click **Relationships**.
3. Click **New** and then click **New Relationships**.
4. Set relationships as specified in the table.