---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a3a792023669683a01fcbd081ee4996b764b5e0b410328c7a6aadf6ac6b40d6
title: SurveyPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-surveypage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveypage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f1a3d1bd060b41a372fed6a14732a854d98890e87855ee8186cf63b6b298580
products:
  - Salesforce Platform
---
# SurveyPage

Represents a page, such as the title page or a question page, in a survey.

## Version

Introduced in API version 40.0.

## Supported Calls

`getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

**note:** You can’t define custom fields for the SurveyPage object using the Object Manager.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique API name of this SurveyPage object.

### DisplayOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the survey page that appears in the UI.

### SurveyVersionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The version of the survey that the page belongs to.
- **Relationship name:** SurveyVersion
- **Relationship type:** masterdetail
- **Refers to:** [SurveyVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyversion.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SurveyPageChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

