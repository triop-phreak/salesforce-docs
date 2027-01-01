---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1c5544746f3c663e21fca55c1fbe9d6b7434c6d4fa2482c71d1746f885edea0
title: Change Customer Passwords with the Headless Commerce API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_change_customer_password_b2c_21_3_w8722575_as.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_change_customer_password_b2c_21_3_w8722575_as.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 251e80b82b1a7c124992ef4e70fa61fdde106baea36deaafd5c9cc64ef3851f1
description: To provide this functionality, we updated the OCAPI Shop API PUT customers/{customer_id}/password endpoint to change the password in the PUT call instead of in the afterPUT hook. The Headless Commerce API doesn’t allow hooks. Also, the dw.ocapi.shop.customer.password.afterPUT_v2 extension point replaces the dw.ocapi.shop.customer.password.afterPUT extension point. If you have customizations for this resource, update your code accordingly.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Change Customer Passwords with the Headless Commerce API

To provide this functionality, we updated the OCAPI Shop API `PUT customers/{customer_id}/password` endpoint to change the password in the PUT call instead of in the afterPUT hook. The Headless Commerce API doesn’t allow hooks. Also, the `dw.ocapi.shop.customer.password.afterPUT_v2` extension point replaces the `dw.ocapi.shop.customer.password.afterPUT` extension point. If you have customizations for this resource, update your code accordingly.

#### See Also

- [Shop API Customers Resource](https://documentation.b2c.commercecloud.salesforce.com/DOC3/topic/com.demandware.dochelp/OCAPI/current/shop/Resources/Customers.html)