---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f699327848a3a618694a5cc921b2978711cf392b504aa70179d036189ec04c9e
title: Archive Outbound Emails with Compliance BCC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_email_compliance_bcc.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_email_compliance_bcc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3058776817293a57607d1e4a7ab19ab48e064e4e593613988bfb890c5cd5b09e
description: Send a copy of every outgoing email to a designated email address for archival and regulatory purposes. Configure a default blind carbon copy (BCC) address at the org level. You can also control whether individual campaigns can override the setting. Each email sent to a carbon copy (CC) and BCC recipient consumes a Salesforce Message Credit.
products:
  - Cross Cloud
release: "264"
---
# Archive Outbound Emails with Compliance BCC

Send a copy of every outgoing email to a designated email address for archival and regulatory purposes. Configure a default blind carbon copy (BCC) address at the org level. You can also control whether individual campaigns can override the setting. Each email sent to a carbon copy (CC) and BCC recipient consumes a Salesforce Message Credit.

**Where:** This change applies to Salesforce Enterprise and Unlimited editions with:

- Marketing Cloud Next Growth and Advanced editions with the Salesforce Foundations add-on
- Marketing Cloud Account Engagement Growth, Plus, Advanced, or Premium editions with the Salesforce Foundations add-on
- Any Marketing Cloud Engagement+ edition with the Salesforce Foundations add-on

**How:** From Setup, under Unified Messaging, go to Compliance BCC. Enter your BCC email address, and then turn on BCC. Optionally, allow campaign-level overrides so that marketers can turn off BCC for specific email sends in a flow.

#### See Also

- [_Salesforce Help:_ Set Up Compliance BCC](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_compliance_bcc.htm&type=5&language=en_US)