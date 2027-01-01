---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6cf45731e8e37f34f60468f1b476e5f14b06fc5f7ac9420168aefa3fe7fc892
title: Promotion FAQs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_promotion_faqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_faqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b7327e218b54bdd826d4a4c8486671387dc367a7cdf01cbbb8a292ad797a6d0
description: Review the frequently asked questions about referral promotions and understand how you can work around some of the limitations.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Promotion FAQs

Review the frequently asked questions about referral promotions and understand how you can work around some of the limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Can I Update the Content or HTML of Promotion Emails?

Yes, the emails that you customize and activate for your promotions are stored in the Referral Marketing org as email templates. You can update the content or the HTML of the promotion emails based on your brand’s requirements. Before you update the activated emails of a promotion, ensure that the promotion isn’t activated. After you update the emails, activate the promotion. This ensures that the journeys and email templates that are created in the connected Marketing Cloud Engagement business unit associated with the promotion contain your changes.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip To customize an email after you design the promotion and activate the emails that you require for it, go to the Promotion Stage Email template list view. Open the email template of the promotion email that you want to update. You can update the email content from the Message Content section. To update the HTML of the email, switch to the source view in HTML Value.

To help you identify the email template for a promotion email, the email template name consists of the name of the promotion stage that the email template belongs to and the promotion’s code.

## Can Promotion Emails be Sent Without a Connected Engagement Business Unit?

We recommend that you connect Referral Marketing with at least one Engagement business unit and send promotion emails in a journey.

Reminder emails aren’t available for you to customize and use in your referral promotion communication if Referral Marketing isn’t connected to Engagement.

## Can I Select a Campaign That Consists of Leads as a Promotion’s Target Audience?

No, the target audience of a promotion is always advocates who have a Contact record in the org. If you select a campaign to filter a promotion’s target audience, the campaign members must be contacts.

## What Happens if the Org Reaches the Promotion Template Limit?

Email templates are automatically created for all stages of a promotion when a promotion is activated. The email templates are used to send emails to advocates and their referred friends. To stay within the email template limit, delete the email templates that belong to the promotions that are past their end date or were created for testing purposes. Trial and free orgs can store up to 500 email templates. To increase the email template limit for your org, contact Salesforce Customer Support.

## Are Emails, Journeys, and Data Extensions Automatically Deleted When I Delete a Promotion?

No, you must manually delete emails, journeys, and data extensions that are created for promotions after you delete the promotion. If you deactivate a promotion, its journeys automatically stop running in Engagement.

#### See Also

- [_Salesforce Help_: Email Templates in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.email_templates_lightning_parent.htm&language=en_US)
- [_Salesforce Help_: Journeys and Messages](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_builder.htm&language=en_US)