---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be115d8fd0c7bce7b6d29eedb6df1162ee3fff274429b2aea1eb7e98bd2b59ac
title: Survey
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-survey.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-survey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72f8ccdf30be272eae57151a0d7c5c2744f867ed22b71738cf3fd48a9405cf15
products:
  - Salesforce Platform
---
# Survey

Represents a survey.

## Version

Introduced in API version 40.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

**note:** You can’t define custom fields for the Survey object using the Object Manager.

## Fields

### ActiveVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** The ID of the survey version currently activated.
- **Relationship name:** ActiveVersion
- **Relationship type:** relationship
- **Refers to:** [SurveyVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyversion.html)

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 41.0
- **Description:** The description of the survey. This field isn’t visible in the UI.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The survey’s unique API name.

### IsPartialSaveEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 63.0
- **Description:** Indicates whether to save the partial responses for the survey (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### LatestVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** The ID of the most recent version of this survey.
- **Relationship name:** LatestVersion
- **Relationship type:** relationship
- **Refers to:** [SurveyVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-surveyversion.html)

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the survey that appears in the UI. This field is read-only from API version 50.0.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### SurveyType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 46.0
- **Description:** Type of the survey. The default value is Survey.

Possible values are:

- `ASSESSMENT` — Survey type for sales enablement teams.
- `BASIC` — Survey with a question page with like or dislike, long text, multiple selection, NPS, rating, short text, and single selection questions, and without inserted participant responses, display logic, and page branching logic.
- `SURVEY` — Survey with all the available features.

### TotalVersionsCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of versions of the survey.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SurveyChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [SurveyFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 42.0.

- [SurveyOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SurveyShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

