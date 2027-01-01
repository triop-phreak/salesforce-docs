---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 712eab48ceb22d0a7ec9b6b41bac28f6c3f0c9a97c9416850d8e69ef1bf8350f
title: Import Shopper Agent Custom Metadata for SFRA Storefronts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopping_agent_import_custom_metadata_sfra.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_import_custom_metadata_sfra.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b346175d6ceff1b158b2333beb393077053bc07eb0e09501fd6710f7d51c7750
description: For SFRA storefronts on B2C Commerce, site-specific product attributes require specific import and export handling. For best results, import this data manually.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import Shopper Agent Custom Metadata for SFRA Storefronts

For SFRA storefronts on B2C Commerce, site-specific product attributes require specific import and export handling. For best results, import this data manually.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site Development** | **Import & Export**.
2. Under Import and Export Files, click **Upload**.
3. Browse to the custom-objecttype-definitions-shopper\_agent.xml file and click **Upload**.
    
    If the upload is successful, the file appears in the Manage Import Files section.
4. Go back to site\_import\_shopper\_agent/meta/custom-objecttype-definitions-shopper\_agent.xml, and click **Import**.