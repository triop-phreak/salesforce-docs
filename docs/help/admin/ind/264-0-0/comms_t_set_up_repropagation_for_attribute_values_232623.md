---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65cf6e570fde2546a6746f172e8f1238a56caabd55c71829794787f27c9f5d6d
title: Set Up Re-­Propagation for Attribute Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_set_up_repropagation_for_attribute_values_232623.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_repropagation_for_attribute_values_232623.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e35574ac06ac704a52193aed83d5f6d6d45bd9c0512b417bdc19ff837182a8ad
description: Order Management Plus allows re-propagation of mapped characteristics on technical (downstream) order items. This is because some attributes might be completed as a result of the information received once callbacks are finished or a task is completed.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Re-­Propagation for Attribute Values

Order Management Plus allows re-propagation of mapped characteristics on technical (downstream) order items. This is because some attributes might be completed as a result of the information received once callbacks are finished or a task is completed.

To set up re-propagation for attribute values, create a new item implementation.

1. From the App Launcher, begin typing Item Implementation, then click **Item Implementations** from the list.
    
    ![An image highlighting a search for item implementation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_search_item_implementation.png)
2. Click New.
3. In the New Item Implementation dialog box, in the **Item Implementation** field, type a name for the implementation, then in the **Thor Implementation** field, enter this string: http://product-autotasks/propagateToFrLine

All attributes defined in all corresponding decomposition relationships are re-propagated.