---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba3a3462adbfe8c2bc663145f91e8bdd0e15e3f9f502250300912d0008965c72
title: Tax Constituent Activity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-tax-constituent-activity.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-constituent-activity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75479d22b49cc70ac235815185aab01750210b7c1cc2ebe9c8ff1afb78f864de
products:
  - Public Sector
---

# Tax Constituent Activity

Taxpayer activity for a single tax year including filings, documents, payments, refunds, and assessments per requested views. Each view is a section object. Status is Success, PartialSuccess, or Failed. CurrencyCode is the ISO 4217 currency code.

Each selected view is a section object. Null properties and unselected views are omitted. When a section query fails, that section returns an empty data array and errorRepresentation, and the HTTP status stays 200. Status is PartialSuccess in that case, Success when every selected section succeeds, and Failed when every selected section fails.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`assessments`|[Tax Activity Section](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-activity-section.md)|Section object. Authority adjustments to the filing, each with its own line-item adjustments nested underneath (returned when assessments view requested).|Big, 68.0|68.0|
|`currencyCode`|String|ISO 4217 currency code (e.g. USD) the monetary amounts are denominated in. The organization's currency (corporate currency for multicurrency orgs).|Big, 68.0|68.0|
|`status`|ConnectApi.TaxRevenueActivityStatus|Overall outcome across the selected views. Success when every selected section succeeds. PartialSuccess when one or more selected sections fail. Failed when every selected section fails. The HTTP status stays 200.|Big, 68.0|68.0|
|`documents`|[Tax Activity Section](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-activity-section.md)|Section object. Tax documents on file for the taxpayer for this year - W-2s, 1099s, filed forms, notices, and supporting attachments with their line-level detail (returned when documents view requested).|Big, 68.0|68.0|
|`filings`|[Tax Activity Section](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-activity-section.md)|Section object. Filings for the tax year, each with participants and line items (returned when filings view requested). A tax year may have multiple filings (e.g. federal and state, or an original and its amendment).|Big, 68.0|68.0|
|`payments`|[Tax Activity Section](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-activity-section.md)|Section object. Withholdings, estimated payments, and balance-due payments (returned when payments view requested).|Big, 68.0|68.0|
|`refunds`|[Tax Activity Section](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-activity-section.md)|Section object. Refund disbursements and offsets (returned when refunds view requested).|Big, 68.0|68.0|
|`taxYear`|String|The tax year this activity is for.|Small, 68.0|68.0|

