---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a48d2e7b4dd4840ccdf413fdbaf96db9f16f89cf02af2d59d519090a6510fb7a
title: Set Up Record Access Assignment for Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_record_access_assignment_for_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_record_access_assignment_for_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52a8e5dccacb2cb6617a693e3827bbdb3791974b83528506dd68ac3becee1f39
description: Provide users who run the Eligible Promotions and Promotion Evaluation and Execution APIs access to record details. They require access to all records that the APIs return. The integration user runs these APIs when customer carts and activities are managed outside Salesforce on external systems. If your Experience Cloud sites allow customers to view and apply promotions on their carts, you must provide your customers’ Experience Cloud site user access to promotion records. And if your implementation requires users in Salesforce to run the APIs, the users also require access to promotion records.
products:
  - Marketing
release: "264"
---
# Set Up Record Access Assignment for Promotions

Provide users who run the Eligible Promotions and Promotion Evaluation and Execution APIs access to record details. They require access to all records that the APIs return. The integration user runs these APIs when customer carts and activities are managed outside Salesforce on external systems. If your Experience Cloud sites allow customers to view and apply promotions on their carts, you must provide your customers’ Experience Cloud site user access to promotion records. And if your implementation requires users in Salesforce to run the APIs, the users also require access to promotion records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

To learn about how you can provide record access to internal users, integration users, and Experience Cloud site users, see [Set Up Record Access for Your Users](https://help.salesforce.com/s/articleView?id=platform.users_manage_sharing.htm&type=5&language=en_US).

## Object Permissions

To use promotion-related APIs, users require read access to the Rule Library object. Provide the object access through the user’s assigned profile or a permission set.

After you provide the object permissions, provide the record access required for each API.

## Promotions Creation, Promotion Details, Promotion Configuration, Promotion Rule Configuration, Eligible Promotions List, and Clone Promotion APIs

Provide read access to the records of these objects.

- Promotion
- Promotion Party Usage - for enrollment eligibility
- If the promotion is based on a Buy X template type, such as Buy X, Get Discount + Rewards:
    - Product
    - Product Category
    - Product Category Product
- If the promotion eligibility criteria uses sales channels. That is, when the ‘Is the promotion for specific sales channels?’ setting is turned on:
    - Engagement Channel Type
    - Retail Store
    - Retail Store Group Assignment
    - Promotion Channel
- If the promotion eligibility criteria uses a campaign:
    - Campaign Member
    - Campaign
- If the promotion eligibility criteria uses a market segment:
    - Market Segment
    - Promotion Market Segment
- If the promotion uses a coupon:
    - Coupon
- If promotion uses promotions limits:
    - Promotion Limit
    - Promotion Limit Usage

If Loyalty Management is enabled for your org, provide access to these additional objects.

- Loyalty Program
- Loyalty Program Member
- Voucher
- Game Participant
- Game Participant Reward
- Promotion Party Usage Detail
- Promotion Loyalty Partner Product

## Promotion Evaluation and Execution API

Provide read access to the records of these objects.

- Expression Set
- Promotion
- Promotion Execution Evaluation Group
- Promotion Execution Evaluation Group Item
- If promotion uses promotions limits:
    - Promotion Limit
    - Promotion Limit Usage
- Promotion Party Usage
- If the promotion is based on a Buy X template type, such as Buy X, Get Discount + Rewards:
    - Product
    - Product Category
    - Product Category Product
- If the promotion eligibility criteria uses sales channels. That is, when the ‘Is the promotion for specific sales channels?’ setting is turned on:
    - Engagement Channel Type
    - Retail Store
    - Retail Store Group Assignment
    - Promotion Channel
- If the promotion eligibility criteria uses a campaign:
    - Campaign Member
    - Campaign
- If the promotion eligibility criteria uses a market segment:
    - Market Segment
    - Promotion Market Segment
- If the promotion uses a coupon:
    - Coupon

If Loyalty Management is enabled for your org, provide access to these additional objects.

- Loyalty Program
- Loyalty Program Member
- Voucher
- Game Participant
- Game Participant Reward
- Promotion Party Usage Detail
- Promotion Loyalty Partner Product

## Promotion Reward Application API

Provide read access to the records of these objects.

- Promotion
- If promotion uses promotions limits:
    - Promotion Limit
    - Promotion Limit Usage
- Promotion Party Usage
- If Loyalty Management is enabled for your org, provide access to these additional objects.
    - Loyalty Program
    - Loyalty Program Member
    - Voucher
    - Game Participant
    - Game Participant Reward
    - Promotion Party Usage Detail
    - Promotion Loyalty Partner Product
- If the promotion is based on a Buy X template type, such as Buy X, Get Discount + Rewards:
    - Product
    - Product Category
    - Product Category Product
- If the promotion eligibility criteria uses sales channels. That is, when the ‘Is the promotion for specific sales channels?’ setting is turned on:
    - Engagement Channel Type
    - Retail Store
    - Retail Store Group Assignment
    - Promotion Channel
- If the promotion eligibility criteria uses a campaign:
    - Campaign Member
    - Campaign
- If the promotion eligibility criteria uses a market segment:
    - Market Segment
    - Promotion Market Segment
- If the promotion uses a coupon:
    - Coupon

## Promotion Enrollment API

Provide read access to the records of these objects.

- Promotion
- Promotion Party Usage
- Contact
- Account
- Offer, if Offer Management is available in your org.

## Coupon Usage Increase and Coupon Usage Decrease APIs

Provide read access to the records of these objects.

- Coupon
- Coupon Code Redemption

## Promotion Recommendations API

Provide read access to the records of these objects.

- Promotion
- Contact
- If the promotion is for a Community User:
    - User
- If the promotion is based on a Buy X template type, such as Buy X, Get Discount + Rewards:
    - Promotion Product
    - Promotion Product Category
    - Product Category Product
- If the promotion eligibility criteria uses sales channels. That is, when the ‘Is the promotion for specific sales channels?’ setting is turned on:
    - Engagement Channel Type
    - Retail Store
    - Retail Store Group Assignment
    - Promotion Channel
- If the promotion eligibility criteria uses a campaign:
    - Campaign Member
    - Campaign
- If the promotion eligibility criteria uses a market segment:
    - Market Segment
    - Promotion Market Segment
- If the promotion uses a coupon:
    - Coupon
- If promotion uses promotions limits:
    - Promotion Limit
    - Promotion Limit Usage

If Loyalty Management is enabled for your org, provide access to these additional objects.

- Loyalty Program
- Loyalty Program Member
- Voucher
- Game Participant
- Game Participant Reward
- Promotion Party Usage Detail
- Promotion Loyalty Partner Product