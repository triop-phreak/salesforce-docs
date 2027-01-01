---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f1967cfab5bb70d5eea6bf818139694197368c92daabb1ccf11f83f635ba8ea
title: Use Marketing Cloud Next for Outbound Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_add_outbound_engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_add_outbound_engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc07f32bc5fb135e643adc72a3a7975ee9cbf4bfe66eea031fea51f277ea63dd
description: When you set your communication method as Marketing Cloud, you must add Marketing Cloud Next as an outbound engagement to send emails at different stages of the promotion journey. Emails at the Promotion Launched stage are segment-based and uses Data 360 segments to target the right audience. For all other stages, emails are event-based, that trigger a flow for content distribution.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Use Marketing Cloud Next for Outbound Engagement

When you set your communication method as Marketing Cloud, you must add Marketing Cloud Next as an outbound engagement to send emails at different stages of the promotion journey. Emails at the Promotion Launched stage are segment-based and uses Data 360 segments to target the right audience. For all other stages, emails are event-based, that trigger a flow for content distribution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_note.png)

Note The outbound engagements that you select for each stage are associated with one campaign. All subsequent outbound engagements of the promotion are added to this campaign.

1. On the promotion journey, click the + icon and select a template.
    
    The outbound engagement templates appear based on the promotion configuration. ![Add outbound engagement in the promotion journey view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/referral_add_outbound_engagement.png)
2. Select a template.
    
    The Configure Outreach modal window appears.
3. In the Configure Outreach window:
    
    1. Enter campaign information.
    2. Specify channel information.
    3. For Channels, you can select SMS, Email, or both.
    4. Select the target audience.
    5. Click **Done**.
        
        The campaign generates automated events that trigger a flow for content distribution.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_note.png)
    
    Note You can create a campaign only when you add outbound engagement for the first time.
4. From the editor canvas, preview, test, and then publish your email content.
    
    For more information on email campaigns, see [Send an Email Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_message_quick_start.htm&language=en_US&type=5). For more information on SMS message setup, see [Quick Starts: SMS for Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_quick_start_parent_sms.htm&type=5&language=en_US).
5. Customize the flow as per your requirements and activate it.

To view and edit the campaign details, click the **View Campaign** icon in the promotion journey stages. For example, configure the content of the emails and SMS messages that are sent to friends.

#### See Also

- [_Salesforce Help_: Marketing Campaigns](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_main.htm&language=en_US)
- [_Salesforce Help_: Send an Email Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_message_quick_start.htm&language=en_US)