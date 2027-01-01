---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e90ab1291a210af7452805300661e00aabb2419863301cef1602abb019e069e4
title: Personalize Triggered Sends with Object Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_triggered_sends_that_leverage_custom_or_related_object_data_for_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_triggered_sends_that_leverage_custom_or_related_object_data_for_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99bb3d3dda79fd2b9e2fe20263717037de5832010f79d5f75e7b204d251b5e88
description: Use standard and custom object data to personalize triggered sends through Marketing Cloud Connect for Marketing Cloud Engagement.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Personalize Triggered Sends with Object Data

Use standard and custom object data to personalize triggered sends through Marketing Cloud Connect for Marketing Cloud Engagement.

You need permission to create data extensions in Engagement and to understand how to use triggered sends. This functionality requires Marketing Cloud Connect version 5.496 or later.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Custom objects require a lookup relationship to a Contact record.

1. **[Create a Triggered Send Data Extension](https://help.salesforce.com/s/articleView?id=mktg.mc_co_create_triggered_send_data_extension.htm&release=264.0.0&type=5)**  
    For this Marketing Cloud Connect for Marketing Cloud Engagement tutorial example, create a dynamic triggered send for new and closed cases using the same email content and triggered send definition.
2. **[Create a Personalized Email with Standard Object Data](https://help.salesforce.com/s/articleView?id=mktg.mc_co_create_personalized_email.htm&release=264.0.0&type=5)**  
    For this Marketing Cloud Connect for Marketing Cloud Engagement tutorial example, create a personalized email from a case with standard object data using AMPscript.
3. **[Create a Personalized Email with Custom Object Data](https://help.salesforce.com/s/articleView?id=mktg.mc_co_personalized_email_with_custom_object_data.htm&release=264.0.0&type=5)**  
    For this Marketing Cloud Connect for Marketing Cloud Engagement tutorial example, create a personalized email from a case with custom object data using AMPscript.
4. **[Create a Personalized Triggered Send](https://help.salesforce.com/s/articleView?id=mktg.mc_co_create_personalized_triggered_send.htm&release=264.0.0&type=5)**  
    For this Marketing Cloud Connect for Marketing Cloud Engagement tutorial example, create a triggered send with personalization from a case and a custom object.