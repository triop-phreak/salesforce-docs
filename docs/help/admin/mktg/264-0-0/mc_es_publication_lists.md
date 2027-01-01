---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 763a2472b7e82f7019a4fb2a77d13ce957647f16c4c353bdeaa670c2549c5da3
title: Publication Lists in Email Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_publication_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_publication_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a88e40c1f07f3b33068027d066290cba5e877ca8802793cfd2279696d5067572
description: Use publication and suppression lists to manage opt-ins for your email account in Email Studio. Use either publication lists or suppression lists to control how subscribers receive your sends. Choose a publication list when sending email messages and SMS messages to a sendable data extension.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Publication Lists in Email Studio

Use publication and suppression lists to manage opt-ins for your email account in Email Studio. Use either publication lists or suppression lists to control how subscribers receive your sends. Choose a publication list when sending email messages and SMS messages to a sendable data extension.

## Prerequisites

This document is intended for email users who are responsible for sending and managing email and SMS message sending. An understanding of data extensions and the Web Service API may be required when working with publication lists.

## Publication Lists

A publication list helps you manage how subscribers receive several different categories of emails or SMS messages. For example, send newsletters, advertisements, and alerts. Each of these is a different category, so create a separate publication list for each category. When you send a newsletter, associate the send with the newsletter publication list to identify to the system what kind of content is inside the publication.

![publication list process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/mc_email/images/es_publicationlist-process.jpg18611.jpg)

Publication lists help you manage subscribers' unsubscribe or opt-out actions. Having a separate publication list for each communication type enables you to honor an opt-out request from one publication type without unsubscribing that person from all previously subscribed-to publications. If you use only one publication list for all of a subscriber's communications and if that person opts out of one publication, that subscriber will be opted out automatically from all publications. Additionally:

- Use a publication list to filter the audience of an email send, which ensures your publications are sent to the subscribers who want to see them.
- Use a publication list to show and adhere to regulatory compliance to CAN-SPAM laws.
- Use a publication list for each communication type, such as newsletter, weather alerts, and coupons.
- Use a publication list to control who receives particular communications from a company. In Enterprise 2.0, publication lists can be shared between parent and child business units.

- **[Publication Lists in Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_publication_list_in_send.htm&release=264.0.0&type=5)**  
    Send an email or SMS messages using Email Studio in Marketing Cloud Engagement.
- **[Create a Publication List in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_publication_list.htm&release=264.0.0&type=5)**  
    Create a publication list in Email Studio.
- **[Apply a Publication List to a Marketing Cloud Engagement Send](https://help.salesforce.com/s/articleView?id=mktg.mc_es_apply_publication_list_to_send.htm&release=264.0.0&type=5)**  
    Apply publication lists to guided sends, and user-initiated emails in Email Studio.

#### See Also

- [Suppression Lists in Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_suppression_lists.htm&release=264.0.0&type=5 "You can use suppression and publication lists to manage opt-ins in Email Studio for Marketing Cloud Engagement. Use publication lists when you send email and SMS messages to a sendable data extension. Use suppression lists with guided, user-initiated, and triggered email sends.")
- [Enterprise 2.0 Overview](https://help.salesforce.com/s/articleView?id=mktg.mc_es_enterprise_20_overview.htm&language=en_US)
- [Subscriber Filter Unsubscribe Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_es_enterprise_2_0_and_business_units.htm&release=264.0.0&type=5 "Processing unsubscribes for Enterprise 2.0 business units in Marketing Cloud Engagement are set using subscriber filters.")