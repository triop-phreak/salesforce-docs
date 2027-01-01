---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2cecf12efb66dd21e5fcf5e2276415f9f50286e0740e7dd0d1d1ed40517214f
title: Design Distribution Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_step_six.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_six.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f04521c8e4c0f25e50c4c8fb228e98b7fd623b1a1983920e4747c48db3a351d
description: On the Design Distribution Assets step of the wizard, marketing managers can design and activate the launch email for pricing promotions. Marketing managers get a predefined email and they can customize the email based on the promotion’s branding requirements. To personalize the email for customers, marketing managers can add promotion and contact merge fields.
products:
  - Marketing
release: "264"
---
# Design Distribution Assets

On the Design Distribution Assets step of the wizard, marketing managers can design and activate the launch email for pricing promotions. Marketing managers get a predefined email and they can customize the email based on the promotion’s branding requirements. To personalize the email for customers, marketing managers can add promotion and contact merge fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

The Design Distribution Assets step is only available if you:

- Select a Marketing Cloud Engagement business unit for the promotion
- Create promotion rules using one of these types of templates:
    - Cart Promotions
    - Line Level Promotions
    - Unit Price Promotions
    - Combo Promotions
    - Custom Promotions

![Promotion launch email](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_wizard_step_six.png)

## Organization-Wide Email Address for Sender (1)

The promotion is sent from an organization-wide email address that the admin sets up. If you don’t find the email address that you want to use, ask your Salesforce admin to add the email address as an organization-wide email address.

## Merge Fields for Email Body (2)

The email includes a list of Contact object and Promotion object merge fields that you can add to the email body. The merge fields resolve to the value of the fields in the context of the customer who receives the email and in the context of the promotion that the email belongs to.

## Email Activation (3)

After you design the promotion, activate the email. Only activated promotion launch emails are sent to customers. The email is automatically sent using the Engagement feature Journey Builder. After you activate the promotion, the Launch Promotion journey is automatically created in the promotion’s Engagement business unit.

The journey sends emails to only the customers that you select as the promotion’s target audience in the Define Promotion Eligibility step of the guided flow.

#### See Also

- [_Salesforce Help_: Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&type=5&language=en_US)