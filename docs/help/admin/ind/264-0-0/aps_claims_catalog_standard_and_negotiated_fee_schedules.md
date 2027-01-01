---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf89b6b30a17a6863f790bd857f3f92178a61f201c4536afbb9b067b1d9ad9e3
title: Standard and Negotiated Fee Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_claims_catalog_standard_and_negotiated_fee_schedules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_standard_and_negotiated_fee_schedules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3154d32f5dbd8459ab3ab12341ea8a929bd9fe563cd45477d4a43d49fa9a90de
description: Use separate price books to maintain standard agency rates and rates negotiated through provider contracts or other agreements.
products:
  - Public Sector
release: "264"
---
# Standard and Negotiated Fee Schedules

Use separate price books to maintain standard agency rates and rates negotiated through provider contracts or other agreements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Fee schedules give agencies a consistent source for service rates. Catalog & Pricing represents each fee schedule as a price book and each service rate as a price book entry.

## Standard Fee Schedules

A standard fee schedule contains the default rates established by an agency or governing authority. Use a standard fee schedule when the same rate generally applies regardless of the provider.

For example, an agency can publish an annual schedule that sets the maximum reimbursable amount for each covered service. The corresponding price book contains a price book entry for each service and rate.

## Negotiated Fee Schedules

A negotiated fee schedule contains rates established through a provider contract or another agreement. Use a separate price book so that negotiated rates don't overwrite or obscure standard rates.

Give each negotiated fee schedule a name that identifies its business context. Include the provider, contract, region, or effective period according to your agency's naming standard. Associate the applicable price book with the provider contract according to your contract-management process, and keep the agency's standard fee schedule separate.

#### See Also

- [Catalog & Pricing in Public Sector](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_catalog_services_and_pricing_overview.htm&release=264.0.0&type=5 "Use Catalog &Pricing to define and organize agency services, maintain standard and negotiated rates, and associate services with benefits and providers.")
- [Import Service Fee Schedules and Rates](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_service_fee_schedules.htm&release=264.0.0&type=5 "Import standard or negotiated fee schedules as price books and associate services with rates by creating price book entries.")
- [Import Provider-Negotiated Service Rates](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_provider_negotiated.htm&release=264.0.0&type=5 "Create a separate fee schedule for rates established by a provider contract or another negotiated arrangement.")