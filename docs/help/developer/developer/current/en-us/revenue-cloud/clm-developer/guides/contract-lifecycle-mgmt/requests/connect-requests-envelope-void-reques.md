---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c893fe87d353b1810c964f228f968dc90e3717f78d570981aaa3766cc8a9591b
title: Envelope Void Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-envelope-void-reques.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-envelope-void-reques.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a560a5a62ae54843059c9c0e16e15d490ca3e27f53322594dd37426ec35c50c2
products:
  - Salesforce Contracts
---

# Envelope Void Input

Input to get void envelope related details.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`senderEmail`|String|Refers to the email of the user who initiated the voiding.|Optional|56.0|
|`voidedReason`|String|Reason for which the envelope is being voided.|Required|56.0|

## JSON Example


```nolang

{
    "voidedReason": "",//required
    "senderEmail": ""
}
```

