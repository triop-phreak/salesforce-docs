---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: feb0f4d743b0978b0fee274fd27d3e37190545c63528670d9283a89b1a81b215
title: SurveyVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-surveyversion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdf42e18e60bd13f96d99b401e5c20d997740fde8c98307a5fc53c39d6b511dc
products:
  - Salesforce Platform
---
# SurveyVersion

Represents a version of a survey.

## Version

Introduced in API version 40.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

**note:** You can’t define custom fields for the SurveyVersion object using the Object Manager.

## Fields

### BrandingSetId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the branding set associated with the survey version.
- **Relationship name:** BrandingSet
- **Relationship type:** relationship
- **Refers to:** [BrandingSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-brandingset.html)

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 41.0
- **Description:** The description of this survey version.

### IsTemplate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 50.0
- **Description:** Indicates whether the survey version is a template. Template surveys are automatically shared with all users in your Salesforce org.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the survey that appears in the UI.

### SurveyId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the survey associated with the survey version.
- **Relationship name:** Survey
- **Relationship type:** masterdetail
- **Refers to:** [Survey](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-survey.html)

### SurveyStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the survey. Possible values include:
- **Possible values:**
  - **Active** — Active
  - **Draft** — Draft
  - **Obsolete** — Obsolete
  - **InvalidDraft** — InvalidDraft

### SurveyStyleSetId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Relationship name:** SurveyStyleSet
- **Relationship type:** relationship
- **Refers to:** SurveyStyleSet

### VersionNumber

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The version number of the survey.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SurveyVersionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

