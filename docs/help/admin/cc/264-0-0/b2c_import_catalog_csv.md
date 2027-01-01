---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af763193f65526be3998a0831e4b330b7acb5703036264a7b3fb31c0695a981f
title: Import Your B2C Commerce Catalog Using a CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_import_catalog_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_import_catalog_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e51def25e4a034e64af156473f74453c8cf48771e5e22e8f8b50cee25992e8c
description: Import a CSV file to update an existing catalog in B2C Commerce Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import Your B2C Commerce Catalog Using a CSV File

Import a CSV file to update an existing catalog in B2C Commerce Business Manager.

Before you import, prepare your CSV file:

- Export the catalog and edit the exported file. Don't create a CSV file from scratch. See [Export Your B2C Commerce Catalog as a CSV File](https://help.salesforce.com/s/articleView?id=cc.b2c_export_a_catalog_as_csv.htm&release=264.0.0&type=5 "A CSV file provides B2C Commerce merchandisers with a simpler, spreadsheet-friendly view of their catalog data.").
- Save the file in UTF-8 format.
- Match the case of attribute names, and use the attribute suffixes described in [B2C Commerce CSV File Technical Details](https://help.salesforce.com/s/articleView?id=cc.b2c_csv_file_technical_details.htm&release=264.0.0&type=5 "Reference information about CSV file structure, special characters, Excel formatting, and injection protection for B2C Commerce catalogs.").

1. Click App Launcher ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Import & Export**.
2. Under Import and Export Files, click **Upload**.
3. In the **Upload File** field, select your CSV file, and then click **Upload**.
4. Click **Back**.
5. Under Catalogs, click **Import**.
6. Select your CSV file.
7. From the **Select Catalog** dropdown, select the catalog to update.
8. Click **Next**.
    
    Business Manager validates the file. Validation can take a few minutes.
9. When validation finishes without errors, click **Import**.

If validation reports errors, download the log file from the Validation Log Messages section.

#### See Also

- [B2C Commerce Product Catalog CSV Files](https://help.salesforce.com/s/articleView?id=cc.b2c_csv_file.htm&release=264.0.0&type=5 "B2C Commerce Business Manager supports importing and exporting your catalogs in XML and CSV format. For an easier to read and edit version, export as a CSV file.")