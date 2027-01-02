---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68b30a98cf05d3caae3227d4ad8e27793429a59ce896a3d1ca212e58af34a428
title: LearnerAchievement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-learnerachievement.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-learnerachievement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fbf06f94198cc33934fdbf02fdffd824b22dabe86262cf0a7c38ef20ba08089
products:
  - Education
---

# LearnerAchievement

Represents the learner's achievement record associated with a learning achievement and learner contact. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### IsHonors

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the credential includes an honors distinction (true) or not (false).

### HonorsClass

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The classification of honors awarded to the recipient.

