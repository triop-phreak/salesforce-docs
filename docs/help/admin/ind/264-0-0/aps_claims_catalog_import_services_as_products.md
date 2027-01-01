---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b21f04959805876e9cf2606b8ee68e54d321d4475ca374bf51cbc0b1cfdf482e
title: Import Services as Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_claims_catalog_import_services_as_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_services_as_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a7ba1cf56fee726f0aa88b34e30cd370ccdd86fdbc0fe9fd934a60938b3acb9
description: Import agency services as reusable Product records before importing catalog assignments, attributes, or rates that refer to them.
products:
  - Public Sector
release: "264"
---
# Import Services as Products

Import agency services as reusable Product records before importing catalog assignments, attributes, or rates that refer to them.

Before you begin, complete the steps in [Catalog Services and Pricing Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_prepare_catalog_prereqs.htm&release=264.0.0&type=5 "Enable settings, turn on related features, and assign permissions before you configure claim submissions in Catalog & Pricing in Public Sector.").

Use a stable, unique Product Code as the service code. Enter a name and description that distinguish the service from similar services, and activate the Product only when the service is ready for use.

1. From Setup, enter **Catalog & Import Settings** in Quick Find and select **Catalog & Import Settings**.
2. Select **Download CSV templates**.
3. Select **Download** from the Create Products and Assign Attributes template.
4. Complete the template and save it as `Create_Service_Records.csv`
5. Select **Home**.
6. Select **Import Data**.
7. From the dropdown menu next to Import, select **Import Using DPE Template**.
8. Select **Upload Files**.
9. Select the file you created earlier, `Create_Service_Records.csv`.
10. Select **Open**.
11. Select **Done**.
12. Select the DPE Definition **BulkCreatePricebookEntriesFromCSV**.
13. Select **Start Import**.
14. Select **Okay**.

#### See Also

- [Import Service Catalog Data](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_service_catalog_data.htm&release=264.0.0&type=5 "Use Catalog & Pricing templates to import your service catalog data. Import records in dependency order so that referenced records exist before records that depend on them.")
- [Import Service Attributes and Classifications](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_service_attributes_and_classifications.htm&release=264.0.0&type=5 "Import attributes and their supported values, organize the attributes into categories and classifications, and assign them to services.")