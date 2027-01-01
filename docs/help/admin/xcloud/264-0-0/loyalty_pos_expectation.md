---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 150a177c03a31b3e19e22f457778d9f5c35e035c1bbf7f5aea4c7e728f185570
title: What to Expect from Loyalty Management Point of Sale API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_pos_expectation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_pos_expectation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d544c6d4e29a7385334a934212bfe6dbd0b292da5181c78ee1c70a92e2ace532
description: This scenario study explains what you can achieve with the Loyalty Management with POS integration through an unlocked package or through a combination of MuleSoft and unlocked package.
products:
  - Loyalty Management
release: "264"
---
# What to Expect from Loyalty Management Point of Sale API

This scenario study explains what you can achieve with the Loyalty Management with POS integration through an unlocked package or through a combination of MuleSoft and unlocked package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions that have Loyalty Management enabled</td></tr></tbody></table>

## Enroll an individual member

Imagine Adam Smith shopping at the NTO Insider store. At the checkout counter, the operator enrolls Adam as a loyalty program member by using the Member Enrollment API.

## Place orders for items purchased at the store

Adam purchases items at the store and the operator bills them through the POS system. The order is processed by using the Order Placement API.

## Get member details

The operator enters the membership number in the POS system and gets member details such as tier, member currency, tier group, and the redemption cost per unit by using the Member Profile API.

## Get voucher details

The operator enters the membership number in the POS system and gets the details of vouchers issued to the member.