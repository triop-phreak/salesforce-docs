---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01b5b8a7f34ed3929642c505ad29988716b055bab6c6959b4a0f9b9f5e6c3665
title: Integrated Application Benefits List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-integrated-application-benefits-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-integrated-application-benefits-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98881ff000683347ea2535b30076453cbcfee5cd967b5d89062d119701a6c170
products:
  - Public Sector
---

# Integrated Application Benefits List

Detailed representation of benefits list with eligibility.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`benefitDescription`|String|Detailed information about the benefit.|Big, 68.0|68.0|
|`benefitId`|String|Salesforce Id of the benefit.|Big, 68.0|68.0|
|`benefitName`|String|Name of the benefit.|Big, 68.0|68.0|
|`eligibilityStatus`|String|Eligibility status of the benefit for the given applicant information. Valid values are:<ul><li>`ELIGIBLE`</li><li>`INELIGIBLE`</li><li>`INSUFFICIENT_DATA`</li><li>`ERROR`</li></ul>|Big, 68.0|68.0|
|`evaluationOutputs`|[Evaluation Output Variables](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-evaluation-output-variables.md)|Additional output variables from the expression set execution, as name–value pairs.|Big, 68.0|68.0|
|`message`|String|Message explaining the reason for the eligibility status.|Big, 68.0|68.0|

**See Also**  


-   [Integrated Application Benefits](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-integrated-application-benefits-output.md)

-   [Evaluation Output Variables](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-evaluation-output-variables.md)

