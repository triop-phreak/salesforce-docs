---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 495c2e96b992f705453ac190cba3d28a708fb7978c3a4559b7436611070eee8b
title: Advocate Enrollment by Using Refer A Friend Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_program_config_enrollment_widget.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_enrollment_widget.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 391968a5ad978609a74a13b44174a8ec9227b33aa6a9c8d689d7061eb891ada6
description: The Refer A Friend widget is available with every referral promotion and the marketing manager can customize the widget based on the brand’s requirements. The widget lets advocates join the promotion and refer their friends. The widget also lets new customers sign up with the brand, join the promotion, and then refer their friends. You can embed the widget on Experience Cloud sites and on external websites.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Advocate Enrollment by Using Refer A Friend Widget

The Refer A Friend widget is available with every referral promotion and the marketing manager can customize the widget based on the brand’s requirements. The widget lets advocates join the promotion and refer their friends. The widget also lets new customers sign up with the brand, join the promotion, and then refer their friends. You can embed the widget on Experience Cloud sites and on external websites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Embed Widget on Experience Cloud Site

After the marketing manager customizes the Refer A Friend widget for a promotion, the widget must be activated. Activated widgets are available as FlexCard components on the Experience Cloud site builder.

Admins can embed the widget’s FlexCard on the brand’s Experience Cloud site. See [Add a FlexCard to an Experience Cloud Page](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_flexcard_to_an_experience_page_25183.htm&language=en_US).

## Embed Widget on External Site

After the marketing manager customizes the Refer A Friend widget for a promotion, the widget must be downloaded. The widget is downloaded as a FlexCard Lightning Web Component (LWC) and the marketing manager can share the downloaded files with the admin.

The admin can use OmniOut to embed the widget on an external site. To learn how to embed widgets by using OmniOut, see [Add a FlexCard LWC to OmniOut](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_flexcard_lwc_to_omniout.htm&language=en_US).

## Track Referral Emails Sent by Advocates from the Widget

After a customer or an advocate joins a referral promotion by using the Refer A Friend widget, they can send referral emails to their friends. To learn how advocate referrals are tracked, see [How Activities are Tracked in Referral Marketing](https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_activities_explain.htm&release=264.0.0&type=5 "A referral promotion must track activities that advocates and their referred friends complete through the promotion's stages. For activities in each stage, a set of records is created or updated, and emails are sent to either the advocates or their referred friends.").

An advocate can send referral emails to 10 friends at a time by using the Refer A Friend widget. The program manager can set a limit on the number of friends that the advocate can refer each day. For example, if the limit is five, the advocate can send the referral email to only five friends in a day. If the limit is 15, the advocate can send the referral email to ten friends first and then send the email to five more friends.

## Watch and Learn

To learn how to embed widgets on Experience Cloud sites and external sites, watch [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/resources-global/_corporate/images/play_btn.png) Embed Widgets](https://salesforce.vidyard.com/watch/mLa4EzCT7E8XFgpePYeYdp)

#### See Also

- [_Salesforce Help_: Widgets](https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_wizard_step_content_widget.htm&release=264.0.0&type=5 "Every referral promotion comes with a widget that allows advocates to sign up for the promotion and then send referral emails and SMS messages to their friends.. The widget also allows people visiting the brand’s site to sign up with the brand and then join the referral promotion. After you customize the widget based on the brand’s guideline, admins can embed the widget’s flexcard on Experience Cloud sites or external sites. On the Referral Promotion guided flow, the widget is placed in the Promotion Launched stage.")