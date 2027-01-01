---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6921f57207f2b742bebbda88032f0e45cb3c9b0f874dd5498df7ae8a7c4a0522
title: Set Up Compliance BCC in Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_compliance_bcc.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_compliance_bcc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 403d626abdb6e79ac6d9de33db42f9b5ae17e43b5599ae3c9e57f58fa3e49179
description: Send a blind carbon copy (BCC) of every outgoing email to a designated address and control whether individual flows can override the setting. Each email sent to a carbon copy (CC) and BCC recipient consumes a Salesforce Message Credit.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Compliance BCC in Unified Messaging

Send a blind carbon copy (BCC) of every outgoing email to a designated address and control whether individual flows can override the setting. Each email sent to a carbon copy (CC) and BCC recipient consumes a Salesforce Message Credit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:<span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:<span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> Edition or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

Compliance BCC is a client-side convenience, not a guaranteed compliance control. Review these points before you turn it on.

- You can set only one compliance BCC address per org.
- Secure the compliance mailbox the same way that you'd secure any system that receives sensitive customer communications, such as restrict access and monitor for unusual activity.
- The compliance BCC address doesn't represent a person, so it's excluded from consent checks.
- Opens, clicks, unsubscribe requests or other activity that comes from a BCC email are processed like they came from the original email recipient.
- Salesforce can't prevent one-click unsubscribe requests. If the compliance mailbox is compromised, unsubscribe links in the archived emails can get triggered from the inbox.
- A copy of the email isn't saved by Salesforce. If you need an audit-ready record, confirm receipt on your email system independently.

1. From Setup, in the Quick Find box, enter Unified Messaging, and then select **Compliance BCC**.
2. Enter the BCC email address.
    
    Salesforce doesn't validate the email address, so make sure that the email address is correct.
3. Turn on BCC.
    
    It can take up to 1 hour for emails to include the BCC address.
4. (Optional) To let marketers turn off BCC for individual email sends in a flow, select **Allow Overrides**.
    
    Marketers can't change the BCC address. They can only turn BCC off for a particular send in Flow Builder. If you turn off **Allow Overrides**, flows revert to the org-level BCC setting after the change propagates. If overrides aren't allowed, you can see the setting but can't change it.

The Email Engagement DMO now includes a BCC address attribute, which stores the BCC address included on the recipient's email. The system also logs an additional Engagement Email Event for the BCC send itself. The BCC address isn't stored in the BCC field, it's stored in the Sendtime Email Address field instead.

If the Compliance BCC address bounces, future sends will not include a send to the BCC address, but an email will be delivered to the intended recipient. The system sends a not sent event to the Engagement Email DMO, with the BCC address as the Sendtime Email Address.

In Flow Builder, marketers can turn off BCC in the Send Email Message invocable action. If BCC is turned on at org-level, it's turned on for flows. If the override setting is also turned on, marketers can turn it off for specific send.

Active flows keep original settings until finished and event-triggered flows require a restart to pick up the change. See [Send Email Message Marketing Flow Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_email_message.htm&type=5&language=en_US).