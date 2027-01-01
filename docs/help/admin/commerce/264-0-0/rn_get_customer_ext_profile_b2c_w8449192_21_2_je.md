---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9ee2631f6070bee58a9e21ee53d65a06c2a76f12cc0ea33602fcb0b0d13ecec
title: Determine Whether a Customer Has an External Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_get_customer_ext_profile_b2c_w8449192_21_2_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_get_customer_ext_profile_b2c_w8449192_21_2_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d39e7a55e8ea577d1b416cfd52078b5bbc862c15d6d8e960a1749cac3227c776
description: If your client application authenticates customers through an external Identification Provider (IDP) such as Google or Facebook, each customer needs an external profile. You can now make a GET call to the Shop API customers/ext_profile endpoint to determine whether customer has an external profile.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Determine Whether a Customer Has an External Profile

If your client application authenticates customers through an external Identification Provider (IDP) such as Google or Facebook, each customer needs an external profile. You can now make a GET call to the Shop API customers/ext\_profile endpoint to determine whether customer has an external profile.

How: Include the `authentication_provider_id` and `external_id` in the URL.

For example, `GET https://hostname:port/dw/shop/v21_2/customers/ext_profile?external_id=user123&authentication_provider_id=Google`