---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61a40abf6ec5ace8f07bc0a198823f2cb7ff2cb7f4e7c73d2641720a96b44f1d
title: Payment Sequencing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_payment_sequencing.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_payment_sequencing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29139fe9b33b1fc4ff9a5fcebb15d5a4371ad9c9756388b2d7f22ef2a518b6bd
description: You can control the sequence in which to apply original funds or refund amounts to payment methods. For example, if an order is partially paid with a gift card, you can refund the gift card first, regardless of how the payment amounts were originally distributed. Or, if the order is modified between when different fulfillment groups are fulfilled, you can capture the partial payment amount from the gift card first in the case that a future order fulfillment is canceled, and preserve the full gift card amount.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Payment Sequencing

You can control the sequence in which to apply original funds or refund amounts to payment methods. For example, if an order is partially paid with a gift card, you can refund the gift card first, regardless of how the payment amounts were originally distributed. Or, if the order is modified between when different fulfillment groups are fulfilled, you can capture the partial payment amount from the gift card first in the case that a future order fulfillment is canceled, and preserve the full gift card amount.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Payment sequencing for ensuring funds is available in sandbox orgs. It’s available in production on a rolling basis in Spring ‘26. Contact Salesforce Customer Support for more information.

For information about implementing payment sequencing for ensuring funds and refunds, see [Payment Sequencing](https://developer.salesforce.com/docs/atlas.en-us.order_management_developer_guide_html.meta/order_management_developer_guide_html/order_management_payment_sequencing.htm) in the _Salesforce Order Management Developer Guide_.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")