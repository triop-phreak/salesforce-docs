---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e05c4c4a54f9a276c0f9977e875675abdfbf778f161e4110736d84bd36d5ad4c
title: ParentJobResult Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_System_ParentJobResult.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_System_ParentJobResult.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6f63cf432f0eb53cf00b13261473f20e1f72b161905e6b9ef7006497b5cea56
description: Specifies the success or exception status of the parent Queueable job to which a Transaction Finalizer is attached.
---
# ParentJobResult Enum

Specifies the success or exception status of the parent Queueable job to which a Transaction Finalizer is attached.

## Enum Values

The following are the values of the System.ParentJobResult enum.

| Value | Description |
| --- | --- |
| SUCCESS | Queueable job succeeded. |
| UNHANDLED\_EXCEPTION | Queueable job resulted in an exception. |