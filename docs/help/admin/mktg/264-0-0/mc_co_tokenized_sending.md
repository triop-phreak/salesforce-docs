---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a0ff92a9c91cf78f173385f3465337c33b171073f5006cf68a941800c385327
title: Tokenized Sending Across Clouds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_tokenized_sending.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_tokenized_sending.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 950bf518f0ca5bc10851445d359f34c9fbe0179967297647f9475a545389ad25
description: Tokenized Sending lets you use data for your messages that is deemed too sensitive to store in Salesforce due to laws, regulations, or security policies. To protect sensitive information across clouds, use tokenized sending with Marketing Cloud Connect for Marketing Cloud Engagement.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Tokenized Sending Across Clouds

Tokenized Sending lets you use data for your messages that is deemed too sensitive to store in Salesforce due to laws, regulations, or security policies. To protect sensitive information across clouds, use tokenized sending with Marketing Cloud Connect for Marketing Cloud Engagement.

For example, sensitive information can include:

- Personally Identifiable Information (PII)
- Protected Health Information (PHI)
- Any other information you prefer to retain on your own servers

The tokenized sending process transmits information from your data systems to Engagement at send time using an API call. Data is never stored in Salesforce. Instead, your Salesforce org stores a single token, resembling a standard email address, per subscriber. Each token can contain a collection of attributes about that subscriber. Sensitive data received from the token exchange is discarded from memory and not retained in Marketing Cloud. However, all tracking and deliverability data is available in Engagement, identified by the subscriber key.

If tokenized sending is provisioned for your account, keep these considerations in mind when using it with Marketing Cloud Connect.

- Recommended for use only with new accounts.
- Works with all Engagement account types using subscriber keys.
- Contact, Lead, and Person Account records in Sales and Service Clouds must use the token as the main email address.

Review all other Engagement considerations and best practices for tokenized sending.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_warning.png)

Warning When using tokenized sending with Marketing Cloud Connect, the standard email address field for contacts and leads is populated with a token. This token can cause non-Engagement (traditional CRM) emails to not send correctly. To avoid disruption if you enable tokenized sending, send all emails from Sales or Service Cloud through Marketing Cloud Connect or send directly from Engagement.

#### See Also

- [Tokenized Sending](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_tokenized_sending1.htm&language=en_US)