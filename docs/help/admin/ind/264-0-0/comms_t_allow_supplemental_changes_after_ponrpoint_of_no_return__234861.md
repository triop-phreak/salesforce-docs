---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46786dad4d77a775082dd11587ba2b4c99ae13e76795d93701488c1f76e7e011
title: Allow Supplemental Changes after PONR (Point of No Return)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_allow_supplemental_changes_after_ponrpoint_of_no_return__234861.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_allow_supplemental_changes_after_ponrpoint_of_no_return__234861.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 120ae99b4a97921d6d91e1b50ca501ab104431f6fc2fc554e970249bf5e59bca
description: As of the Spring '22 release, you can allow an order to be changed, even after an item in the order has reached the point of no return. Select the Force Supplementals option on an order to allow that order to be amended.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Allow Supplemental Changes after PONR (Point of No Return)

As of the Spring '22 release, you can allow an order to be changed, even after an item in the order has reached the point of no return. Select the **Force Supplementals** option on an order to allow that order to be amended.

![Part of the Order screen, with the Force Supplementals check box highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_force_supplementals.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

This option doesn't appear on the order page by default. You can add it to the layout.

If you select the **Force Supplementals** option, the following things happen:

- The **isChangesAllowed** flag is marked as `true` for all order line items and fulfillment request lines.
- No PONR is honored for that order. The order can be amended or canceled at any time until you clear the **Force Supplementals** option.

If you clear the **Force Supplementals** option after having selected it, the following things happen:

- Order Management does not honor the PONR for any item that has already reached the **Running** state. It's as if those items aren't marked as PONR.
- Order Management honors the PONR for all items that haven't yet reached the **Running** state. Those items reach PONR as usual.