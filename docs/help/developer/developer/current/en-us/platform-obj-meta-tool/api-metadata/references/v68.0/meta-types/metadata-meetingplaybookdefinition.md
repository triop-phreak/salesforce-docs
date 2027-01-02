---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51dc7f0eddb2ca725d66a08eaf30d5d80ba0304ce9d4c67aba40c9afcddf9846
title: MeetingPlaybookDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-meetingplaybookdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-meetingplaybookdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b20f9a9dd3666450f6a9c5ee7772786e83fd98bf6a21a19ebd74edf9428e7e3
products:
  - Salesforce Platform
---
# MeetingPlaybookDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### clonedFrom

- **Type:** string
- **Required:** No

### compatibleObject

- **Type:** string
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### meetingPlaybookDefPermSet

- **Type:** [MeetingPlaybookDefPermSet[]](#meetingplaybookdefpermset-type)
- **Required:** No

### meetingPlaybookDefStage

- **Type:** [MeetingPlaybookDefStage[]](#meetingplaybookdefstage-type)
- **Required:** No

## MeetingPlaybookDefPermSet Type

### Fields

#### meetingPlaybookDefinition

- **Type:** string
- **Required:** Yes

#### permissionSet

- **Type:** string
- **Required:** Yes

## MeetingPlaybookDefStage Type

### Fields

#### actionPlanTmplPkgConfig

- **Type:** string
- **Required:** No

#### mtgPlbkDefStgCapability

- **Type:** [MtgPlbkDefStgCapability[]](#mtgplbkdefstgcapability-type)
- **Required:** No

#### stageOrder

- **Type:** int
- **Required:** Yes

#### stageType

- **Type:** MeetingPlaybookStageType (enumeration of type string)
- **Required:** Yes

## MtgPlbkDefStgCapability Type

### Fields

#### capabilityOrder

- **Type:** int
- **Required:** Yes

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### flow

- **Type:** string
- **Required:** No

#### isAllowMultipleUse

- **Type:** boolean
- **Required:** No

#### masterLabel

- **Type:** string
- **Required:** No
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

#### promptGeneratedTextType

- **Type:** MeetingPlaybookStageTextType (enumeration of type string)
- **Required:** No

#### promptTemplate

- **Type:** string
- **Required:** No

#### referenceRecord

- **Type:** string
- **Required:** No

