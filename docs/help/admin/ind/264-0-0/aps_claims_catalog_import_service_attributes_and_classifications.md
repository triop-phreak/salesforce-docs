---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fc7cd9b90ba1b169cdce8b41a9671f8b70c1656b69c2a63f3442a56c1d31144
title: Import Service Attributes and Classifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_claims_catalog_import_service_attributes_and_classifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_service_attributes_and_classifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f85eb2af4b1efe7666cf1bbf5993d6dbf78add3ef50c26e0768478f05e164a2
description: Import attributes and their supported values, organize the attributes into categories and classifications, and assign them to services.
products:
  - Public Sector
release: "264"
---
# Import Service Attributes and Classifications

Import attributes and their supported values, organize the attributes into categories and classifications, and assign them to services.

Before you begin, complete the steps in [Catalog Services and Pricing Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_prepare_catalog_prereqs.htm&release=264.0.0&type=5 "Enable settings, turn on related features, and assign permissions before you configure claim submissions in Catalog & Pricing in Public Sector.").

1. From Setup, enter **Catalog & Import Settings** in Quick Find and select **Catalog & Import Settings**.
    1. Select **Download CSV templates**.
    2. Select **Download** from the Create Attributes template.
2. Repeat the steps for:
    1. Create Attribute Categories and Assign Attributes
    2. Create Product Classifications and Assign Attributes
    3. Create Products and Assign Attributes
    4. Create Catalogs, Categories, and Assign Products
3. Complete the templates.
4. Select **Home**.
    1. Select **Upload Files**.
    2. Select the CSV, `Create_Attributes.csv`.
5. Select **Import Data**.
6. From the dropdown menu next to Import, select **Import Using DPE Template**.
7. Select **Open**.
8. Select **Done**.
9. Select the Data Processing Engine Definition (DPE) **BulkCreatePricebookEntriesFromCSV**.
10. Select **Start Import**.
11. Select **Okay**.
12. From the dropdown menu next to Import, select **Import Using DPE Template**.
13. Repeat the steps to import the templates in this order:
    1. `Create_AttributeCategories_Assign_Attributes.csv`
    2. `Create_ProductClassifications_Assign_Attributes.csv`
    3. `Create_AttributeCategories_Assign_Attributes.csv`
    4. `Create_Products_Assign_Attributes.csv`

#### See Also

- [Import Service Catalog Data](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_service_catalog_data.htm&release=264.0.0&type=5 "Use Catalog & Pricing templates to import your service catalog data. Import records in dependency order so that referenced records exist before records that depend on them.")
- [Import Service Fee Schedules and Rates](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_service_fee_schedules.htm&release=264.0.0&type=5 "Import standard or negotiated fee schedules as price books and associate services with rates by creating price book entries.")