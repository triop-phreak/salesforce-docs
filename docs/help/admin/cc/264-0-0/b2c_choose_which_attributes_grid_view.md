---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f433d9e23d67f0bba0725217ae28b84e32d711794dfed9c62cefccbebc5324f2
title: Choose Which Attributes Appear in the Category Grid View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_choose_which_attributes_grid_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_choose_which_attributes_grid_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3c96c74c76beb831a71fbecd5540e04ef67cf5d7b9bcf2e4ff0c7bcb25e1f49
description: By default, products in the B2C Commerce grid view show the product's ID, name, status, and the product attributes catalog, and type. You can modify which product attributes appear on the product tiles.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Choose Which Attributes Appear in the Category Grid View

By default, products in the B2C Commerce grid view show the product's ID, name, status, and the product attributes catalog, and type. You can modify which product attributes appear on the product tiles.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Global Preferences** | **Products**.
    
    You can also select **Merchant Tools** | **site** | **Products and Catalogs** | **Products** and click the **Product Preferences** link.
2. Under Category Product Grid View, select the system and custom attributes you want to appear. Add up to two product tile attributes.
    
    Attribute values render based on their type. The grid view can't show these product attribute types: Image, HTML, Set of Numbers, Set of Strings, Set of Integers, Enum of Strings, Enum of Integers and Password. Attribute values are rendered based on their type, using the following rules.
3. Click **Apply**.