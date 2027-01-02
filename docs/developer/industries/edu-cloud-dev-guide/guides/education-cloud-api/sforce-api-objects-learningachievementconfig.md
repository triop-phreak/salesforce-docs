---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 411030d6f40181b6c6b9b3d9a0a2f4acea3c838c0b0f9e802d4276a5b903fb56
title: LearningAchievementConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-learningachievementconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningachievementconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e15b263e1896807fc1c545396cce914b3ae60fc086264c5c376b3c13fcc6e6c3
products:
  - Education
---

# LearningAchievementConfig

Represents the mapping details between a Learning Achievement type and a Learning Achievement record type. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description of the Learning Achievement Configuration record.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The API name of the Learning Achievement Configuration record.

### IconName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The icon for the Learning Achievement type that is shown on the Learning Program Builder.

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The supported language for the learning achievement configuration.
-   **Possible values**:

    -   `da`—Danish
    -   `de`—German
    -   `en_US`—English
    -   `es`—Spanish
    -   `es_MX`—Spanish (Mexico)
    -   `fi`—Finnish
    -   `fr`—French
    -   `it`—Italian
    -   `ja`—Japanese
    -   `ko`—Korean
    -   `nl_NL`—Dutch
    -   `no`—Norwegian
    -   `pt_BR`—Portuguese (Brazil)
    -   `ru`—Russian
    -   `sv`—Swedish
    -   `th`—Thai
    -   `zh_CN`—Chinese (Simplified)
    -   `zh_TW`—Chinese (Traditional)

### LearningAchievementType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the type of Learning Achievement.
-   **Possible values**:

    -   `AchievementGroup`—Achievement Group
    -   `AchievementGroupAll`—Achievement Group All
    -   `Custom`
    -   `LearningCourse`—Learning Course
    -   `LearningProgram`—Learning Program
    -   `Skill`—Skill

### LearningAchvRecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The record type that's associated with the Learning Achievement type.

    This field is a relationship field.

-   **Relationship Name**: LearningAchvRecordType
-   **Relationship Type**: Lookup
-   **Refers To**: RecordType

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the Learning Achievement type.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The namespace prefix of the Learning Achievement Configuration record.

