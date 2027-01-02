---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f37e4cdeee68701a8326ff08d4acb0b68ae7fb799c0c876d333062ed3df66f4b
title: RegltCntntVersionChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-regltcntntversionchangeevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-regltcntntversionchangeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb9906b38005f6b07eb9eb7160ded846c7ae167ea98b9637403f959dfc01bf84
products:
  - Salesforce Platform
---
# RegltCntntVersionChangeEvent

## Version

Introduced in API version 68.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### ChangeEventHeader

- **Type:** complexvalue

### CheckedOutById

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 68.0
- **Relationship name:** CheckedOutById
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### CheckedOutDateTime

- **Type:** datetime
- **Properties:** Nillable
- **Introduced:** API version 68.0

### ClaimStmtMinimumMatchScore

- **Type:** double
- **Properties:** Nillable
- **Introduced:** API version 68.0

### ClaimStmtSearchIndexName

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 68.0

### CloneStatus

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 68.0

### ContentCategory

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 68.0

### ContentSize

- **Type:** int
- **Properties:** Nillable

### ContentVersionId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** ContentVersionId
- **Relationship type:** relationship
- **Refers to:** [ContentVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversion.html)

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 68.0

### DocumentAiPromptConfigName

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 68.0

### EffectiveDateTime

- **Type:** datetime
- **Properties:** Nillable
- **Introduced:** API version 68.0

### ExpirationDateTime

- **Type:** datetime
- **Properties:** Nillable
- **Introduced:** API version 68.0

### ExternalAppIdentifier

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 68.0

### ExternalIdentifier

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 68.0

### FieldSetApiName

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 68.0

### Language

- **Type:** picklist
- **Properties:** Nillable
- **Introduced:** API version 68.0
- **Description:** The combined language and locale ISO code, which controls the language of the RegltCntntVersionChangeEvent.

### MajorVersionNumber

- **Type:** int
- **Properties:** Nillable

### MinorVersionNumber

- **Type:** int
- **Properties:** Nillable

### Name

- **Type:** string
- **Properties:** Nillable
- **Description:** The name of the RegltCntntVersionChangeEvent.

### ProcessExecutionRefId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 68.0
- **Relationship name:** ProcessExecutionRefId
- **Relationship type:** polymorphic
- **Refers to:** [FlowOrchestrationInstance](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationinstance.html), FtestMain

### RegltCntntClaimStmtType

- **Type:** picklist
- **Properties:** Defaulted on create, Nillable, Restricted picklist
- **Introduced:** API version 68.0

### RegltCntntId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** RegltCntntId
- **Relationship type:** relationship
- **Refers to:** RegltCntnt

### RegltCntntProcDefId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 68.0
- **Relationship name:** RegltCntntProcDefId
- **Relationship type:** relationship
- **Refers to:** RegltCntntProcDef

### RegltCntntTypeDefId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 68.0
- **Relationship name:** RegltCntntTypeDefId
- **Relationship type:** relationship
- **Refers to:** RegltCntntTypeDef

### ReplayId

- **Type:** string
- **Properties:** Nillable

### ShouldEnblClmSubstantiation

- **Type:** boolean
- **Properties:** Defaulted on create
- **Introduced:** API version 68.0
- **Default value:** false

### Status

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist

### TargetAudience

- **Type:** multipicklist
- **Properties:** Nillable
- **Introduced:** API version 68.0

### UserRoles

- **Type:** string
- **Properties:** Nillable

### VersionNumber

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 68.0

