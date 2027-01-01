---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e078c7f5d71066227f62181fa3f4fff2dbe231cc881884dc3eb5b9d27f75bd2d
title: B2C Commerce Product Catalog CSV Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_csv_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_csv_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f087ec871c8d16c79076abb3651f75a0aadbf8acb61b6095feb98388c20a46a1
description: B2C Commerce Business Manager supports importing and exporting your catalogs in XML and CSV format. For an easier to read and edit version, export as a CSV file.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Product Catalog CSV Files

B2C Commerce Business Manager supports importing and exporting your catalogs in XML and CSV format. For an easier to read and edit version, export as a CSV file.

CSV (comma-separated values) is a simpler, more spreadsheet-friendly format than XML. Use CSV when you want to edit catalog data in a tool like Excel or a text editor. CSV supports fewer features than XML, so not all XML functions are available in CSV.

The CSV export includes product attributes (system, custom, site-specific, and localized) and references to variation products, variation groups, and products in product sets.

The CSV format doesn’t support:

- Bundled products
- Category assignments
- Classification categories
- Images
- Product options
- Product detail page meta tag rules
- Product links
- Variation of attributes and attribute values

- **[Import Your B2C Commerce Catalog Using a CSV File](https://help.salesforce.com/s/articleView?id=cc.b2c_import_catalog_csv.htm&release=264.0.0&type=5)**  
    Import a CSV file to update an existing catalog in B2C Commerce Business Manager.
- **[B2C Commerce CSV File Technical Details](https://help.salesforce.com/s/articleView?id=cc.b2c_csv_file_technical_details.htm&release=264.0.0&type=5)**  
    Reference information about CSV file structure, special characters, Excel formatting, and injection protection for B2C Commerce catalogs.