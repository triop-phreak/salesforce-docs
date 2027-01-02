---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01285423466c79a7a8daaec3fba78ce866c0b5412ddf70ed2fad3fc42d5f986f
title: FinServ SvcCatalogRequest Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-api-objects-svccatalogrequest-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-objects-svccatalogrequest-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 061281d488ad6d4514332bf5ff1d77338d77ef4c112469ecd8586dfa5e685adc
products:
  - Financial Services
---

# FinServ SvcCatalogRequest Custom Fields

Represents a request made by a user using the Service Catalog. The CaseId custom field extends the SvcCatalogRequest object for use in Financial Services Cloud.

## Fields

### CaseId__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The case associated with a service process request. This field is available in API version 57.0 and later.

    This field is a relationship field.

-   **Relationship Name**: Case
-   **Relationship Type**: Lookup
-   **Refers To**: Case

