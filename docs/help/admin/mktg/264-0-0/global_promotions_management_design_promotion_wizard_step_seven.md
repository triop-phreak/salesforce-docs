---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bf6bb816f516dec4621498caff67c60516a4e1aca6fb7b18e7122b42937863d
title: Review and Activate Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_step_seven.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_seven.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1882a5d3bf5d16a6b7eeffd031b045a067b48deed274a77248676166d15b382
description: On the Review and Activate step of the wizard, marketing managers can review the promotion’s complete configuration before they activate the promotion. If the promotion needs a business executive’s approval before activation, marketing managers can save the promotion.
products:
  - Marketing
release: "264"
---
# Review and Activate Promotion

On the Review and Activate step of the wizard, marketing managers can review the promotion’s complete configuration before they activate the promotion. If the promotion needs a business executive’s approval before activation, marketing managers can save the promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

To change the promotion after reviewing its details, marketing managers can go back and update the steps that they want to change. After a promotion is activated, the promotion is ready for customers to use. Activate the promotion only when you want customers to start to use the promotion.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_important.png)

Important After you activate a promotion, don't edit any records that are associated with the promotion. The promotion's existing rule doesn't reflect changes to these records. To change an activated promotion, deactivate it, make your changes, and then activate it again.

Review the impact of different activation methods on your promotion's configuration and eligibility fields to ensure that your promotion functions correctly.

   
| Method | PromotionConfig Updated | Eligible Fields Updated | Recommended For |
| --- | --- | --- | --- |
| Wizard Activation | Yes | Yes | Single promotions |
| UI Checkbox Activation | No | No | Not Recommended |
| S-Object Insert/Update | No | No | Not Recommended |
| GET/POST Business API | Yes | Yes | Single promotions |