---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5429480eb689f817af08a3e058e4ab7e4d80fd1a2a294458a321aeb2f6f92530
title: Import Service Fee Schedules and Rates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_claims_catalog_import_service_fee_schedules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_service_fee_schedules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41e36264aae3b86ab3fd3020a16eff2593157db016a9b8cb9c859c44476dd920
description: Import standard or negotiated fee schedules as price books and associate services with rates by creating price book entries.
products:
  - Public Sector
release: "264"
---
# Import Service Fee Schedules and Rates

Import standard or negotiated fee schedules as price books and associate services with rates by creating price book entries.

Before you begin, complete the steps in [Catalog Services and Pricing Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_prepare_catalog_prereqs.htm&release=264.0.0&type=5 "Enable settings, turn on related features, and assign permissions before you configure claim submissions in Catalog & Pricing in Public Sector.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Product selling models are optional in Product Catalog Management. Don’t create one solely to import a basic service price unless another enabled pricing capability requires it.

1. From Setup, enter **Catalog & Import Settings** in Quick Find and select **Catalog & Import Settings**.
    1. Select **Download CSV templates**.
    2. Select **Download** from the Create Pricebooks and Pricebook Entries template.
2. Complete the template.
3. Select **Home**.
4. Select **Import Data**.
5. From the dropdown menu next to Import, select **Import Using DPE Template**.
6. Select **Upload Files**.
7. Select the file you created earlier, `Create_Pricebook_And_Pricebook_Entries.csv`.
8. Select **Open**.
9. Select **Done**.
10. Select the DPE Definition **BulkCreatePricebookEntriesFromCSV**.
11. Select **Start Import**.
12. Select **Okay**.

The fee schedule and service rates are available as a price book and price book entries. For a negotiated fee schedule, associate the price book with the applicable contract by using your supported contract-management process.

#### See Also

- [Import Service Catalog Data](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_service_catalog_data.htm&release=264.0.0&type=5 "Use Catalog & Pricing templates to import your service catalog data. Import records in dependency order so that referenced records exist before records that depend on them.")
- [Import Provider-Negotiated Service Rates](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_provider_negotiated.htm&release=264.0.0&type=5 "Create a separate fee schedule for rates established by a provider contract or another negotiated arrangement.")