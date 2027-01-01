---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 138a68f051fa10bc982dde9f4e9b1e83f029f092f2edb9a26eb37c674ffbead8
title: Import Provider-Negotiated Service Rates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_claims_catalog_import_provider_negotiated.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_provider_negotiated.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d48f999715921758ddabda64e791e3e6dfba4814ec1d9616f769102b36ae7426
description: Create a separate fee schedule for rates established by a provider contract or another negotiated arrangement.
products:
  - Public Sector
release: "264"
---
# Import Provider-Negotiated Service Rates

Create a separate fee schedule for rates established by a provider contract or another negotiated arrangement.

Before you begin, complete the steps in [Catalog Services and Pricing Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_prepare_catalog_prereqs.htm&release=264.0.0&type=5 "Enable settings, turn on related features, and assign permissions before you configure claim submissions in Catalog & Pricing in Public Sector.").

1. From From Setup, in Quick Find, enter **Catalog & Pricing Import Settings**.
2. Select **Download CSV Templates**
3. Download `Create Pricebook and Pricebook Entries`.
4. Complete the template.
5. From the App Launcher, enter **Product Catalog Management** and select **Product Catalog Management**.
6. Select **Import**.
7. From the dropdown menu next to Import, select **Import Using DPE Template**.
8. Select **Upload Files**.
9. Select the file you created earlier, `Create_Pricebooks_PricebookEntries.csv`.
10. Select **Open**.
11. Select **Done**.
12. Select the DPE Definition **BulkCreatePricebookEntriesFromCSV**.
13. Select **Start Import**.
14. Select **Okay**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note A price book’s name doesn’t associate it with a provider. Use the applicable contract and provider-contract records to maintain the relationship.

#### See Also

- [Import Service Catalog Data](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_service_catalog_data.htm&release=264.0.0&type=5 "Use Catalog & Pricing templates to import your service catalog data. Import records in dependency order so that referenced records exist before records that depend on them.")
- [Import Service Fee Schedules and Rates](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_service_fee_schedules.htm&release=264.0.0&type=5 "Import standard or negotiated fee schedules as price books and associate services with rates by creating price book entries.")