---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca110c9d62459b4fd504cd25e438beaf855fdbb25a4337cb02e97b311b08f064
title: AssessmentQuestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/field-on-standard-objects/sforce-api-objects-assessmentquestion.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-assessmentquestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 297b05dbd73feace1b389aa0ed16418010ac98eada9bc4ce8995a7bca7b9051b
products:
  - Net Zero
---

# AssessmentQuestion

Stores the questions required for an assessment. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DisclosureDefinitionVer

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the predefined disclosure definition version associated with the assessment question.
-   **Possible values**:

    -   `CsrdVersion3ForHybridMS365`—CSRD V3 Microsoft 365 Word Hybrid Mode
    -   `CsrdVersion4ForHybridMS365`—CSRD V4 Microsoft 365 Word Hybrid Mode

### DisclosureDefinitionVerRefId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The custom disclosure definition version associated with the assessment question. This field is a relationship field.
-   **Relationship Name**: DisclosureDefinitionVerRef
-   **Refers To**: DisclosureDefinitionVersion

For more information, see [AssessmentQuestion in Industries Common Resources Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_assessmentquestion.htm).

