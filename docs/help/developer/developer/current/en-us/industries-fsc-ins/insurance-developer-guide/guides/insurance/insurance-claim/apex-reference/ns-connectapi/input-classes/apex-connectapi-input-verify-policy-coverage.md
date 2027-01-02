---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffd1c33b6c19f3c2d8da82682e7842331841473a73d78ce2f49073239a73aca3
title: ConnectApi.VerifyPolicyCoverageInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-verify-policy-coverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-verify-policy-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f2be6331c53071e8f1e303451a4f01e242b72a9606d6ca5134bc5b6b0488ff0
products:
  - Insurance
---

# ConnectApi.VerifyPolicyCoverageInputRepresentation

Input representation for verifying a policy coverage's applicability for a specified loss date.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`insuredAssetOrParticipantId`|String|ID of the insured asset or participant that's related to the policy coverage.|Optional|65.0|
|`lossDate`|String|Date on which the incident occurred.|Optional|65.0|

