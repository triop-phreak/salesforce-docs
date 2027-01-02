---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2a45eb47f263e1fad1b7e609e12dc86bb473758fe465f609010c59bc01edeb9
title: ConnectApi.InsurancePolicyCancellationRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-policy-cancellation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-policy-cancellation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 087196df5e49738dd7f2ed1a6637d0330422ae1a18df6938bcc6b89ad508517d
products:
  - Insurance
---

# ConnectApi.InsurancePolicyCancellationRepresentation

Output representation for the cancel policy response. Contains the transaction ID, a list of impacted policy versions, and any errors that occurred during the cancellation process.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|`List`|List of errors that occurred during the cancellation process.|67.0|
|`impactedPolicyVersions`|`List<String>`|List of impacted policy versions resulting from the cancellation.|67.0|
|`transactionId`|String|ID of the transaction generated for the cancellation.|67.0|

