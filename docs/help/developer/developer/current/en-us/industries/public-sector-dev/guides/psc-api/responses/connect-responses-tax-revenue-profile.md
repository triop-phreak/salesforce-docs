---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 441b887bdc49d8f4c922abd86f737f43b2bfc259009a6942d33d37b6a494a2a6
title: Tax Revenue Profile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-tax-revenue-profile.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-revenue-profile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da92b1da1925704d9d6930830661ed09c03da308a77d142e80f71c1e6a6d871d
products:
  - Public Sector
---

# Tax Revenue Profile

Taxpayer profile including display name and the tax account's available filing years.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`displayName`|String|Taxpayer display name.|Big, 68.0|68.0|
|`taxAccount`|ConnectApi.TaxRevenueProfileTaxAccount|Tax account with the available filing years.|Big, 68.0|68.0|

