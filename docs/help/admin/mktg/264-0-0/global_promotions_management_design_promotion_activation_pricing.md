---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab053cef69dc4d4fae6363b57f9ee4cc9e0ea0e2c01b906308561cb490c94a63
title: What Happens After Pricing Promotion Activation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_activation_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_activation_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43bde7175a0fa614219e067ba225d747ba92c6a4695ff8e520911e7dbe5ef8c9
description: When you activate a promotion that uses the pricing promotion template, a set of records is created and associated with the promotion record. The associated records track the promotion’s eligibility criteria and limits. If a pricing promotion is associated with a Marketing Cloud Engagement business unit and you activate the promotion’s launch email, a journey is automatically created for the promotion in the business unit.
products:
  - Marketing
release: "264"
---
# What Happens After Pricing Promotion Activation

When you activate a promotion that uses the pricing promotion template, a set of records is created and associated with the promotion record. The associated records track the promotion’s eligibility criteria and limits. If a pricing promotion is associated with a Marketing Cloud Engagement business unit and you activate the promotion’s launch email, a journey is automatically created for the promotion in the business unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

## Review the Promotion’s Eligibility Records

On the Eligibility tab of the promotion record, you can review:

- The list of products and categories that are eligible for the promotion
- The list of channels that are eligible for the promotion
- The list of Data Cloud segments that consist of the promotion’s target audience

If your promotion’s target audience belongs to a campaign, then the campaign is associated with the promotion by using the Campaign field in the promotion record.

## Review the Promotion’s Enrollment Requirement Status

On the Overview tab of the promotion, check the promotion’s eligibility for enrollment and its enrollment window.

## Review the Promotion’s Limit Records

On the Limits tab of the promotion record, review the details of each promotion-level limit and customer-level that you have set for the promotion.

## Review the Promotion's Journey

On the Journeys Dashboard of the Engagement business unit associated with the promotion, you can view the promotion's journey. To help you uniquely identify your promotion's journey, the journeys are named as Launch Promotion and suffixed with the ID of the promotion. The journeys contain only one activity, the launch email. The journey automatically sends the promotion launch email to the promotion’s target audience.

After the journey is created, you receive an in-app notification in Salesforce CRM org. You also get an in-app notification if the journey isn’t created in the Engagement business unit due to an error.