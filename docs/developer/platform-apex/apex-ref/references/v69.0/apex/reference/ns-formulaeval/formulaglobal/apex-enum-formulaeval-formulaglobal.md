---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d359ae72ea31aa7c1e41d4058c7c6bd3c81a7d5e00ae8c522313d88874fed34
title: FormulaGlobal Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-formulaeval/formulaglobal/apex-enum-formulaeval-formulaglobal.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-formulaeval-formulaglobal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06f48b09ef67494d3b0d83772c72d8b5e4c3f8a8e993e94fc12a469952346b8e
products:
  - Salesforce Platform
---

# FormulaGlobal Enum

Specifies a global variable that references data in your organization in the `withGlobalVariables(formulaGlobals)` method.

## Enum Values

The following are the values of the `FormulaEval.FormulaGlobal` enum.

|Value|Description|
|-----|-----------|
|`CUSTOMMETADATA`|A custom metadata record.|
|`LABEL`|A global variable to use when referencing a custom label.|
|`ORGANIZATION`|A global variable to use when referencing information about your company profile, such as organization’s city, fax, ID, or other details.|
|`PERMISSION`|A global variable to use when referencing information about the current user’s custom permission access.|
|`PROFILE`|A global variable to use when referencing information about the current user’s profile, such as license type or name.|
|`SETUP`|A global variable to use when referencing a custom setting of type `hierarchy`.|
|`SYSTEM`|A global variable that exposes _OriginDateTime_ and represents the literal value of 1900-01-01 00:00:00. Use this global variable when performing date/time offset calculations, or to assign a literal value to a date/time field.|
|`USER`|A global variable to use when referencing information about the current user, such as alias, title, and ID.|
|`USERROLE`|A global variable to use when referencing information about the current user’s role, such as role name, description, and ID.|

