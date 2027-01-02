---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fabea1a2d0dcb5984ddad8a78a29d5e8b2a6020e143993a00364101c5935bcf
title: ClaimCoverageProdtProcDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-claimcoverageprodtprocdef.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-claimcoverageprodtprocdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44943b7e2100c2f50b0aab7c0bcba88f9bf5a4e7fedb659a67124106eb7582f4
products:
  - Financial Services
---

# ClaimCoverageProdtProcDef

Represents the definition for custom configurations that's used for processing claim coverage payment details. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CalcAdjustmentDefId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The definition that's associated with the policy coverage used to calculate the adjusted amount for claim payments.

  This field is a polymorphic relationship field.

- **Relationship Name**: CalcAdjustmentDef
- **Refers To**: ExpressionSetDefinition, OmniIntegrationProcConfig

### ClaimPaymentType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of claim coverage payment detail.
- **Possible values**:

  - `Expense`
  - `Loss`

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The unique name of the object in the API.

### DisplayFieldSetValue

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The custom field set that contains additional fields to be displayed on the claim coverage payment detail UI.

  This field is a calculated field.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the claim coverage processing definition is active (true) or not (false).
- **Default value**: `false`

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The combined language and locale ISO code, which controls the language of the ClaimCoverageProdtProcDef object.
- **Possible values**:

  - `da`—Danish
  - `de`—German
  - `en_US`—English
  - `es`—Spanish
  - `es_MX`—Spanish (Mexico)
  - `fi`—Finnish
  - `fr`—French
  - `it`—Italian
  - `ja`—Japanese
  - `ko`—Korean
  - `nl_NL`—Dutch
  - `no`—Norwegian
  - `pt_BR`—Portuguese (Brazil)
  - `ru`—Russian
  - `sv`—Swedish
  - `th`—Thai
  - `zh_CN`—Chinese (Simplified)
  - `zh_TW`—Chinese (Traditional)

### LimitProcessingDefId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The definition that's associated with the policy coverage used to process the limits during claim payments.

  This field is a polymorphic relationship field.

- **Relationship Name**: LimitProcessingDef
- **Refers To**: ExpressionSetDefinition, OmniIntegrationProcConfig

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The label for this ClaimCoverageProdtProcDef object value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `NAMESPACE_PREFIX__COMPONENT_NAME` notation. The namespace prefix can have one of the following values.

  - In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer.
  - In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### PolicyCoverageProdt

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The policy coverage product that's associated with the claim coverage product processing definition.
