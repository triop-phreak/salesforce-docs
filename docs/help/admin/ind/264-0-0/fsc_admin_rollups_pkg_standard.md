---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0471bc9477994344f605c64ad551b0b9c2b3cea0372f7dc3e092ffa5455653f
title: Rollups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_rollups_pkg_standard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollups_pkg_standard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c8b86c78c1c7a2f559a0690a42f74f6ddb220a432562f3efb6ecd9c3b10c4bd
description: Aggregate data from related records. The Rollups feature helps your users to easily view and analyze key information across multiple records, providing a comprehensive overview of data.
products:
  - Financial Services
release: "264"
---
# Rollups

Aggregate data from related records. The Rollups feature helps your users to easily view and analyze key information across multiple records, providing a comprehensive overview of data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

The Record Rollups and the Rollup By Look (RBL) Rules features are available to you in both the Financial Services Cloud managed package and as a standard feature in your org without installing the managed package. Review these essential details about these features here:

## What’s the Difference Between Record Rollup in Managed Package and the Standard Record Rollup?

 
| Record Rollups (Managed Package) | Record Rollup Definitions |
| --- | --- |
| You can aggregate information from related records for multiple objects at a client or group level. As a result, there’s tight coupling between the person account and household use cases. | You can aggregate records from multiple objects or groups. |
| A record can be associated with only a single household. This restriction prevents the aggregation of the record to multiple households. | You can roll up the same record to multiple households. |
| You can’t specify filter conditions to filter specific records from an object. | You can specify one or more filter conditions to filter records from an object in the record rollup definition. |
| For more information about the feature, see [Rollups](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollups_in_fsc.htm&type=5&language=en_US). | For more information about the feature, see [Rollup Definitions for Record Rollups in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollup_definitions.htm&release=264.0.0&type=5 "Use record rollup definitions to aggregate records from multiple objects or groups, without installing the Financial Services Cloud managed package."). |

## What’s the Difference Between Rollup By Look Rules (Summary Rollup) in Managed Package and the Standard Financial Summary Rollup?

 
| Rollup By Look Rules (Managed Package) | Financial Summary Rollup |
| --- | --- |
| Aggregates financial information from the Financial Services Cloud managed package objects at a household or client level. | Aggregates financial information from the Financial Services Cloud standard objects at a household or client level. |
| Includes 52 RBL rules that are used to compute various numerical aggregate values related to customer's financial information. You can clone and customize these rules according to your business requirements. Additionally, you can convert these RBL rules into Data Processing Engine definitions for faster calculations. | Includes 8 predefined Data Processing Engine definitions that are used to compute various numerical aggregate values related to customer's financial information. You can clone and customize these definitions according to your business requirements. |
| For more information about the feature, see [Rollup By Lookup Rules (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollup_by_lookup.htm&type=5&language=en_US). | For more information about the feature, see [Financial Summary Rollup](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup.htm&type=5&language=en_US). |