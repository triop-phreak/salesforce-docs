---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e6054a4fd11d226f84b9f6bdfd44454937309f6877f2a90c66b93aba68d9c46
title: Configure Domains for Dynamic Reply and CC Addresses in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_authorized_email_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_authorized_email_domains.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdca8cc21866337384a256cc2129f7db803a23e9bc8e45f9961d32696bfca451
description: To use a dynamic reply-to or CC address in your marketing emails, add and verify an authorized email domain. After you create and verify a domain, you can use any email address on that domain as a dynamic reply-to or CC address.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure Domains for Dynamic Reply and CC Addresses in Marketing Cloud Next

To use a dynamic reply-to or CC address in your marketing emails, add and verify an authorized email domain. After you create and verify a domain, you can use any email address on that domain as a dynamic reply-to or CC address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> Edition or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

In Marketing Cloud Next, authorized email domains aren’t the same as authenticated domains. Authenticated domains are domains that you use to send emails from Marketing Cloud Next to your customers. Authorized domains are domains that you allow Marketing Cloud Next to use with CC or dynamic reply-to addresses in your emails.

The domain you use for CC and dynamic reply-to addresses doesn’t need to match the subdomain that you use to send emails. For example, the authenticated domain that you use to send emails can be `mail.example.com`, and your authorized email domain can be `example.com`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note

If you use [Reply Mail Management](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_rmm.htm&release=264.0.0&type=5 "Automatically reply to incoming email messages, delete unwanted responses, and forward messages to a specific inbox to review later.") (RMM), you don’t need to configure an authorized email domain. RMM generates a system-managed reply address.

## Verify Ownership of an Email Domain for Marketing Cloud Next

To set up and verify an authorized email domain, see [Set Up an Authorized Email Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&language=en_US).

When you verify an email domain, Marketing Cloud Next can use any address on that domain as a dynamic reply-to or CC address. Also, if you use other Salesforce products such as Sales Cloud or Service Cloud, users on an authorized email domain can send email from that address through Salesforce without additional verification.

#### See Also

- [Set Up Email Carbon Copy in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_cc.htm&release=264.0.0&type=5 "Set up email carbon copy (CC) for your marketers to send copies of emails to external and internal recipients. Both the primary recipients and the CC recipients can see who's copied on the message. Each email sent to a CC recipient consumes a Salesforce Message Credit, in addition to credits for the primary recipient.")
- [Configure Reply Mail Management for a Unified Messaging Domain](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_rmm.htm&release=264.0.0&type=5 "Automatically reply to incoming email messages, delete unwanted responses, and forward messages to a specific inbox to review later.")