---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9473fc2b8ddf0e1ea2c0e6779b82c0eb82b0de11f929c0098a4175570bb65829
title: Member Referral Codes Generation Using Quick Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/member_referral_code_quick_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.member_referral_code_quick_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec384070207a1c6eeb60cb1ba51d279f7872000757068337e21558a4ea88dd14
description: Customer service representatives and loyalty program managers can generate referral codes for members at the request of members.
products:
  - Loyalty Management
release: "264"
---
# Member Referral Codes Generation Using Quick Action

Customer service representatives and loyalty program managers can generate referral codes for members at the request of members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

The Generate Referral Code quick action on Loyalty Program Member records allows customer service representatives and loyalty program managers to generate referral codes for members. If a Loyalty Program Member record doesn’t have a referral code, the action generates a referral code and adds it to the Referral Code field. If a Loyalty Program Member record already has a referral code, the action generates a new referral code that overwrites the existing referral code.