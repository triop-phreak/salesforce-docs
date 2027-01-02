---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9eab11e3dc74f94ffe3eff5dd4157d005172b03cbd19eba03f103b1c459cf31d
title: ConnectApi.InsuranceContributionRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-contribution.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-contribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e599ee7e8ba51907918b68268ff693a35916b85f9cf887de1a2bd3c185195f07
products:
  - Insurance
---

# ConnectApi.InsuranceContributionRepresentation

Output representation of contribution information in individual rating.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`employeePremiumAmount`|Double|Premium amount that's contributed by an employee.|65.0|
|`employerPremiumAmount`|Double|Premium amount that's contributed by an employer.|65.0|
|`errors`|List\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|Error details.|65.0|
|`groupClassContributionId`|String|ID of the contribution record.|65.0|

