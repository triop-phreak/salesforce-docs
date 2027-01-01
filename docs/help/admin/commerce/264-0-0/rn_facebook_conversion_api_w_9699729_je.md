---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13bbe2017a2039a4b2671a91eae977ff33f608a867519862c85256ba38a3776b
title: Use Server-Side Activity Tracking for Facebook
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_facebook_conversion_api_w_9699729_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_facebook_conversion_api_w_9699729_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 159d7a924a1451f9a0d77a77f3a99d3a14511f218b5162e7cf2aad48ab1f2138
description: Commerce Cloud customers using the Facebook Dynamic Ads feature can now configure their Commerce Cloud instance to track shopper activity and send data server side to Facebook.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Use Server-Side Activity Tracking for Facebook

Commerce Cloud customers using the Facebook Dynamic Ads feature can now configure their Commerce Cloud instance to track shopper activity and send data server side to Facebook.

Where: Configure the enhancement in Business Manager.

Why: Chrome and other major browsers are retiring support for third-party cookies, which negates the effectiveness of the current pixel based tracking needed for the Facebook Dynamic Ads feature. To address the change, Salesforce now provides server-side activity tracking for Facebook.

How: When enabled in Business Manager, B2C Commerce uses Einstein for Commerce to collect customer data, convert it to the Facebook format, and send it server side.

To enable the feature:

- Enable Einstein for Commerce on your site
- Get the Conversion API access token
- Enable server-side tracking for Facebook in Business Manager