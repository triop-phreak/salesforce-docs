---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a573a7c5bc329169194a4150899cf0cc667164addbb2bdaf4e02dbfb73d6a268
title: Create customer groups based on a Data Cloud Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_create_customer_groups_based_on_a_data_cloud_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_create_customer_groups_based_on_a_data_cloud_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 685f070b554e787195bb8fb24ffc23934a812470e635751d6a91c3022ccde610
description: You can use guest shopper segments created in Data Cloud in your B2C Commerce guest shopper campaigns.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create customer groups based on a Data Cloud Segment

You can use guest shopper segments created in Data Cloud in your B2C Commerce guest shopper campaigns.

**How:** Start by creating a guest shopper segment. See [Create a Segment in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&type=5&language=en_US). Use the

```
SalesOrderCustomer
```

data stream for the data segment. Set a rule to identify customers in the `SalesOrderCustomer` data stream whose Anonymous flag is equal to true.

In Business Manager, **Administration** | **Global Preferences** | **Locales**. Use the data cloud segment to create a customer group as a target audience for campaigns and promotions.

#### See Also

- [Activate Data Cloud Guest Shopper Segments in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_activate_data_cloud_guest_shopper_segments_in_b2c_commerce.htm&language=en_US)