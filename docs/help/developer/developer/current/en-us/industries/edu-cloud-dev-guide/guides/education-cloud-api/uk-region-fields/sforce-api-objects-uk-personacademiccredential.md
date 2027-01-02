---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e34a79843a7609d5663d1a0b6b6881d7633c1e2edcc6262241f2899774597559
title: PersonAcademicCredential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/uk-region-fields/sforce-api-objects-uk-personacademiccredential.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-uk-personacademiccredential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d32a75a1e9596e653dd26c4a7653a84e09b7321f90047545c2887c00960eed69
products:
  - Education
---

# PersonAcademicCredential

Represents an Academic Credential that a person has earned. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if United Kingdom Compliance and Configuration is turned on.

## Fields

### QualificationAwardedResult

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the result or classification of the academic credential.

### ThesisTitle

-   **Type**: string
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The title of the thesis that's associated with the individual.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PersonAcademicCredentialFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [PersonAcademicCredentialHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [PersonAcademicCredentialShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

