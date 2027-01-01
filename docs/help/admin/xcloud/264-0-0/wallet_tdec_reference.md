---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eb69091aeb13e4fdc3a0d2877bc2c6653734076a5d2efac9187a492369c81ba
title: TenantDailyEntitlementConsumption Data Lake Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_tdec_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_tdec_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b7670c541d1f75a3e2a425a9eabe908f0c5762bf89d5f6f756764bf8457201f
description: The TenantDailyEntitlementConsumption data lake object (DLO) stores daily consumption calculations.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# TenantDailyEntitlementConsumption Data Lake Object

The TenantDailyEntitlementConsumption data lake object (DLO) stores daily consumption calculations.

## Billing-Related Fields

The information in these fields can assist Salesforce Customer Support or your Account Executive to interpret your Digital Wallet data or to troubleshoot issues.

To create a report based on the TenantDailyEntitlementConsumption DLO, you must map it to a data model object (DMO). Instead, considering using the TenantEnrichedUsageEvent DLO, which we created and optimized for consumption reporting. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.

   
| Field | Developer (API) Name | Data Type | Description |
| --- | --- | --- | --- |
| Card Definition Developer Name | carddefinitiondevelopername\_\_c | Text | The developer (API) name for the consumption card that tracks the usage type. This name can be different from the display name. |
| ID | id\_\_c | Text | The unique identifier (primary key) for the DLO. |
| Multiplier | multiplier\_\_c | Number | The multiplier used for the combination of usage types and subtypes. Most consumption cards have a corresponding rate card that includes all mulitpliers and how they are used to calculate usage based for each usage type. |
| Multiplier Tier | multipliertier\_\_c | Text | For volume-based multipliers, it indicates the multiplier tier used. For non-tiered multipliers, this value is null. |
| Raw Usage | usageconsumed\_\_c | Number | Total amount of raw usage consumed for the entire day. |
| Unit | unit\_\_c | Number | The unit used for the consumption calculation, for example, per 1 million rows processed. See the rate card for details. |
| Units Consumed | unitsconsumed\_\_c | Number | Amount of entitlement consumed, for example, credits or storage (GB). |
| Usage Aggregation Type | usageaggregationtype\_\_c | Text | The aggregation type used to amass and draw down your usage, including, but not limited to, SUM or MAX. |
| Usage Business Environment Type | usagebusinessenvtype\_\_c | Text | The environment type of the org that triggered the usage: Production, Sandbox, or Scratch. |
| Usage Subtype 0 | usagesubtype0\_\_c | Text | Usage Subtype 0 further classifies the usage type. |
| Usage Subtype 1 | usagesubtype1\_\_c | Text | Usage Subtype 1 further classifies Usage Subtype 0. |
| Usage Subtype 2 | usagesubtype2\_\_c | Text | Usage Subtype 2 further classifies Usage Subtype 1. |
| Usage Type Developer Name | usagetypedevelopername\_\_c | Text | A globally unique developer name identifying a usage type, which can have subtypes for further classification purposes. |
| Utilization Date | utilizationdate\_\_c | DateTime | The date and time when the customer-generated consumption. |

## For Internal Use Only Fields

These fields are for Salesforce internal use only.

  
| Field | Developer (API) Name | Data Type |
| --- | --- | --- |
| Aggregation Time | aggregationtime\_\_c | DateTime |
| Core Org ID | coreorgid\_\_c | Text |
| Data Source | DataSource\_\_c | Text |
| Data Source Object | DataSourceObject\_\_c | Text |
| Drawdown Day | drawdownday\_\_c | DateTime |
| Entitlement Schedules | entitlementschedules\_\_c | Text |
| Internal Organization | InternalOrganization\_\_c | Text |
| KQ\_uniqueusageid | KQ\_uniqueusageid\_\_c | Text |
| Replay ID | replayid\_\_c | Number |
| Status | status\_\_c | Text |
| Unique Usage ID | uniqueusageid\_\_c | Text |