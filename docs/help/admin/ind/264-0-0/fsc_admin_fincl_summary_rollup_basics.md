---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e16bfd484c7b22b43ebe16cf1cdf1188f503a1f3f40f0f6308bfc9e63591215
title: Financial Summary Rollup Basics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fincl_summary_rollup_basics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_basics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1018a5373a96016c3f2a31de9668d58df1f60c503dbd07135c1bfd8a42500256
description: Get to know the essentials about the Financial Summary Rollup feature. The Account Financial Summary object and predefined Data Processing Engine definitions are the key elements of Financial Summary Rollup. This feature is available in your org without installing the Financial Services Cloud managed package.
products:
  - Financial Services
release: "264"
---
# Financial Summary Rollup Basics

Get to know the essentials about the Financial Summary Rollup feature. The Account Financial Summary object and predefined Data Processing Engine definitions are the key elements of Financial Summary Rollup. This feature is available in your org without installing the Financial Services Cloud managed package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

## Predefined Data Processing Engine Definitions

A set of predefined Data Processing Engine definitions is included out of the box in Financial Summary Rollup and these definitions are of the process type Financial Summary Rollup. These definitions are built to aggregate different financial summaries for a household and for individual clients. For example, the Household Financial Account Summary definition computes individual totals for managed investments, total investments, outstanding credit amounts, financial account values, and financial account balances across all financial accounts associated with a household.

To view the complete list of predefined Data Processing Engine definitions and know their functionality, and to understand the Data Processing Engine definition mapping between the managed package and standard feature, see [Data Processing Engine definition Mapping](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_dpe_mapping.htm&type=5&language=en_US).

Clone, customize, and run these definitions according to your client's business requirements. To make sure that all recent record updates to Financial Services Cloud standard objects are accounted for, create scheduled-triggered flows and run these definitions periodically.

## Account Financial Summary Object

After you run the Data Processing Engine definition, the aggregated results are stored in the account financial summary object records. The Account Financial Summary object contains fields, such as Total Bank Deposit Value, Total Investment Value, Total Investment Value, Total Gross Written Premium Amount, Total Insurance Policy Count to store the aggregated financial information.

#### See Also

- [_Financial Services Cloud Developer Guide:_ Financial Services Cloud Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/fsc_api_access_and_usage.htm)
- [_Salesforce Help:_ Learn about Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_learn_explore.htm&language=en_US)