---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bc778ed327356490d9f32ed3edd9e63aab2d47f31ba51dd5dd806cdb9fd3b19
title: Automatic Linking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_automatic_linking.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_automatic_linking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8575ec27a43759cfeb88e5d02f60f59843900a1b5550e2b98eadfb7a187455b3
description: When you add a source product, Salesforce links it automatically to an eligible related product if only one match exists.
products:
  - Media Cloud
release: "264"
---
# Automatic Linking

When you add a source product, Salesforce links it automatically to an eligible related product if only one match exists.

Automatic linking follows these rules:

- Salesforce links the source product automatically only when exactly one eligible related product is already in the cart for the same recipient.
- Salesforce evaluates linking once, when you add the source product (after the save completes), not while you configure the product or each time you edit it.
- Salesforce never adds a missing related product for you. It links only to products that are already in the cart.
- If two or more related products are eligible, Salesforce doesn't link automatically. Use Manage Links to select the product to link.
- Automatic linking also applies to optional relationships when a single eligible candidate exists. You can unlink it if you don't want it, and only the nonblocking indicator remains.
- Automatic linking doesn't run again after you unlink and later add another candidate. In that case, use Manage Links.

When automatic linking succeeds, a confirmation appears on the line items table, and the Linked Products column updates for the source product.

For example, a rep adds Home Internet to a quote that already contains one eligible Wi-Fi Gateway within the same quote. Salesforce links the gateway automatically because there is exactly one match. If the quote contains two eligible gateways, such as one for the living room and one for a home office, the rep opens Manage Links and selects the gateway that belongs with Home Internet. This prevents the service from being associated with the wrong device.