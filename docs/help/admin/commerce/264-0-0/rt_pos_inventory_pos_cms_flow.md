---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0710f7c07118416fdd8f47a7920d432e21e1848442b30f77df839ff1d8a6f868
title: Manage Inventory Restrictions in Point of Sale CMS and App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_pos_cms_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_pos_cms_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dabb102688cb8492cbd1c294470d94e9e8d67286bbda81303d237943945d634
description: View how inventory restrictions are managed in Point of Sale CMS and the Point of Sale (POS) app.
products:
  - Commerce
release: "264"
---
# Manage Inventory Restrictions in Point of Sale CMS and App

View how inventory restrictions are managed in Point of Sale CMS and the Point of Sale (POS) app.

## CMS Store-to-Store Transfer

If trying to create a Store-to-Store Transfer in the CMS, you'll receive an error if the receiving store has a rule for the receiving product and the receiving location.![Point of Sale CMS showing an error in the Inventory Management page for invalid input when trying to do a store-to-store transfer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_store_to_store_cms.png)

## POS App Store-to-Store Transfer

If trying to create a Store-to-Store Transfer in the app, you’ll receive an error if the receiving store has a rule for the receiving product and the receiving location.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Inventory restrictions are only applied to the receiving store, not the sender's store.

![The POS app showing an error for invalid input when trying to do a store-to-store transfer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_store_to_store_pos.png)

## POS App Corporate Transfers

If trying to create a Corporate Transfer in the app, you’ll receive an error if the receiving store has a rule for the receiving product and receiving location.

## POS App Return to Vendor Transfers

If trying to create a Return to Vendor Transfer in the app, you’ll receive an error if the receiving store has a rule for the receiving product and the receiving location.

## POS App Advanced Ship Notice (ASN) Receivings

If an ASN is created and if trying to receive it, you’ll receive an error if the receiving store has a rule for the receiving product and the receiving location.

## POS App Blind Receivings

If trying to receive a Blind Receiving, you’ll receive an error if the receiving store has a rule for the receiving product and receiving location.

## POS App Purchase Orders

If a purchase order is submitted, you’ll receive an error if the receiving store has a rule for the receiving product and the receiving location.