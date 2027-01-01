---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5136d6c0ceea2dd729968acda122112815bcb823d473c38e5b4a1d0c00763f7
title: Permission Sets for Rebate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_assign_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_assign_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11f0f3ff9c3052aa9add4f9aaa593fe1c869166741ca92fd3a40b1db1f42ddb4
description: Assign permission sets to users to give them access to objects, fields, and features for Rebate Management and related features. Permission sets extend users’ functional access beyond their user profiles but can’t take access away. You can assign multiple permission sets to a user.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Permission Sets for Rebate Management

Assign permission sets to users to give them access to objects, fields, and features for Rebate Management and related features. Permission sets extend users’ functional access beyond their user profiles but can’t take access away. You can assign multiple permission sets to a user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

 
| Permission Set | Who Needs It? |
| --- | --- |
| Rebate Management Admin | Rebate program managers who create rebate programs, enroll members, process the payouts, and apply adjustments to the payout amounts. |
| Rebate Management User | Sales and account managers who view rebate amounts for their members, track accruals, and manage payouts for their members. |
| Rebate Management for Experience Cloud Users | Partner users who use the Experience Cloud site to upload standard rebate claims and proof of sale documents and view payout amounts and program details. |
| Data Pipelines Base User | Users who create, customize, run, and monitor the data processing engine definitions. |

#### See Also

- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)
- [Enable Rebate Management](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_enable_rebate_management.htm&release=264.0.0&type=5 "To access Rebate Management objects in your org, you must enable the feature in Setup. When you enable the feature, the predefined templates for Flow builder, Data Processing Engine, and Batch Management are also available for use. Rebate program managers can create programs and calculate payouts.")
- [Enable Data Pipelines and Features](https://help.salesforce.com/s/articleView?id=xcloud.sdp_setup_enable.htm&type=5&language=en_US)