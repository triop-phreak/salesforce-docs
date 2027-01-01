---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbb2bfcd7ecc555c4eadeb182215c55ece523fab62b6ae18b8c63f53a30631cc
title: View Ship and Debit Program and Claim Information on Experience Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_view_information_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_view_information_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c39c8b4f5c0c1d980d3a05eeb08ddc1986c9145388b34f07360ddee82bfa25c
description: Partners can view ship and debit information such as ship and debit program and claim details in Experience Cloud sites.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# View Ship and Debit Program and Claim Information on Experience Site

Partners can view ship and debit information such as ship and debit program and claim details in Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Ship and Debit Process Management enabled.</td></tr></tbody></table>

Assign the Ship and Debit Process Management for Experience Cloud Users permission set to partner users. Set up a sharing model so that partners can view the ship and debit programs they’re enrolled in, the associated special pricing terms, and the associated special pricing term benefits. Also, give partners the ability to submit and track ship and debit claims.

Based on your business needs, you can add these Salesforce objects as navigation items in Experience Cloud sites.

 
| Object | Information Shown |
| --- | --- |
| Rebate Program | The ship and debit rebate programs that define the incentive structures for special prices and discounts. |
| Rebate Partner Special Pricing Term | The reference prices or discounts that rebate program members receive as ship and debit rebates. |
| Rebate Partner Special Pricing Term Benefit | The benefit tiers in special pricing terms. |
| Rebate Claim | The claims submitted by the partner for ship and debit rebate programs. |
| Rebate Member Claim Aggregate | The aggregated claim quantities and amounts for rebate members per products. |

![The Rebates tab on the Experience Cloud site showing the options to view programs, documents, and payouts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/view_rebate_program_and_payout_information_on_experience_site.png)