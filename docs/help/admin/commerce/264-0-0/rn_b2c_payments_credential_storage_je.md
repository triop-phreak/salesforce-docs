---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4a51a97aeb136512b09d618e4fce25a531511552031b1d4d5ba06fadcac3b0b
title: Set Commerce Payment Credential Storage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_payments_credential_storage_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_payments_credential_storage_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ef110efa81c949af4ae59910b016d6d73fa7c71f388c98ca9e9e713d0ce4f2f
description: Commerce Payments now supports payment card credential storage. The Payment card credential storage. There are two settings.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Commerce Payment Credential Storage

Commerce Payments now supports payment card credential storage. The Payment card credential storage. There are two settings.

Save for future off-session use–When active, during checkout, the shopper’s credit card credentials are saved and can be reauthorized for off-session use. For example, use the off-session setting and the script API, to authorize recurring subscription payments or reauthorize payment when order fulfillment is delayed.

Save for on-session use–When active, the shopper’s credit card is saved and used only for the current checkout session.

How: You set Payment Credential Storage in Business Manager. Select **Merchant Tools** | **Ordering** | **Commerce Payments**.