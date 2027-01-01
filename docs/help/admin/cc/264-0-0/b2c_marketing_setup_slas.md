---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83522a65db8bbaf5254ba94ec4e2f6ca27a7f548410371e16e9b1af348bb4c5e
title: Set Up a SLAS Client for Shopper Consents on PWA Storefront
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_marketing_setup_slas.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_marketing_setup_slas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5379f2f48738f40425722f339bcf25455d1cc0fdf3fc5c37d9fe506f669296a
description: If you have a PWA storefront, set up a Shopper Login and API Access Service (SLAS) client for your B2C Commerce instance to request access tokens.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Up a SLAS Client for Shopper Consents on PWA Storefront

If you have a PWA storefront, set up a Shopper Login and API Access Service (SLAS) client for your B2C Commerce instance to request access tokens.

For information about how to set up a SLAS client to request access tokens for [Shopper Consents APIs](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-consents?meta=Summary), see [Authorization for Shopper APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html). When you are setting up your client, make sure that the client has sfcc.shopper-consents and sfcc.shopper-consents.rw defined in custom shopper scopes.