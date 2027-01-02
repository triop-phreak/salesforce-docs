---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e3bf010605f84870ba5bd6527dd6590103af84233039e67be4c9a18b357bcef
title: Insurance Contribution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-contribution-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-contribution-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 050e9a9cf2eba6531b6ef2cc87eacb91dfda9eea9142ecf7012cca9c1db25872
products:
  - Insurance
---

# Insurance Contribution

Output representation of contribution information in an individual rating.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`employee​PremiumAmount`|Double|Premium amount that's contributed by an employee.|Small, 65.0|65.0|
|`employer​PremiumAmount`|Double|Premium amount that's contributed by an employer.|Small, 65.0|65.0|
|`errors`|[Insurance Error[]](connect-responses-insurance-error-output.md)|Error details.|Small, 65.0|65.0|
|`groupClass​ContributionId`|String|ID of the contribution record.|Small, 65.0|65.0|

