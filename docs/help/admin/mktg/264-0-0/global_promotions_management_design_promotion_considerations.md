---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: caf24193eb194aa7e524a86b93001592d4242481e6129e07ebd3eab5c118934f
title: Things to Keep in Mind Before Creating Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f82e6c27891ed249bef88c91026406d475511be50517a7cb77ae8c25cde73d0c
description: Before marketing managers create promotions, they must make sure that admins complete the required setup. Marketing managers must also understand what types of promotions they can create.
products:
  - Marketing
release: "264"
---
# Things to Keep in Mind Before Creating Promotions

Before marketing managers create promotions, they must make sure that admins complete the required setup. Marketing managers must also understand what types of promotions they can create.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

## Setup Prerequisite

Before a marketing manager creates a promotion, the admin must complete these setup tasks:

  
| Setup Task | What It Does | Resource |
| --- | --- | --- |
| Turn on the setting to automatically generate voucher codes | Generates a code for vouchers that are issued to customers. | [Enable Automatic Generation of Voucher Codes](https://help.salesforce.com/s/articleView?id=xcloud.voucher_code_generation_setting.htm&type=5&language=en_US) |
| Provide access to objects and fields required to create promotions | Marketing managers can perform all the steps of the Quick Promotion wizard, and save and activate their promotions. | [Role-Based Permissions for Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_permissions.htm&type=5&language=en_US) |
| Connect a Marketing Cloud Engagement business unit with Global Promotions Management | Marketing managers can select the business unit that the promotion belongs to. | [Connect Global Promotions Management with Marketing Cloud Engagement Business Unit](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_org_connection_setting.htm&type=5&language=en_US) |
| Set up Global Promotions Management context definition | Marketing managers can design pricing promotion rules that are based on the company's promotion requirements and add product attribute-based promotion rule eligibility criteria. Admins and the marketing manager decide which custom promotion information to display to customers. | [Set Up Custom Context Definition for Your Company's Promotions](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_context_service_extend.htm&type=5&language=en_US) |

## Design Prerequisite

If you want to provide vouchers or games as rewards, create them before you design your promotions. See [Add Your Company’s Voucher Definitions](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_vouchers_definition.htm&type=5&language=en_US) and [Create Games and Add Rewards](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_games_definition_reward.htm&type=5&language=en_US).

## Quick Promotion Wizard

To create promotions, you can launch the Quick Promotion wizard by using the Promotion button on the Promotion Console home page.

## Promotion Drafts

At each step of the Quick Promotion guided flow, marketing managers can save the promotion as a draft. If you save a promotion to draft, the user who is working on the promotion can move to another tab, or log out and come back to complete the promotion later. Other users in the company who have access to the promotion can also review and edit draft promotions.

## Salesforce Org Limits

Keep these limits in mind when you create promotions:

- An Salesforce org can have up to 6,250 active promotions.
- You can apply promotions to carts that have up to 1,000 line items.