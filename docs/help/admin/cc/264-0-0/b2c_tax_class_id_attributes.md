---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0902a589f8ce30a88de48787da3e4c04ffaa4724850fe0e0d0eb58315ddb8bb9
title: Tax Class ID Attributes in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_tax_class_id_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_tax_class_id_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2d4177b21908a1615b8f15ef7aaf204245815a7493e4d999e7985613e156563
description: "B2C Commerce has two system object attributes for managing product tax rates on your storefront: legacy taxClassId and localizedTaxClassId."
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Tax Class ID Attributes in B2C Commerce

B2C Commerce has two system object attributes for managing product tax rates on your storefront: legacy taxClassId and localizedTaxClassId.

The taxClassId is the default for Salesforce Reference Architecture (SFRA) and SiteGenesis sites. The localizedTaxClassId is a flag setting that you turn on in Business Manager. The taxClassId and the localizedTaxClassId don’t run in parallel. Provide values for both attributes, but only the active attribute is used.

## taxClassId Attribute

The taxClassID is a product attribute. Use the taxClassID attribute to assign a tax class to a product SKU for your site. For example, you can set the taxClassID for a product as Standard or Exempt. The taxClassId attribute setting is the same for that product at all locales the site serves. To assign a different tax class for a locale, use the taxClassID to map a tax class for the required product SKUs.

If the localizedTaxClassId attribute flag is turned off, then the taxClassId attribute is used. The taxClassId has the following impacts on your site implementation.

**Business Manager**–The taxClassId field shows on the Product Detail page. You can change the value from the dropdown. The value options depend on the values defined for the tax class.

**Product Catalog Export**–If the export passes an attribute value for the localizedTaxClassId, the attribute value shows in the export file. If the export passes a taxClassId attribute value exists, the value also shows in the export file.

**Order Processing**–During cart checkout, the taxClassId is used.

## localizedTaxClassId Attribute

Use the localizedTaxClassId attribute to operate one site across multiple locales and assign a different tax class ID value for product SKUs in different locales. For example, your site sells imported cheese at multiple locales. The locales your site serves have different tax rates on imported cheese. Use the localizedTaxClassId to set a different tax class for your cheese SKUs based on each locale.

The localizedTaxClassId is designed to support both tax class scenarios:

- One site with one tax rate for a product
- One site with multiple locale-specific tax rates for a product

For a new site that serves multiple locales with different tax classes for the same products, B2C Commerce recommends using the localizedTaxClassId instead of the legacy taxClassId.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Sites that use the legacy taxClassId can turn on the localizedTaxClassId flag. If your site has product SKUs that are mapped to the taxClassId for specific locale tax handling, change the mapping so that the products are mapped to the localizedTaxClassId.

## The localizedTaxClass Attribute Flag

You turn on the localized TaxClassId attribute flag by clicking App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then going to **Business Manager** | **Global Preferences** | **Settings** | **Products**. Turning on the flag modifies the following processes in your site implementation.

**Business Manager**–The legacy localizedTaxClassId field replaces the taxClassId field on the Product Detail page. The field default value is set to Undefined. You can change the value from the dropdown. The value options depend on the values defined for the tax class.

**Product Catalog Export**–If the export passes an attribute value for the taxClassId, the value shows in the export file. If the export passes a localizedTaxClassId attribute value, the value also shows in the export file.

**Order Processing**–During cart checkout, the localizedTaxClassId is used. The attribute value is based on the locale for the request from the storefront.

- **[Set the Tax Class Attribute Value](https://help.salesforce.com/s/articleView?id=cc.b2c_set_tax_class_id_attribute.htm&release=264.0.0&type=5)**  
    Set the attribute localizedTaxClassId attribute on the B2C Commerce Business Manager Product Detail page or use the catalog Import and Export process.