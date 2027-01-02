---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e44839b43287682085295c3e90c6ae3097bd0c33222e7fcc9aebce281b82885
title: Context Info Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-context-info-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-context-info-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa18a272ce73d72c9979c463efe1dfe31471d929946e72a8a18693eee5c102ce
products:
  - Public Sector
---

# Context Info Input

Holds the information about the context definition, mapping along with data to hydrate.

## Root XML Tag

## JSON Example

No content provided

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextDefinitionApiName`|String|API name of the context definition.|Required if contextInfo is provided|68.0|
|`contextMappingId`|String|ID of the context mapping. Specify either contextMappingId or contextMappingName. If you specify both, contextMappingId takes precedence.|Optional|68.0|
|`contextMappingName`|String|Developer name of the context mapping. Specify either contextMappingId or contextMappingName. If you specify both, contextMappingId takes precedence.|Optional|68.0|
|`inputData`|Object|Constituent profile information, including household members, income, and expenses, in JSON format. The system uses this information to hydrate the context before executing the expression set.| |68.0|

**See Also**  


-   [Integrated Application Benefit Amounts Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-integrated-application-benefit-amounts-input.md)

-   [Integrated Application Data Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-integrated-application-data-input.md)

-   [Integrated Application Benefits Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-integrated-application-benefits-input.md)

