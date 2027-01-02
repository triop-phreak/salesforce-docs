---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 032c4f1da546b51e773d4733780ec15b77828980d959c06c2ed8cd4608c19d00
title: ConnectApi.VerifyPolicyCoverageOutputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-verify-policy-coverage-output-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-verify-policy-coverage-output-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dab5f0f954dd79af00d08b3d9877c9fc8bb5eb0146a80c2bdfcf4a9d8e6cd1ab
products:
  - Insurance
---

# ConnectApi.VerifyPolicyCoverageOutputRep

Invocable action output representation for verify policy coverage.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_System_List_get.htm)\<[`ConnectApi.ErrorDetailOutputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|List of errors that are encountered during the API operation.|65.0|
|`isSuccess`|Boolean|Indicates whether the policy coverage is valid for the date on which the incident occurred (`true`) or not (`false`).|65.0|

