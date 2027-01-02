---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b225c7cf73be2f9fa5b257f6bab6a01919a6ac4d11a5d4ce7b3bea4e1090f26b
title: ConnectApi.InsurancePolicyIssueOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-policy-issue-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-policy-issue-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd133e1a8497eb9d09ccb352012a40fd1234c8b677c3ba8b8f059326afc21986
products:
  - Insurance
---

# ConnectApi.InsurancePolicyIssueOutputRepresentation

Output representation for the issue or endorse policy response. Contains the transaction ID and any errors that occurred during the process.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|`List`|List of errors that occurred during the issue or endorse process.|67.0|
|`transactionId`|String|ID of the transaction generated for the issue or endorsement.|67.0|

