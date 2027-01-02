---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9f09f25610ee3ae271b9c1170eec87630e1b6165552de3c24aa7522d0a9ae6d
title: MeetingPlaybookDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-api-mdt-meeting-playbook-definition.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-mdt-meeting-playbook-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74ae5d4264fd2743a30873309d921b6fe3a0ef8e44f060c3bd5ac7fc2c46baae
products:
  - Financial Services
---

# MeetingPlaybookDefinition

Represents a meeting playbook definition that organizes stages, capabilities, and permission-set mappings for guided meeting workflows.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.262.0.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

MeetingPlaybookDefinition components have the suffix `.meetingPlaybookDefinition` and are stored in the `meetingPlaybookDefinitions` folder.

## Version

MeetingPlaybookDefinition components are available in API version 67.0 and later.

## Fields

### clonedFrom

- **Field Type**: String
- **Description**: The template used to clone the meeting playbook.

### description

- **Field Type**: String
- **Description**: The description of the meeting playbook definition.

### isActive

- **Field Type**: Boolean
- **Description**: Required. Indicates whether the meeting playbook definition is available for use `true` or not `false`.

### label

- **Field Type**: String
- **Description**: Required. The label for the meeting playbook definition.

### meetingPlaybookDefPermSet

- **Field Type**: [MeetingPlaybookDefPermSet](#meetingplaybookdefpermset)
- **Description**: Defines the permission-set mappings that control access to this playbook.

### meetingPlaybookDefStage

- **Field Type**: [MeetingPlaybookDefStage](#meetingplaybookdefstage)
- **Description**: Defines the ordered stages that make up this meeting playbook.

## MeetingPlaybookDefPermSet

### meetingPlaybookDefinition

- **Field Type**: String
- **Description**: The structure and sequence of stages used to create meeting playbooks.

### permissionSet

- **Field Type**: String
- **Description**: The permission set you need to be able to view this meeting definition.

## MeetingPlaybookDefStage

### actionPlanTmplPkgConfig

- **Field Type**: String
- **Description**: The template used to create the action plan.

### mtgPlbkDefStgCapability

- **Field Type**: [MtgPlbkDefStgCapability](#mtgplbkdefstgcapability)
- **Description**: List of capabilities available in this stage, including prompts, flows, and reference records.

### stageOrder

- **Field Type**: Int
- **Description**: Required. The order of this meeting playbook definition stage.

### stageType

- **Field Type**: MeetingPlaybookStageType (enumeration of type string)
- **Description**: Required. The type of stage.
- **Possible values**:

  - `PreMeeting`
  - `InSession`
  - `PostMeeting`

## MtgPlbkDefStgCapability

### capabilityOrder

- **Field Type**: Int
- **Description**: Required. The order in which the actions show.

### description

- **Field Type**: String
- **Description**: The description of the capability. If left blank, the description defaults to the one defined in the `promptTemplateflow`.

### flow

- **Field Type**: String
- **Description**: The flow that implements the action. If this column is populated, the `promptTemplate` column must be null. This column contains the developerName for native Salesforce prompt templates, or the ID for customer-created or packaged templates.

### isAllowMultipleUse

- **Field Type**: Boolean
- **Description**: Indicates whether you can apply or use the action multiple times `true` or not `false`.

### masterLabel

- **Field Type**: String
- **Description**: The label for the meeting playbook definition stage capability. If left blank, the label defaults to the one defined in the `promptTemplate` or `flow`.

### promptGeneratedTextType

- **Field Type**: MeetingPlaybookStageTextType (enumeration of type string)
- **Description**: Defines the text the prompt template generates for the meeting stage.
- **Possible values**:

  - `MeetingSummaryPrompt`
  - `AgendaPrompt`
  - `PreMeetingActionPrompt`
  - `MeetingTalkingPointsPrompt`
  - `FollowupSummaryPrompt`
  - `ClientSummary`
  - `MeetingPrepBrief`
  - `ClientEmailDraft`
  - `DocumentSummaryPrompt`
  - `AttendeesPrompt`
  - `VoiceRecordPrompt`
  - `TakeMeetingNotesPrompt`
  - `MeetingDiscussionGuide`
  - `PostMeetingActionPrompt`
  - `MeetingFollowup`

### promptTemplate

- **Field Type**: String
- **Description**: The prompt template that implements the action. If this column is populated, the `flow` column must be null. This column contains the developerName for native Salesforce prompt templates, or the ID for customer-created or packaged templates.

### referenceRecord

- **Field Type**: String
- **Description**: The value of the Prompt Template or Flow field. Stored as a string, this can represent either the developerName of a standard Salesforce template or flow, or the ID of a custom or packaged one.

## Declarative Metadata Sample Definition

The following is an example of a MeetingPlaybookDefinition component.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<MeetingPlaybookDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Guided workflow for customer quarterly business review meetings.</description>
    <isActive>true</isActive>
    <label>QBR Playbook</label>
    <meetingPlaybookDefPermSet>
        <meetingPlaybookDefinition>QBR_Playbook</meetingPlaybookDefinition>
        <permissionSet>Sales_Manager</permissionSet>
    </meetingPlaybookDefPermSet>
</MeetingPlaybookDefinition>
```

The following is an example `package.xml` that references the previous definition.



```xml
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>MeetingPlaybookDefinition</name>
    </types>
    <version>67.0</version>
</Package>
```
