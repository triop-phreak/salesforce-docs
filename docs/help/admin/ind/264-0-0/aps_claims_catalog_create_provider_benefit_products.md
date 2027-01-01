---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8eaff28ba105a2ac8a54577baa6b505f13b720187a867366666205252418aec
title: Create Provider Products and Benefit Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_claims_catalog_create_provider_benefit_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_create_provider_benefit_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 302a6e1f1028b265c91f97aa596cfb8adfbaee9328d357bd196f710ad02c4511
description: Associate services with the providers that deliver them and the benefits that cover them.
products:
  - Public Sector
release: "264"
---
# Create Provider Products and Benefit Products

Associate services with the providers that deliver them and the benefits that cover them.

Before you begin, complete the steps in[Catalog Services and Pricing Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_prepare_catalog_prereqs.htm&release=264.0.0&type=5 "Enable settings, turn on related features, and assign permissions before you configure claim submissions in Catalog & Pricing in Public Sector.").

Create Provider Product and Benefit Product records to associate services with the providers that deliver them and the benefits that cover them. Provider Product records can also define an effective period or exclude a provider from delivering a service.

1. Create Provider Products
    1. From the App Launcher enter **Provider Products** and select it.
    2. Select **New**.
    3. Enter the Provider.
    4. Enter the Product.
    5. Enter a **Start Date** and **Time**.
    6. Enter a **End Date** and **Time**.
    7. Mark **Excluded** if the provider is prevented from delivering this service. (Optional)
    8. Select **Save**.
2. Create Benefit Products
    1. From the App Launcher enter **Benefit Products** and select it.
    2. Select **New**.
    3. Enter the **Product**.
    4. Enter the **Benefit**.
    5. Mark **Active**. (Optional)
    6. Select **Save**.

#### See Also

- [Import Service Catalog Data](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_service_catalog_data.htm&release=264.0.0&type=5 "Use Catalog & Pricing templates to import your service catalog data. Import records in dependency order so that referenced records exist before records that depend on them.")
- [Import Services as Products](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_services_as_products.htm&release=264.0.0&type=5 "Import agency services as reusable Product records before importing catalog assignments, attributes, or rates that refer to them.")