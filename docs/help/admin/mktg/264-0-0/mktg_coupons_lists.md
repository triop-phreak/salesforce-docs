---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8932b1f365da629eb9ba111586701c9d8314496aa2967f6cbb9e85aaf019a30
title: Coupon Management in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_coupons_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_coupons_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59ba8a27265ba7978d4ea67f5ada34eeb16998a3dde942486985a8914316c69c
description: Use unique coupon codes in your messages to drive conversions. A Marketing coupon is a list of unique coupon codes that you can assign to recipients in messages.
products:
  - Marketing
release: "264"
---
# Coupon Management in Marketing Cloud Next

Use unique coupon codes in your messages to drive conversions. A Marketing coupon is a list of unique coupon codes that you can assign to recipients in messages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

## Coupon Types

Coupons are of these two types:

- Single-Code: A coupon with one code tied to one promotion.
- Multi-Code: A coupon list that contains multiple codes.
    
    You can create coupons of multi-code type in Marketing Cloud Next.

A coupon's type is set when you create the coupon, and you can't change it later. The Type field appears only when your org is set up for both Commerce and Marketing apps.

## Permission Sets for Coupon Lists

Users with the System Administrator profile, the Marketing Cloud Admin permission set, or Marketing Cloud Manager permission set can see all coupon lists. These same users can create, edit, and delete coupon lists, subject to the business unit rules.

## Business Unit Access for Coupon Lists

This table shows who can view, modify, or delete coupon lists based on your business unit setup.

  
| Business Unit Setup | Who Can View | Who Can Modify or Delete |
| --- | --- | --- |
| You haven't enabled business units | Users with the required permission sets can view all coupon lists. | Users with the required permission sets can modify or delete any coupon list, regardless of who created it. |
| You've enabled business units | Users with the required permission sets can view all coupon lists, regardless of business unit. | Users with the required permission sets can modify or delete a coupon list only if they belong to the business unit assigned to that coupon list. |

After business units are enabled, you can't change the business unit assigned to a coupon list. You can't deactivate a business unit while coupon lists reference it.

- **[Create a Coupon List in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_create_a_coupon_list.htm&release=264.0.0&type=5)**  
    Create a coupon list, upload a list of codes, and then distribute a different code to each recipient in your marketing content.