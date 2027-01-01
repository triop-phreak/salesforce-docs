---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bc045d08ffee44da8111ad2606767fe6ee55ebc1f4c0b0401a19d93c6054f0c
title: Set Up Email Carbon Copy in Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_cc.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_cc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d59427b41a80c916fcafa2a5d9c04c4ce3119e7159c54c6f4e22056347c86b2
description: Set up email carbon copy (CC) for your marketers to send copies of emails to external and internal recipients. Both the primary recipients and the CC recipients can see who's copied on the message. Each email sent to a CC recipient consumes a Salesforce Message Credit, in addition to credits for the primary recipient.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Email Carbon Copy in Unified Messaging

Set up email carbon copy (CC) for your marketers to send copies of emails to external and internal recipients. Both the primary recipients and the CC recipients can see who's copied on the message. Each email sent to a CC recipient consumes a Salesforce Message Credit, in addition to credits for the primary recipient.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> Edition or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

For internal employees to receive CC emails, make sure that their email addresses are added to an authorized email domain for your organization. If authorized domains aren’t set, then all recipients are considered as external recipients.

You can send CC emails to these recipients.

- External recipients: Copy stakeholders from the customer’s organization, such as an executive assistant or other staff. In this case, the primary recipient and CC recipients are from the same organization.
- Internal recipients: Copy team members in emails to your customers. In this case, the primary recipient and CC recipients are from different organizations.

1. From Setup, in the Quick Find box, enter Unified Messaging, and then select **Send Settings**.
2. Configure CC for external recipients:
    1. Turn on email CC.
    2. Set the maximum number of CC recipients from 1 through 10.
        
        The default value is 5.
3. Configure CC for internal recipients:
    1. Turn on internal recipients.
    2. Select whether to check consent for internal employees.

In Flow Builder, marketers can add CC addresses in the **Send Email Message** invocable action. See [Send Email Message Marketing Flow Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_email_message.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note If the email to the primary recipient isn’t sent, for example if the primary address has a hard bounce or lacks required consent, the CC recipients aren’t sent that message. However, if there’s a failure while sending emails to the primary recipient at run time, CC emails are sent.