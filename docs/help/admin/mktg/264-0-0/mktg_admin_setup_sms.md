---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c108ec798fd7da60cef9a04cbe7a9fc24076bfbef9712932fb661b5989ceac4
title: Set Up SMS Messages in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_setup_sms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_sms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30dbab0c1a8224febb25a08756a037207465a5d6c34dd5ec2452eafb3d5bc08b
description: When you have the SMS messaging add-on, you can create and send SMS messages from Marketing Cloud Next. Before you can start sending, your business must request and register one or more codes. Short codes and long codes are the numbers associated with incoming and outgoing messages. The registration process can take several weeks, so make sure to plan ahead.
products:
  - Marketing
release: "264"
---
# Set Up SMS Messages in Marketing Cloud Next

When you have the SMS messaging add-on, you can create and send SMS messages from Marketing Cloud Next. Before you can start sending, your business must request and register one or more codes. Short codes and long codes are the numbers associated with incoming and outgoing messages. The registration process can take several weeks, so make sure to plan ahead.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

These requests include all the information that you must create the necessary opt-in, opt-out, and help keywords and meet legal requirements.

## Long Codes

To set up an SMS channel requires requesting the code to send your SMS messages, including any brands or campaigns used as part of your sends. You can request a 10-digit long code in the United States.

10-digit long codes require an associated brand and campaign to send messages. You can’t port an existing 10-digit long code. To use a 10-digit long code in the United States, complete three requests.

- [Brand Request](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_brand_request.htm&language=en_US)
- [Campaign Request](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_campaign_request.htm&language=en_US)
- [Code Request](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_10dlc_request.htm&language=en_US)

## Short Codes

In the United States and Canada, you can now procure short codes by using the self-service procurement process. It’s possible to request a new US or Canadian short code or port an existing short code into your account. The US short codes require an associated brand, and you request campaigns after the brand is verified. Canadian short codes don't require an associated brand or campaign.

- [Guide for Sending SMS Messages to Canada](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_canada.htm&language=en_US)
- [Guide for Sending SMS Messages to the United States](https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_short_code.htm&language=en_US)