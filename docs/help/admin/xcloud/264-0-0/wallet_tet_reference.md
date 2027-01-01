---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47cf07a348fe5f74bfa3f2f497d40e8eba6b04d6a03a0cc1a0d3574cea51f7ed
title: TenantEntitlementTransaction Data Lake Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_tet_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_tet_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33397a4b29eeb5e25ad0cb8896d5fef1f9ff07f98bf7c87df0031fd1fd29c97b
description: The TenantEntitlementTransaction data lake object (DLO) represents the entitlements available for an org. Entitlements have a start and end date, and supported usage types. This object tracks what you purchased, your contract IDs, and their associated entitlements.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# TenantEntitlementTransaction Data Lake Object

The TenantEntitlementTransaction data lake object (DLO) represents the entitlements available for an org. Entitlements have a start and end date, and supported usage types. This object tracks what you purchased, your contract IDs, and their associated entitlements.

## Billing-Related Fields

The information in these fields can assist Salesforce Customer Support or your Account Executive to interpret your Digital Wallet data or to troubleshoot issues.

To create a report based on the TenantEntitlementTransaction DLO, you must map it to a data model object (DMO). Instead, considering using the TenantEnrichedUsageEvent DLO, which we created and optimized for consumption reporting. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.

   
| Field | Developer (API) Name | Data Type | Description |
| --- | --- | --- | --- |
| End Date | enddate\_\_c | DateTime | End date for the entitlement. |
| Entitlement Card Definition Dev Name | entitlementcarddefdevlname\_\_c | Text | The developer (API) name for the consumption card that tracks the usage type. This name can be different from the display name. This name is the same as the Card Definition Developer Name in the other DLOs. |
| ID | id\_\_c | Text | The unique identifier (primary key) for the DLO. |
| Multiplier | multiplier\_\_c | Number | The multiplier used for the combination of usage types and subtypes. Most consumption cards have a corresponding rate card that includes all mulitpliers and how they are used to calculate usage based for each usage type. |
| Quantity | quantity\_\_c | Number | Quantity of currency (unit of measure for the consumption) for the entitlement. For example, Data 360 credits, Flex Credits, Einstein Requests, or Data 360 profiles. |
| Raw Quantity | rawquantity\_\_c | Number | Raw usage. Set when there are entitlement adjustments. |
| Start Date | startdate\_\_c | DateTime | Start date for the entitlement. |
| Transaction Subtype | entitlementtransactionsubtype\_\_c | Text | Details about the entitlement type. |
| Transaction Type | entitlementtransactiontype\_\_c | Text | Describes the type of entitlements. It’s used to distinguish between new entitlements, reduction orders, and entitlement adjustments. |
| Unit | unit\_\_c | Number | The unit used for the consumption calculation, for example, per 1 million rows processed. See the rate card for details. |
| Usage Model | usagemodel\_\_c | Text | The buying model for the contract: pay-as-you-go, pre-committed, or pre-purchased. |
| Usage Subtype 0 | usagesubtype0\_\_c | Text | Usage Subtype 0 further classifies the usage type. |
| Usage Subtype 1 | usagesubtype1\_\_c | Text | Usage Subtype 1 further classifies Usage Subtype 0. |
| Usage Subtype 2 | usagesubtype2\_\_c | Text | Usage Subtype 2 further classifies Usage Subtype 1. |
| Usage Type Definition | usagetypedef\_\_c | Text | The unique developer (API) name for the usage type. Similar to the Usage Type Developer Name in the TenantEnrichedUsageEvent DLO. |

## For Internal Use Only Fields

These fields are for Salesforce internal use only.

  
| Field | Developer (API) Name | Data Type |
| --- | --- | --- |
| Business Environment Type | businessenvtype\_\_c | Text |
| cdp\_sys\_SourceVersion | cdp\_sys\_SourceVersion\_\_c | Text |
| Created By ID | createdbyid\_\_c | Text |
| Created Date | createddate\_\_c | DateTime |
| Data Source | DataSource\_\_c | Text |
| Data Source Object | DataSourceObject\_\_c | Text |
| Deleted | isdeleted\_\_c | Text |
| KQ\_id | KQ\_id\_\_c | Text |
| Last Modified Date | lastmodifieddate\_\_c | DateTime |
| Management Org Entitlement Schedule | mgmtorgentitlementschedule\_\_c | Text |
| Org ID | SfdcOrganizationId\_\_c | Text |
| Related Entitlement Transaction | relatedtntentitlementtrxnid\_\_c | Text |
| System Modstamp | systemmodstamp\_\_c | DateTime |