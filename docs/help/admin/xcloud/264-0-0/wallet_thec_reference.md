---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4ae3f3d1097bc50a0aa4ba872dda01ff046e41999a679b40c670cd94b640f9a
title: TenantHourlyEntitlementConsumption Data Lake Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_thec_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_thec_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d8bf1e46f3f91ecb723a423ef8cd1fb38a251a51b2e212b62685ad7a43eabc8
description: The TenantHourlyEntitlementConsumption data lake object (DLO) stores the hourly consumption calculations.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# TenantHourlyEntitlementConsumption Data Lake Object

The TenantHourlyEntitlementConsumption data lake object (DLO) stores the hourly consumption calculations.

## Billing-Related Fields

The information in these fields can assist Salesforce Customer Support or your Account Executive to interpret your Digital Wallet data or to troubleshoot issues.

To create a report based on the TenantHourlyEntitlementConsumption DLO, you must map it to a data model object (DMO). Instead, considering using the TenantEnrichedUsageEvent DLO, which we created and optimized for consumption reporting. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.

   
| Field | Developer (API) Name | Data Type | Description |
| --- | --- | --- | --- |
| Business Environment Type | businessenvtype\_\_c | Text | The environment type of the org that triggered the usage: Production, Sandbox, or Scratch. |
| Card Definition Developer Name | carddefinitiondevelopername\_\_c | Text | The developer (API) name for the consumption card that tracks the usage type. This name can be different from the display name. |
| Contract | contract\_\_c | Text | The 18-character ID for the contract from which the usage is drawn down. |
| Entitlement Org ID | entitlementorgid\_\_c | Text | The 18-digit ID of the org that holds the entitlements from which the reported usage is drawn. |
| ID | id\_\_c | Text | The unique identifier (primary key) for the DLO. |
| Multiplier | multiplier\_\_c | Number | The multiplier used for the combination of usage types and subtypes. Most consumption cards have a corresponding rate card that includes all mulitpliers and how they are used to calculate usage based for each usage type. |
| Multiplier Tier | multipliertier\_\_c | Text | For volume-based multipliers, it indicates the multiplier tier used. For non-tiered multipliers, this value is null. |
| Raw Usage | usageconsumed\_\_c | Number | Total amount of raw usage consumed each hour. |
| Resource Id Or Api Name | resourceidorapiname\_\_c | Text | The unique ID or API name used to identify the resource related to the usage event. |
| Resource Type | resourcetype\_\_c | Text | The object associated with the resource. |
| Root Resource Id or Api Name | rootresourceidorapiname\_\_c | Text | The ID or API name for the resource that generated the usage. |
| Root Resource Type | rootresourcetype\_\_c | Text | The object type for the root resource. |
| Row Detail | rowdetail\_\_c | Text | The processing status. If building a report, be sure to create a filter for this field that equals `PROCESSED`. Be sure to exclude other statuses so that your report accurately reflects consumption values. |
| Unit | unit\_\_c | Number | The unit used for the consumption calculation, for example, per 1 million rows processed. See the rate card for details. |
| Units Consumed | unitsconsumed\_\_c | Number | Amount of entitlement consumed, for example, credits or storage (GB). |
| Usage Aggregation Type | usageaggregationtype\_\_c | Text | Used to determine which function to use to aggregate usage. |
| Usage Hour | usagehourbucket\_\_c | DateTime | The hour and date when the usage event for the aggregated usage was created. |
| Usage Model | usagemodel\_\_c |   | The buying model for the contract: pay-as-you-go, pre-committed, or pre-purchased. |
| Usage Reporting Org ID | UsageReportingOrgId\_\_c | Text | The 18-digit ID of the org that triggered the usage being billed. |
| Usage Subtype 0 | usagesubtype0\_\_c | Text | Usage Subtype 0 further classifies the usage type. |
| Usage Subtype 1 | usagesubtype1\_\_c | Text | Usage Subtype 1 further classifies Usage Subtype 0. |
| Usage Subtype 2 | usagesubtype2\_\_c | Text | Usage Subtype 2 further classifies Usage Subtype 1. |
| Usage Type Developer Name | usagetypedevelopername\_\_c | Text | A globally unique developer name identifying a usage type, which can have subtypes for further classification purposes. |

## For Internal Use Only Fields

These fields are for Salesforce internal use only.

  
| Field | Developer (API) Name | Data Type |
| --- | --- | --- |
| Card Definition Balance | carddefinitionbalance\_\_c | Number |
| Core Org ID | coreorgid\_\_c | Text |
| Data Source | DataSource\_\_c | Text |
| Data Source Object | DataSourceObject\_\_c | Text |
| Entitlement Business Environment Type | entitlementbusinessenvtype\_\_c | Text |
| Entitlement Drawdown Time | entitlementdrawdowntime\_\_c | DateTime |
| Entitlement Schedule | entitlementschedule\_\_c | Text |
| Extract Time | extracttime\_\_c | DateTime |
| Internal Organization | InternalOrganization\_\_c | Text |
| KQ\_id | KQ\_id\_\_c | Text |
| Management Org Multiplier ID |   | Text |
| Reconciliation ID | reconciliationid\_\_c | Text |
| Related ID | relatedid\_\_c | Text |
| Schedule Balance | schedulebalance\_\_c | Number |
| Tenant Usage Type Multiplier Id | tenantusagetypemultiplierid\_\_c | Text |