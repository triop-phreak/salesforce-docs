---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fdca2b459769305f739e620b53e5d46d2f2834e4c50e58e02e2d28c918cee5e
title: Automotive Cloud Fields on InternalOrganizationUnit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-internalorganizationunit.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-internalorganizationunit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5047c1cd72abf39e291a3cbe4749459e04cff542fe79b9772bdfcaa6084289c1
products:
  - Automotive
---

# Automotive Cloud Fields on InternalOrganizationUnit

Standard fields extend the InternalOrganizationUnit object for use in Automotive Cloud to represent account structures or departments within a company. This object is available in Automotive Cloud in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

**See Also**  


-   [*Object Reference for the Salesforce Platform*: InternalOrganizationUnit](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_internalorganizationunit.htm)

## Fields

### `AccountId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account associated with this record. This field is a relationship field.
-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

