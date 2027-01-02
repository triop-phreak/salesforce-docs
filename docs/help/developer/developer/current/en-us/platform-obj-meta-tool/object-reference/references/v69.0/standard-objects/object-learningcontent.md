---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5900fb5363cb9a123d7f125db974d100f8f6ce036c03036f3c57d7a731bae99c
title: LearningContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-learningcontent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningcontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb100fe4bb795a0ae7e9e81585f6634967514240352b8dd90bbf44f73d7ab7eb
products:
  - Salesforce Platform
---
# LearningContent

Represents a Trailhead or enablement site (myTrailhead) module assigned to a user in Workforce Engagement or Learning Paths. This object also represents a Trailhead module or video in an Enablement program exercise.

## Version

Introduced in API version 54.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- - The org must have a Workforce Engagement license.
- The user must have at least one Workforce Engagement permission set assigned to them: Workforce Engagement Admin, Workforce Engagement Analyst, Workforce Engagement Planner, Workforce Engagement Agent.
- For an enablement site (myTrailhead) module, the org must have a Sales Enablement license.
- For a Trailhead module or video in an Enablement program, the org must have an Enablement license.

## Fields

### ApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable
- **Introduced:** API version 56.0
- **Description:** The module's human-readable API name, such as `pure-aloe-sales-strategies`.

### AvailablePointCount

- **Type:** int
- **Properties:** Group, Nillable
- **Description:** The maximum points that a user can earn on their profile by completing the module. This value is the sum of points that the content creator assigns to the module’s units.

### ContainsAssessmentType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist
- **Introduced:** API version 54.0
- **Description:** Specifies the type of assessment that the content’s units include.
- **Possible values:**
  - **MultipleChoiceQuiz** — MultipleChoiceQuiz — All the content’s units have multiple-choice quizzes.
  - **HandsOnChallenge** — HandsOnChallenge — At least one unit has a hands-on challenge.

### ContentType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist
- **Description:** The type of content assigned to the user.
- **Possible values:**
  - **All** — All — The content is any supported type.
  - **Module** — Module — The content is a Trailhead or enablement site (myTrailhead) module.
  - **VideoLesson** — VideoLesson — The content is a video that's specified in the Enablement workspace in Digital Experiences and is used in an Enablement program.

### ContentUrl

- **Type:** url
- **Properties:** Group, Nillable
- **Description:** The absolute URL to the content, such as `https://purealoe.my.trailhead.com/en/content/sales-team-enablement/modules/pure-aloe-sales-strategies`.

### Description

- **Type:** string
- **Properties:** Nillable
- **Description:** The module’s description.

### DurationCount

- **Type:** int
- **Properties:** Group, Nillable
- **Description:** The total time, in minutes, for a learner to complete all units in the module. This value is the sum of the estimated times that the content creator assigns to the module’s units.

### ExternalId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The GUID that Trailhead uses to reference the module.

### ImageUrl

- **Type:** url
- **Properties:** Group, Nillable
- **Description:** The absolute URL to the module’s badge art image file.

### IsPublic

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group
- **Description:** Indicates whether the content is public Trailhead content (`true`) or private enablement site (myTrailhead) content (`false`).

The default value is `false`.
- **Default value:** false

### Title

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The module’s title.

