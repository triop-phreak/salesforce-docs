---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e682f7b2bd055ad6c88f9fd9104ad51c4840b10c60798945b98f8251a6f14d5a
title: ProgramEnrollment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/field-on-standard-objects/netzero-sforce-api-objects-programenrollment.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-sforce-api-objects-programenrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5133dd3c02472a68bbb6627ff5f73aa3804b749ba71f61434d0a74b2936faf7
products:
  - Net Zero
---

# ProgramEnrollment

Represents details of enrollment for benefits in a program. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Scope3EmssnSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The scope 3 emissions source associated with the environment, social, and governance program. This field is a relationship field.
-   **Relationship Name**: Scope3EmssnSrc
-   **Relationship Type**: Lookup
-   **Refers To**: Scope3EmssnSrc

### StnryAssetEnvrSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The stationary asset associated with the environment, social, and governance program. This field is a relationship field.
-   **Relationship Name**: StnryAssetEnvrSrc
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetEnvrSrc

### SupplierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The supplier associated with the environment, social, and governance program. This field is a relationship field.
-   **Relationship Name**: Supplier
-   **Relationship Type**: Lookup
-   **Refers To**: Supplier

### VehicleAssetEmssnSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The vehicle asset associated with the environment, social, and governance program. This field is a relationship field.
-   **Relationship Name**: VehicleAssetEmssnSrc
-   **Relationship Type**: Lookup
-   **Refers To**: VehicleAssetEmssnSrc

For more information, see [ProgramEnrollment in Nonprofit Cloud](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/sforce_api_objects_programenrollment.htm).

