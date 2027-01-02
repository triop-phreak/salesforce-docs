---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88305732368254943094a7b58520d6907c34b6cf182ed431ef171df297f63566
title: LearningPractice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-learningpractice.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningpractice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f58782f552167a8090262d65c154dea019f0eb88d560e39d2285411de76fa8fa
products:
  - Salesforce Platform
---
# LearningPractice

Represents a Feedback Request exercise in an Enablement program. Users can submit a sample of their work and request feedback from their peers and managers. Or, users can submit a video call and Einstein Coach generates feedback from the call’s transcription.

## Version

Introduced in API version 59.0.

This object is available in API version 59.0 and later, but Einstein Coach feedback is available only in API version 61.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- - For Enablement admins to create, update, and delete Enablement programs, the Design and Deliver Enablement Programs permission is required. This permission is enabled by default as part of the Manage Enablement Essentials permission set, which comes with the Enablement add-on license.
- For users who take Enablement programs, the Take Enablement Programs permission is required. This permission is enabled by default as part of the Use Enablement Programs permission set, which comes with the Enablement add-on license.
- To access exercises that use Einstein Coach, the Use Einstein Coach permission is required. This permission is enabled by default as part of the Access Einstein Coach permission set, which comes with the Enablement add-on license.

## Fields

### Description

- **Type:** string
- **Properties:** Filter, Sort
- **Description:** Instructions to the user to provide context for completing the Feedback Request exercise. For example, `Record yourself giving a sales pitch and request feedback from your peers.`

### InviteeQuantity

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** The number of peers or managers that the user is required to invite for giving feedback when `Type` is `PeerFeedback`. Each peer or manager receives an invitation to the assessment survey associated with the Feedback Request exercise.

When `Type` is `AIFeedback`, this value is always `1`.
- **Default value:** 1

### LearningItemId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the LearningItem record for the Feedback Request exercise. The value must be unique. This field is a relationship field.
- **Relationship name:** LearningItem
- **Relationship type:** masterdetail
- **Refers to:** [LearningItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitem.html)

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The title of the Feedback Request exercise. For example, `Practice Your Sales Pitch`.

### PromptTemplate

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The prompt template to use with this exercise when `Type` is `AIFeedback`.

### SurveyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the assessment survey that’s sent to peers and managers when `Type` is `PeerFeedback`. This field is a relationship field.
- **Relationship name:** Survey
- **Relationship type:** relationship
- **Refers to:** [Survey](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-survey.html)

### Type

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 61.0
- **Description:** The type of feedback used with this exercise.
- **Possible values:**
  - **AIFeedback** — AIFeedback — Users submit a video call, and Einstein Coach generates feedback from the call’s transcription. With this type, `PromptTemplate` is required. Available in API version 61.0 and later.
  - **PeerFeedback** — PeerFeedback — Users submit a URL to a sample of their work, and select peers and managers to review their work. Selected peers and managers complete an assessment survey. With this type, `SurveyId` is required. Available in API version 61.0 and later.
  - **Survey** — Survey — Users complete a survey as part of their enrolled employee enablement program. Available in API version 64.0 and later.

