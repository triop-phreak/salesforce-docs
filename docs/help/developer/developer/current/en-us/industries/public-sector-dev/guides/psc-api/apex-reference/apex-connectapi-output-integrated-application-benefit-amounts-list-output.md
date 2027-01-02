---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c888d6990650e5cffdc860abb0728b52fc6eaf9946f11598bc99502604ded3b9
title: ConnectApi.IntegratedApplicationBenefitAmountsListOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/apex-connectapi-output-integrated-application-benefit-amounts-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-connectapi-output-integrated-application-benefit-amounts-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d7a57d0100acad5d1812459ee8ebca3f252555d0c219c9f69013cc0ba22c392
products:
  - Public Sector
---

# ConnectApi.IntegratedApplicationBenefitAmountsListOutputRepresentation

Detailed representation of a single selected benefit with its computed amount.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`benefitAmount`|[Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm)|The benefit amount for which the applicant is eligible.|68.0|
|`benefitDescription`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Detailed information about the benefit.|68.0|
|`benefitId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|The Salesforce ID of the benefit.|68.0|
|`benefitName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|The name of the benefit.|68.0|
|`evaluationOutput`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`ConnectApi.EvaluationOutputVariables`>|The other output info from expression set execution.|68.0|
|`message`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|An informational message. The system populates this field when no rule is associated with the benefit or the benefit record isn't found or inaccessible.|68.0|

