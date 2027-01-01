---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d25474b3ba6ceef5763eaa127c79a25a1843f91ad1554d5985ae4c6fd9c02091
title: Set the Tax Class Attribute Value
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_set_tax_class_id_attribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_set_tax_class_id_attribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecc7c29956e76a992509eb3be4f829e3591b77ea26f9701b784af2dfa5a072c0
description: Set the attribute localizedTaxClassId attribute on the B2C Commerce Business Manager Product Detail page or use the catalog Import and Export process.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set the Tax Class Attribute Value

Set the attribute localizedTaxClassId attribute on the B2C Commerce Business Manager Product Detail page or use the catalog Import and Export process.

**Business Manager Product Detail Page**

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site****Products and Catalogs** | **Products**.
2. Search for your product.
3. On the Product Detail page, click the **Localized Tax Class ID** dropdown and select an option.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note The options depend on the Tax Classes established for your site.
4. Click **Apply**.
5. (Optional) You can also set the tax class attribute using the catalog Import and Export.
    
    Add the following lines to your xml file.
    
    `<localized-tax-class-id xml:lang="x-default">standard</localized-tax-class-id>`
    
    `<localized-tax-class-id xml:lang="fr-FR">exempt</localized-tax-class-id>`