---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c8fdbff790a06c362cc1d6059f9bc2085bd9e17fdd42c2c9679703eb90e6b0d
title: Control How Often In-App Messages Appear and Pause or Resume Them from Your Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_pause_resume_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_pause_resume_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d473346681a402d2fdfc1e8c7615c26732a6171854f90ba0cefee73b1651023
description: Set a minimum wait time between displays of the same mobile in-app message so your users don't see it too often. When you pause or deactivate a flow, its in-app messages stop appearing on devices after the next sync. The messages become eligible again when you resume the flow.
products:
  - Cross Cloud
release: "264"
---
# Control How Often In-App Messages Appear and Pause or Resume Them from Your Flows

Set a minimum wait time between displays of the same mobile in-app message so your users don't see it too often. When you pause or deactivate a flow, its in-app messages stop appearing on devices after the next sync. The messages become eligible again when you resume the flow.

**Where:** This change applies to Salesforce Enterprise and Unlimited editions with:

- Marketing Cloud Next Growth and Advanced editions with the Salesforce Foundations add-on
- Marketing Cloud Account Engagement Growth, Plus, Advanced, or Premium editions with the Salesforce Foundations add-on
- Any Marketing Cloud Engagement+ edition with the Salesforce Foundations add-on

**Why**:

With granular timing control and pause and resume, you manage message frequency and availability without editing the flow.

- Space out repeat displays of a high-priority message. While that message waits out its minimum time, other eligible messages can appear.
- Pause a flow to temporarily suspend its in-app messages, and then resume the flow to restore them. The priority and timing rules you configured stay in effect.
- Deactivate a flow to stop its in-app messages from appearing on devices.

#### See Also

- [_Salesforce Help:_ Send Mobile In-App Message Marketing Flow Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_in_app_message.htm&type=5&language=en_US)