---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e593eeb26cf1d331eef87e694fac8c45cca489c432bbd7ac13499cf1b60e83fe
title: Award
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-award.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-award.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40d98400a9ebf80374a628d0dcc2f8ebbfee8a65a9c23ef93c17a32e607c4db8
products:
  - Education
---

# Award

Represents a person's or organization's professional awards. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsCertification

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the award is a certification (true) or not (false).
-   **Default value**: `false`

### IsVerified

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates if the award is verified (true) or not (false).
-   **Default value**: `false`

For more information, see [Award in the Life Sciences developer guide](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_award_hc.htm).

