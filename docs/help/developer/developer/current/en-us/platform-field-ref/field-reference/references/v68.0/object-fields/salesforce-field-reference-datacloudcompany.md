---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbbf0167e7d3a2ad761a3a27f17d4bfae587fcd1030b1ac5524d6c4d9b43d9a6
title: DatacloudCompany
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-datacloudcompany.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-datacloudcompany.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bd2b83b5c2a02688fd1d6863ef9542b07be1ec30492dc6c95ee3abf17cbbefe
products:
  - Salesforce Platform
---

# DatacloudCompany

Represents the fields for Data.com company records. This object is available in API version 30.0 or later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DatacloudCompany](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_datacloudcompany.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActiveContacts`|Active Contacts|int|9| | | |
|`AnnualRevenue`|Annual Revenue|currency| | |18|2|
|`City`|City|string| |255| | |
|`CompanyId`|Data.com Company ID|string| |25| | |
|`Country`|Country/Territory|string| |50| | |
|`CountryCode`|Country/Territory|picklist| |255| | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Company Synopsis|string| |400| | |
|`DunsNumber`|Duns Number|string| |128| | |
|`EmployeeQuantityGrowthRate`|Employee Quantity Growth Rate|double| | |18|6|
|`ExternalId`|Data.com Company ID|string| |255| | |
|`Fax`|Fax Number|phone| |40| | |
|`FortuneRank`|Fortune Rank|int|9| | | |
|`FullAddress`|Address|string| |255| | |
|`Id`|System ID|id| |18| | |
|`IncludedInSnP500`|Included In S&P 500|string| |10| | |
|`Industry`|Industry|string| |128| | |
|`IsInCrm`|In CRM|boolean| | | | |
|`IsInactive`|Inactive Status|boolean| | | | |
|`IsOwned`|Owned|boolean| | | | |
|`NaicsCode`|NAICS Code|string| |128| | |
|`NaicsDesc`|NAICS Description|string| |128| | |
|`Name`|Company Name|string| |128| | |
|`NumberOfEmployees`|Employee Count|int|9| | | |
|`Ownership`|Ownership Status|string| |16| | |
|`Phone`|Phone Number|phone| |40| | |
|`PremisesMeasure`|Premises Area Measurement|int|9| | | |
|`PremisesMeasureReliability`|Premises Area Measurement Reliability Text|string| |64| | |
|`PremisesMeasureUnit`|Premises Area Unit of Measurement|string| |64| | |
|`PriorYearEmployees`|Prior Year Employee|int|9| | | |
|`PriorYearRevenue`|Prior Year Revenue|currency| | |18|0|
|`SalesTurnoverGrowthRate`|Sales Turnover Growth Rate|double| | |18|6|
|`Sic`|SIC Code|string| |128| | |
|`SicCodeDesc`|Industry Codes|string| |255| | |
|`SicDesc`|SIC Description|string| |128| | |
|`Site`|Location Type|picklist| |255| | |
|`State`|State|string| |50| | |
|`StateCode`|State|picklist| |255| | |
|`Street`|Street Address|string| |255| | |
|`TickerSymbol`|Stock Ticker Symbol|string| |16| | |
|`TradeStyle`|Trade Style|string| |128| | |
|`UpdatedDate`|Updated Date|datetime| | | | |
|`Website`|Company or Website|url| |255| | |
|`YearStarted`|Company Founding Date|string| |4| | |
|`Zip`|Zip|string| |32| | |

