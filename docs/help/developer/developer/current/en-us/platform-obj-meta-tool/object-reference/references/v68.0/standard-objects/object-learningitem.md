---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 438f299d5412cd33e28d9ce12c3a7976b4fcfe15f0718e2e0afd77669c13154a
title: LearningItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-learningitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6099a8aaa63934e8c4a2c54428f2a57abc7d75785ea85e297dd62b977450f640
products:
  - Salesforce Platform
---
# LearningItem

Represents an item that requires users to take action, including a Learning Paths entry, an Enablement program, or an exercise with linked content in an Enablement program. For Learning Paths, users are assigned a learning item to complete. For Enablement programs and exercises, users are assigned a program or can self-enroll in shared programs.

## Version

Introduced in API version 51.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- - For Enablement admins to create, update, and delete Enablement programs, the Design and Deliver Enablement Programs permission is required. This permission is enabled by default as part of the Manage Enablement Essentials permission set, which comes with the Enablement add-on license.
- For users who take Enablement programs, the Take Enablement Programs permission is required. This permission is enabled by default as part of the Use Enablement Programs permission set, which comes with the Enablement add-on license.
- For partner users who take Partner Enablement programs, the Take Partner Enablement Programs permission is required. This permission is enabled by default as part of the Use Partner Enablement Programs permission set, which comes with the Enablement add-on license. Partner Enablement also requires a [supported Partner Relationship Management (PRM) add-on license](https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&type=5).

## Fields

### CustomLearningItemTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The ID of a learning item type record if this learning item represents a custom exercise type in an Enablement program. This field is required when the `Type` field’s value is `CustomContent`.

This field is a relationship field.
- **Relationship name:** CustomLearningItemType
- **Relationship type:** relationship
- **Refers to:** [LearningItemType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitemtype.html)

### EnablementProgramId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of an Enablement program that contains the outcome, milestone, or exercise.

This field is a relationship field.
- **Relationship name:** EnablementProgram
- **Relationship type:** relationship
- **Refers to:** [EnablementProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enablementprogram.html)

### LearningContentId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** The ID of the record that represents a Trailhead module or video in a sales program exercise. This field is a relationship field.

### ParentLearningItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Relationship name:** ParentLearningItem
- **Relationship type:** relationship
- **Refers to:** [LearningItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitem.html)

### PromptId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Relationship name:** Prompt
- **Relationship type:** relationship
- **Refers to:** [Prompt](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prompt.html)

### StandardCustomContentMetadata

- **Type:** textarea
- **Properties:** Create, Nillable
- **Introduced:** API version 65.0
- **Description:** Reserved for future use.

### StandardCustomLearningItemType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0
- **Description:** Reserved for future use.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 60.0
- **Description:** The type of learning item.
- **Possible values:**
  - **CustomContent** — CustomContent — Custom exercise content in an Enablement program, such as a screen flow, content from external repositories, or other custom content sources. Available in API version 62.0 and later.
  - **EnablementProgram** — EnablementProgram
  - **LearningContent** — LearningContent — Trailhead module
  - **LearningLesson** — LearningLesson — Lesson exercise in an Enablement program
  - **LearningLink** — LearningLink — Audio Recording, Document, Scheduled Event, or Other exercise in an Enablement program
  - **LearningPractice** — LearningPractice — Feedback Request exercise in an Enablement program
  - **StandardCustomContent** — StandardCustomContent — Standard Custom exercise content in an Enablement program. Reserved for future use.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [LearningItemOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md): Introduced in API version 60.0.

- [LearningItemShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md): Introduced in API version 60.0.

