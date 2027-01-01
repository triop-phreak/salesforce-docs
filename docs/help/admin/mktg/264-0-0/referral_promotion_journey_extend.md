---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad2358316326676bb16d2bcc86c2e5ec02a76b52caa6358aab5c3ca5601fd552
title: Customize Promotion Journeys in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_promotion_journey_extend.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_journey_extend.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f573650f770d01cd878d951888d3bc0d3a097adde7d7c9739ec76741e61d29d0
description: The journeys that are created in Referral Marketing’s connected Marketing Cloud Engagement org for activated promotions can be customized after a promotion is activated. The journeys can be customized based on the promotion’s marketing and communications strategy. For example, you can add a push notification to the journeys.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Customize Promotion Journeys in Marketing Cloud Engagement

The journeys that are created in Referral Marketing’s connected Marketing Cloud Engagement org for activated promotions can be customized after a promotion is activated. The journeys can be customized based on the promotion’s marketing and communications strategy. For example, you can add a push notification to the journeys.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## How Can You Customize Journeys

If you want to customize a journey, first find the journey on the Journeys Dashboard in the Engagement business unit associated with the promotion. Each journey name consists of the name of the promotion stage that it represents and is suffixed with the code of the promotion that it belongs to.

After you open the journey, create another version of the journey. Customize the new version based on your requirements and activate the version. Also, ensure that the version that was automatically created is paused.

If a promotion is deactivated and updated in the Referral Marketing org, and then activated again, another version is created for each journey of the promotion. The new journey versions don’t contain your customization. In this case, create another version and copy the customizations from the version where you previously added your changes and add them to the version that you created. Again, ensure that you activate the version that you want to run and pause the versions that you don’t want to run.

## How Can You Customize Emails

Promotion journeys consist of the emails that were activated for the promotion. The emails are saved as email templates in the business unit associated with the promotion and can be accessed from Content Builder in Engagement. Each email template is named the same as its name on the promotion’s guided flow and is suffixed with the code of the promotion that it belongs to.

You can open the email template and customize them based on your requirements. And the changes are automatically populated in the active version of the journey that the email template is used in.

If a promotion is deactivated and its emails are updated in the Referral Marketing org, and then the promotion is activated again, the Engagement email templates are updated with the changes. And the changes that you made in Engagement are lost. If you customize the email templates in Engagement, make sure that you copy over those changes when editing the email template in the Referral Marketing org.

## What are the Considerations for Customization

If you customize the journeys and email templates in Engagement, the customizations don’t sync back to the related referral promotion’s configuration and to the related email templates in the Referral Marketing org.

You must not customize these things in journeys and email templates:

- Names of the journeys and email templates
- Entry event configuration of the journeys and the associated data extensions

#### See Also

- [_Salesforce Help_: Email Templates in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.email_templates_lightning_parent.htm&language=en_US)
- [_Salesforce Help_: Create Emails in Content Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_create_emails.htm&language=en_US)