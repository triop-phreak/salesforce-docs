---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7738447bec72f51b3e7a3478727518c138b8a5375e2c3fcc57ad19be3eb5e9e4
title: getCaseIdFromEmailThreadId(emailThreadId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/cases/apex-system-cases-getcaseidfromemailthreadid.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-cases-getcaseidfromemailthreadid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4e940201b8f4e44c9143b3448db354020b604036f4a31d298c027dc6eaeed5f
products:
  - Salesforce Platform
---

# `getCaseIdFromEmailThreadId(emailThreadId)`

Returns the case ID corresponding to the specified email thread ID. **(Deprecated. Use getCaseIdFromEmailHeaders and EmailMessages.getRecordIdFromEmail instead.)**

## Signature

`public static ID getCaseIdFromEmailThreadId(String emailThreadId)`



## Parameters

-   **_emailThreadId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md)

## Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md)

## Usage

The argument for emailThreadId, also known as Ref ID, has the format `!00Dxx01gEW.!500xx0Yktl`. This format was introduced in the Winter ‘24 release. The previous format, `_00Dxx1gEW._500xxYktl`, is supported for backward compatibility, but emails sent from the Winter ‘24 release onward use the new format. Other formats that include `ref:` or `[ref:` aren’t supported by this method.

