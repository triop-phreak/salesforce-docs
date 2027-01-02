---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a4a326915fd6973692e2fa0b02ab5433e514e71579db5416f5865e17623b079
title: Envelope Void
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-envelope-void-respons.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-envelope-void-respons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 442a6dcac6aff936f729bbc05f91771595d2ae7f57eddd6c3607d91ade02501d
products:
  - Salesforce Contracts
---

# Envelope Void

Void envelope related details.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`failedEnvelopeList`|[​Envelope Status[]](connect-responses-envelope-status-respons.md)|List of envelopes that failed to void and their details.|Small, 56.0|56.0|
|`sourceObjectId`|String|ID of the parent object.|Small, 56.0|56.0|
|`successful​EnvelopeIds`|String[]|ID of envelopes successfully voided.|Small, 56.0|56.0|
|`totalEnvelopes​ToBeVoided`|Integer|Total number of envelopes to be voided.|Small, 56.0|56.0|
|`totalEnvelopes​Voided`|Integer|Actual count of envelopes voided.|Small, 56.0|56.0|

