---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a7786df01f07fd6e54bca7643bf483e493c801fa4dce12d7b6d394f9a3e8617
title: Envelope Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-envelope-status-respons.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-envelope-status-respons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfbc9811806e7c977fd50e8c68ea5d3e3d3f5e200ae2213308ce8998a06ac5c1
products:
  - Salesforce Contracts
---

# Envelope Status

Output representation of the envelope status record.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`envelopeId`|String|The ID of the envelope for which the e-signature status is updated.|Small, 56.0|56.0|
|`error`|String|Error code corresponding to the envelope ID.|Small, 56.0|56.0|
|`errorMessage`|String|Error message corresponding to the envelope ID.|Small, 56.0|56.0|
|`status`|String|Updated envelope status.|Small, 56.0|56.0|
|`success`|Boolean|Indicates whether the envelope is successfully updated (`true`) or not (`false`).|Small, 56.0|56.0|

