---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2941da6440e81528b92f263e27a127b8d6a8fc5e676a61ab06f74a76c67e2ae
title: Configure Reply Mail Management for a Unified Messaging Domain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_rmm.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_rmm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b60c37364b8ec8e307b01ece153f6ccd2dca2353a9a42403eeae53ff5d8d729
description: Automatically reply to incoming email messages, delete unwanted responses, and forward messages to a specific inbox to review later.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure Reply Mail Management for a Unified Messaging Domain

Automatically reply to incoming email messages, delete unwanted responses, and forward messages to a specific inbox to review later.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Authenticated Domains, and then select **Authenticated Domains**.
2. Click the dropdown next to the domain you want to use and select **See Details**.
3. Select **Reply Mail Management**.
4. Choose whether to delete automatic replies and out-of-office messages automatically.
5. Choose whether to forward other responses to a specific inbox, then choose the email address to receive the messages.
    
    If you don’t specify an email address, incoming messages are logged and deleted.
6. Save your changes.

After you enable this feature, RMM evaluates all manual replies. If a reply includes any of these terms in the first 200 characters of the email body, the email address that sent the reply is unsubscribed.

- unsub
- unsubscribe
- opt-out
- remove
- stop