---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a904c6b63053ba71622a65b35f9aa82049083f1eaab3dc3be02c66e59de9879c
title: OCAPI Cross Device Activity Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_10_w_7925659_cross_device_activity_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_10_w_7925659_cross_device_activity_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbc933abf6387b3f6f7e1887855210dcef4c34cf25afd81fdb6a6e47956c0001
description: OCAPI supports correlating data across devices for guests and logged in customers, which applies to both client and server side activities.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# OCAPI Cross Device Activity Tracking

OCAPI supports correlating data across devices for guests and logged in customers, which applies to both client and server side activities.

How:

Client side activities use the `visit_id` as an identifier for guest users. After the user logs in, use a combination of `hashed_login + visit_id`.

Server side activities Use the `visit_id` as an identifier for guest users. After the user logs in, use a combination of `hashed_login + visit_id`.