---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6aadac42123440dcafb5cbb9c5ad23c4ba48bddc7c39848df0b06bf7d46b166c
title: TenantUsageTypeMultiplier Data Lake Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_tutm_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_tutm_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1b0c83b136de48b8d682abe160b8b0ac4e769b569d348b3a60142cfd65e8ecc
description: The TenantUsageTypeMultiplier data lake object (DLO) captures the information used when calculating the TenantHourlyEntitlementConsumption. The multiplier determines the rate at which consumption is calculated according to your contract. This information determines how Digital Wallet converts raw usage to consumption credits for the specified usage type and usage subtype.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# TenantUsageTypeMultiplier Data Lake Object

The TenantUsageTypeMultiplier data lake object (DLO) captures the information used when calculating the TenantHourlyEntitlementConsumption. The multiplier determines the rate at which consumption is calculated according to your contract. This information determines how Digital Wallet converts raw usage to consumption credits for the specified usage type and usage subtype.

## Billing-Related Fields

The information in these fields can assist Salesforce Customer Support or your Account Executive to interpret your Digital Wallet data or to troubleshoot issues.

To create a report based on the TenantUsageTypeMultiplier DLO, you must map it to a data model object (DMO). Instead, considering using the TenantEnrichedUsageEvent DLO, which we created and optimized for consumption reporting. And best of all, you don’t incur any costs when building a report based on it.

   
| Field | Developer (API) Name | Data Type | Description |
| --- | --- | --- | --- |
| End Date | enddate\_\_c | DateTime | End date when the multiplier is no longer in effect. |
| ID | id\_\_c | Text | The unique identifier (primary key) for the DLO. |
| Multiplier | multiplier\_\_c | Number | The multiplier used for the combination of usage types and subtypes. Most consumption cards have a corresponding rate card that includes all mulitpliers and how they are used to calculate usage based for each usage type. |
| Start Date | startdate\_\_c | DateTime | Start date when the multiplier is in effect. |
| Tier 2 Muliplier | tier2multiplier\_\_c | Number | Multiplier for tier 2. |
| Tier 2 Raw Usage Low Threshold | tier2rawusagelowthreshold\_\_c | Number | Defines the minimum value that determines when the base multiplier transitions to the tier 2 multiplier. This value must be greater than zero. |
| Tier 3 Muliplier | tier3multiplier\_\_c | Number | Multiplier for tier 3. |
| Tier 3 Raw Usage Low Threshold | tier3rawusagelowthreshold\_\_c | Number | Defines the minimum value that determines when the tier 2 multiplier transitions to the tier 3 multiplier. This value must be greater than the tier 2 raw usage low threadhold. |
| Tier 4 Muliplier | tier4multiplier\_\_c | Number | Multiplier for tier 4. |
| Tier 4 Raw Usage Low Threshold | tier4rawusagelowthreshold\_\_c | Number | Defines the minimum value that determines when the tier 3 multiplier transitions to the tier 4 multiplier. This value must be greater than the tier 3 raw usage low threshold. |
| Tier 5 Multiplier | tier5multiplier\_\_c | Number | Multiplier for tier 5. |
| Tier 5 Raw Usage Low Threshold | tier5rawusagelowthreshold\_\_c | Number | Defines the minimum value that determines when the tier 4 multiplier transitions to the tier 5 multiplier. This value must be greater than the tier 4 raw usage low threshold. |
| Unit | unit\_\_c | Number | The unit used for the consumption calculation, for example, per 1 million rows processed. See the rate card for details. |
| Usage Business Environment Type | usagebusinessenvtype\_\_c | Text | The environment type of the org that triggered the usage: Production, Sandbox, or Scratch. |
| Usage Subtype 0 | usagesubtype0\_\_c | Text | Usage Subtype 0 further classifies the usage type. |
| Usage Subtype 1 | usagesubtype1\_\_c | Text | Usage Subtype 1 further classifies Usage Subtype 0. |
| Usage Subtype 2 | usagesubtype2\_\_c | Text | Usage Subtype 2 further classifies Usage Subtype 1. |
| Usage Type Definition | usagetypedef\_\_c | Text | The unique developer (API) name for the usage type. Similar to the Usage Type Developer Name in the TenantEnrichedUsageEvent DLO. |

## For Internal Use Only Fields

These fields are for Salesforce internal use only.

  
| Field | Developer (API) Name | Data Type |
| --- | --- | --- |
| cdp\_sys\_SourceVersion | cdp\_sys\_SourceVersion\_\_c | Text |
| Data Source | DataSource\_\_c | Text |
| Data Source Object | DataSourceObject\_\_c | Text |
| KQ\_id | KQ\_id\_\_c | Text |
| Org ID | SfdcOrganizationId\_\_c | Text |
| System Modstamp | systemmodstamp\_\_c | DateTime |