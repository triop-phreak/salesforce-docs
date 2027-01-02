---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af45c396e6331c62eafe260e5650fe72db7f78b2f3a7f2dcee06fe00336292b9
title: ParentJobResult Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/parentjobresult/apex-enum-system-parentjobresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-system-parentjobresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67f80d1d3a4d1ef62443cd162a1cd27bbca734ee766cd794538e5a36a9aa997f
products:
  - Salesforce Platform
---

# ParentJobResult Enum

Specifies the success or exception status of the parent Queueable job to which a Transaction Finalizer is attached.

## Enum Values

The following are the values of the `System.ParentJobResult` enum.

|Value|Description|
|-----|-----------|
|`SUCCESS`|Queueable job succeeded.|
|`UNHANDLED_EXCEPTION`|Queueable job resulted in an exception.|

