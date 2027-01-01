---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fddd0a8b4cf8b0c0b1f7bfeefe51dc346edf6f290ef0bef7bd1c87decc1ebc30
title: Send Emails with Direct Email Send API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_development_apis_direct_email_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_development_apis_direct_email_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2740d2024af1e8bed19b86c88dd0285112850a49bd5a9fa10368fb4a6b07e922
description: Use Direct Email Send API to send emails to one or more recipients programmatically.
products:
  - Cross Cloud
release: "264"
---
# Send Emails with Direct Email Send API

Use Direct Email Send API to send emails to one or more recipients programmatically.

**Where:** This change applies to Salesforce Enterprise and Unlimited editions with:

- Marketing Cloud Next Growth and Advanced editions with the Salesforce Foundations add-on
- Marketing Cloud Account Engagement Growth, Plus, Advanced, or Premium editions with the Salesforce Foundations add-on
- Any Marketing Cloud Engagement+ edition with the Salesforce Foundations add-on

**Why:** Previously, to send messages from the API in Marketing Cloud Next, you created an on-demand flow, and then used the API to trigger the flow. With Direct Email Send API, you create the send definition for an email, and then send messages when needed, without creating a flow.

**How:** First, create an email send definition, which contains the content, sender profile, and feature configuration for the email. Next, use Direct Email Send API to identify the recipients, preview the message, and send it.

#### See Also

- [_Salesforce Developers_: Send Transactional Messages with Direct Email Send API](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-transactions-messages-direct-send.html)