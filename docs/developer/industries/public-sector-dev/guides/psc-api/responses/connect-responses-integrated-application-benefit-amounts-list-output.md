---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ae83d538ae9e0f33d4bcdeef247729e238a7f20bb6672edef8e53378a7498b5
title: Integrated Application Benefit Amounts List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-integrated-application-benefit-amounts-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-integrated-application-benefit-amounts-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac6003c7a3ba13452dc3e765db13db27979d9e90b0c7993ada436090f458868b
products:
  - Public Sector
---

# Integrated Application Benefit Amounts List

Detailed representation of a single selected benefit with its computed amount.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`benefitAmount`|Double|Benefit amount for which the applicant is eligible.|Big, 68.0|68.0|
|`benefitDescription`|String|Detailed information about the benefit.|Big, 68.0|68.0|
|`benefitId`|String|Salesforce ID of the benefit.|Big, 68.0|68.0|
|`benefitName`|String|Name of the benefit.|Big, 68.0|68.0|
|`evaluationOutput`|[Evaluation Output Variables](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-evaluation-output-variables.md)|Other output info from expression set execution.|Big, 68.0|68.0|
|`message`|String|Informational message. The system populates this field when no rule is associated with the benefit or the benefit record isn't found or inaccessible.|Big, 68.0|68.0|

**See Also**  


-   [Integrated Application Benefit Amounts](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-integrated-application-benefit-amounts-output.md)

-   [Evaluation Output Variables](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-evaluation-output-variables.md)

