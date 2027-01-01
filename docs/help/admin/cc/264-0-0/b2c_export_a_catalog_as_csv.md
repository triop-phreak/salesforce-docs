---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b570afc40807fb77683b9d46fed9164ee7061384ab7971f25e3d282a39e971aa
title: Export Your B2C Commerce Catalog as a CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_export_a_catalog_as_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_export_a_catalog_as_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a61657a24c64e372bf3af420a20387fa08f5f40014c5457d7dea561124d04d8
description: A CSV file provides B2C Commerce merchandisers with a simpler, spreadsheet-friendly view of their catalog data.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Export Your B2C Commerce Catalog as a CSV File

A CSV file provides B2C Commerce merchandisers with a simpler, spreadsheet-friendly view of their catalog data.

1. Click App Launcher ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Import & Export**.
2. Under Catalogs, select **Export**.
3. Select a catalog and enter a name for the file in the Export File field.
4. Select **Also export as a CSV file**.
5. Select the Locale and Site to download your catalog from. Your selection determines which version of the localizable and site-specific values appear in the file.
6. Select whether your report includes columns with product set, variation product, and variation group IDs.
7. Select which data attributes you want in your file. Each attribute is a separate column.
8. Click **Export Entire Catalog** or **Export Specific Products**.
    
    On the Products and Catalogs Import & Export page, both files show in the Status section.

To update your catalog with your edits, see [Import Your B2C Commerce Catalog Using a CSV File](https://help.salesforce.com/s/articleView?id=cc.b2c_import_catalog_csv.htm&release=264.0.0&type=5 "Import a CSV file to update an existing catalog in B2C Commerce Business Manager."). For file format and special character details, see [CSV File Technical Details](https://help.salesforce.com/s/articleView?id=cc.b2c_csv_file_technical_details.htm&release=264.0.0&type=5 "Reference information about CSV file structure, special characters, Excel formatting, and injection protection for B2C Commerce catalogs.").

#### See Also

- [B2C Commerce Product Catalog CSV Files](https://help.salesforce.com/s/articleView?id=cc.b2c_csv_file.htm&release=264.0.0&type=5 "B2C Commerce Business Manager supports importing and exporting your catalogs in XML and CSV format. For an easier to read and edit version, export as a CSV file.")