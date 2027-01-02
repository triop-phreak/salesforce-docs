---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4d9b4f5ae8da46e783530e6242482e12160759677f1219defc8f944d28bcb2d
title: Skill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-skill.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-skill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5e941e4a6948303cccb0eb545adf152b2fd5149c203b9ed0b69fd04ef4164a0
products:
  - Automotive
---

# Skill

Represents a skill that service resources have. For technician type service resources, the skill represents their area of expertise. For asset type service resources, the skill must be specified as Test Drive. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Automotive Scheduler must be enabled.

## Fields

### `Description`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the skill.

### `DeveloperName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the record was last viewed.

### `MasterLabel`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the skill.

### `TypeId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of skill. This field is a relationship field.
-   **Relationship Name**: Type
-   **Relationship Type**: Lookup
-   **Refers To**: SkillType

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [SkillChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.

