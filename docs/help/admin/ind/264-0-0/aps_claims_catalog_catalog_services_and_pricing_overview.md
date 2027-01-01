---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48561aa359f8b5729898e0c66df3e8e452c212277bfaceb46e207ebd5c07b277
title: Catalog & Pricing in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_claims_catalog_catalog_services_and_pricing_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_catalog_services_and_pricing_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5036a12beb99dee48a04958af0511657d7456832e48d8a945d912f611ff639a2
description: Use Catalog &Pricing to define and organize agency services, maintain standard and negotiated rates, and associate services with benefits and providers.
products:
  - Public Sector
release: "264"
---
# Catalog & Pricing in Public Sector

Use Catalog &Pricing to define and organize agency services, maintain standard and negotiated rates, and associate services with benefits and providers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Public sector agencies maintain catalogs of the services that they authorize and fund. They also maintain standard rates and rates negotiated through provider contracts. Catalog & Pricing brings this information into Salesforce so that agency employees can use consistent service and pricing data when they administer benefits, validate invoices, adjudicate claims, and authorize payments.

Catalog & Pricing uses Product Catalog Management to represent services, organize them into catalogs, describe their attributes, and assign rates. Public Sector records associate those services with benefits and service providers.

## How Catalog & Pricing Works

A service is stored as a product. A product catalog groups related services, and product categories organize services within the catalog. You can attribute definitions and classifications to provide reusable descriptions of service characteristics. Price books represent fee schedules, and price book entries associate services with their rates.

Provider Product and Benefit Product records connect catalog information to providers and benefits. Together, these records provide structured data for service delivery, claims, invoices, and payments.

For example, a healthcare agency can define:

- **Define a service:** Create a counseling service, assign attributes that describe it, place it in a behavioral health category, and establish a standard rate.
- **Configure delivery and payment:** Maintain a different contracted rate in a separate fee schedule, then associate the service with an eligible benefit and the provider that delivers it.

## Catalog & Pricing Capabilities

Salesforce admins can:

- Define services and reusable service attributes.
- Organize services into catalogs, categories, and subcategories.
- Maintain standard and provider-negotiated fee schedules.
- Associate services with the benefits that cover them.
- Associate services with the providers that deliver them.
- Import supported catalog and pricing records from CSV files.

- **[Catalog Services and Pricing Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_prepare_catalog_prereqs.htm&release=264.0.0&type=5)**  
    Enable settings, turn on related features, and assign permissions before you configure claim submissions in Catalog & Pricing in Public Sector.
- **[Public Sector Service Catalog Data Model](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_service_catalog_data_model.htm&release=264.0.0&type=5)**  
    Learn how Salesforce records represent agency services, catalogs, rates, providers, and benefits.
- **[Standard and Negotiated Fee Schedules](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_standard_and_negotiated_fee_schedules.htm&release=264.0.0&type=5)**  
    Use separate price books to maintain standard agency rates and rates negotiated through provider contracts or other agreements.
- **[Plan Your Service Catalog Implementation](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_plan_service_catalog_implementation.htm&release=264.0.0&type=5)**  
    Plan how your agency identifies, organizes, describes, and prices services before creating or importing catalog records.
- **[Import Service Catalog Data](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_service_catalog_data.htm&release=264.0.0&type=5)**  
    Use Catalog & Pricing templates to import your service catalog data. Import records in dependency order so that referenced records exist before records that depend on them.

#### See Also

- [Import Service Catalog Data](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_service_catalog_data.htm&release=264.0.0&type=5 "Use Catalog & Pricing templates to import your service catalog data. Import records in dependency order so that referenced records exist before records that depend on them.")
- [Trailhead: Product Catalog Management: Quick Look](https://trailhead.salesforce.com/content/learn/modules/product-catalog-management-quick-look/discover-product-catalog-management)
- [Product Catalog Management Editions and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&language=en_US)