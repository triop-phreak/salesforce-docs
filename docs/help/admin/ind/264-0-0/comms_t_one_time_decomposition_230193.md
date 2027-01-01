---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebe7376bc99a146a6d53016e6cb0e54e9abfe19f86599331faf94e683a507d91
title: One-Time Decomposition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_one_time_decomposition_230193.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_one_time_decomposition_230193.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e9e3671cc2b6456c6840ddeb62c7b07b8b17bbee02722e9e17079780f8ae427
description: One-time decomposition is also known as Event Service, and allows you to configure a product specification as "not assetizable" for any one-time events, such as customer email notifications.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# One-Time Decomposition

One-time decomposition is also known as Event Service, and allows you to configure a product specification as "not assetizable" for any one-time events, such as customer email notifications.

Considering the example of a Basic Channel Pack with an attribute named TVA Sport, that controls customer access to the TV Sport Application, you may have a new requirement where you need to send an email notification to the customer once the activation is complete. To do this, send some basic information that is sourced from the TV Service. After the email has been sent, you can discard that information, because this is a one-time event.

To address this requirement, you use one of the catalog features where you can configure a product specification as not assetizable. This informs Order Management to not persist the technical product during the assetization process. The assetize auto task doesn't create an inventory item for the product or Fulfillment Request Line.

1. Create a RFS TV Activation Notification technical specification in the product catalog.
2. Mark RFS TV Activation Notification as NotAssetizable.
3. Create a decomposition relationship between TV Service and RFS TV Activation Notification and map the relevant attributes.
    
    ![A chart showing a simple decomposition of a TV offer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_one_time_decomp.png)