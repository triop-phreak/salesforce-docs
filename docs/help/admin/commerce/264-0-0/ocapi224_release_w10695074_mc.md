---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c5e7cdb4ab6016dc93a2fb571ded1708c88d640c45577dfc1f655481a16bef1
title: Get More Functionality with OCAPI 22.4
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/ocapi224_release_w10695074_mc.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.ocapi224_release_w10695074_mc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a8ddc363c567d3d324ccebc431e1c82908d04a0c8fef995700783d0b8aff33b
description: With the release of OCAPI 22.4, new functionality has been added to some Data and Shop APIs. You can now search and sort creation_date and lastmodified_date in more Data API searches. In Shop API, use the new guest flag for the Order response document to determine whether the order was created by a guest or a registered customer.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Get More Functionality with OCAPI 22.4

With the release of OCAPI 22.4, new functionality has been added to some Data and Shop APIs. You can now search and sort `creation_date` and `lastmodified_date` in more Data API searches. In Shop API, use the new `guest` flag for the Order response document to determine whether the order was created by a guest or a registered customer.

How: Search and sort `creation_date` and `lastmodified_date` in these Data API searches.

- `/order_search`
- `/product_search`
- `/customer_lists/{customer_list_id}`
- `/customer_search`
- `/custom_objects_search`
- `/{object_type} /catalog_search`