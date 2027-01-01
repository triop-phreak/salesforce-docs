---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cf32563fcdb30286b1c57980e4055d2306848c4bf203aa345afe1cbd0e07f0d
title: Create a SLAS Client to Access Shopper APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopping_agent_create_private_slas_client.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_create_private_slas_client.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9650f62b8a3625242796fd39e17a10e5fd7207444b3e649982091bca5017a6f
description: To give the agent secure access to the Shopper APIs, create a Shopper Login and API Access Service (SLAS) client and secret. The agent uses the SLAS client and secret to obtain a SLAS token for authorized calls to the APIs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a SLAS Client to Access Shopper APIs

To give the agent secure access to the Shopper APIs, create a Shopper Login and API Access Service (SLAS) client and secret. The agent uses the SLAS client and secret to obtain a SLAS token for authorized calls to the APIs.

1. Locate and copy your Organization ID and Short Code of your B2C Commerce instance.
    1. Log in to Business Manager.
    2. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then go to **Administration** | **Site Development** | **Salesforce Commerce API Settings**.
        
        ![Salesforce Commerce API Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_agent_orgid_shortcode.png)
2. Go to [Shopper Login and API Access Service (SLAS) Overview](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas.html), and follow the steps to create the right client type for your situation.

#### See Also

- [Find Your Org ID and Short Code in Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_locate_orgid_short_code.htm&language=en_US)
- [Authorization for Shopper APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html)
- [Authorization Scopes Catalog](https://developer.salesforce.com/docs/commerce/commerce-api/guide/auth-z-scope-catalog.html)
- [What Are Agents?](https://help.salesforce.com/s/articleView?id=ai.copilot_overview.htm&language=en_US)
- [The Building Blocks of Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_building_blocks.htm&language=en_US)