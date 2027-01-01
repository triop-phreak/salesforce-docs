---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 678dcb051afdddf74b6bf0698238d479a34c72d2ec3dd76614de43a07759a944
title: Shipping Method Restrictions Validated by Shipment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_shipping_method_validation_b2c_21_1_w8366858_as.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_shipping_method_validation_b2c_21_1_w8366858_as.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 525a942e5349c6b1fa0a36b8c98079320e9a20516e81c9211bbfbb9ed1d92ad9
description: When an order includes multiple shipments, a non-default shipment can now use a shipping method that isn't allowed for a product in the default shipment. The reason is that the basket process now validates a shipment’s shipping method only against the products in that shipment. Previously, it validated each shipping method against the products in the default shipment. If a product in the default shipment was excluded from a shipping method, then attempting to use that method in any shipment caused an Invalid Shipping Method error.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Shipping Method Restrictions Validated by Shipment

When an order includes multiple shipments, a non-default shipment can now use a shipping method that isn't allowed for a product in the default shipment. The reason is that the basket process now validates a shipment’s shipping method only against the products in that shipment. Previously, it validated each shipping method against the products in the default shipment. If a product in the default shipment was excluded from a shipping method, then attempting to use that method in any shipment caused an Invalid Shipping Method error.

Where: This API is available in the Salesforce B2C Commerce 21.1 release.