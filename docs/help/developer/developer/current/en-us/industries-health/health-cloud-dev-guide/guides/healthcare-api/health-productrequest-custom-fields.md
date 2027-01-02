---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 619355353deb5ac2fb1ec37212b11b6e2161d196826318da5ea1a472c830cb8c
title: Fields on ProductRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/health-productrequest-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-productrequest-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce27c9a54f2a8328215b94d30eb7b666bc37f29a69eecfc5786f289f7cf154af
products:
  - Health
---

# Fields on ProductRequest

Health Cloud fields extend the standard ProductRequest object to associate it with care programs and to track modification history.

## Fields

### CareProgramEnrolleeId

-   **Type**: Reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the care program enrollee associated with the product request. This field is available from API version 49.0 and later.

    This is a relationship field.

-   **Relationship Name**: CareProgramEnrollee
-   **Refers To**: CareProgramEnrollee

### LastModifiedById

-   **Type**: Reference
-   **Properties**: Aggregatable, Defaulted on create, Filter, Group, Sort
-   **Description**: ID of the user who last updated this object.

