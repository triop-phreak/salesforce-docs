---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 514faf433380c2af4271afad17e38cbffd64ea1494054f7ff2310e2304ad058b
title: StaticDynamicValMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-staticdynamicvalmapping.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-staticdynamicvalmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5311006b8dd89ced8d142e8f0c2fe4a09cb9edcbac6d049ad5b4a6bdbf18c06
products:
  - Agentforce IT Service
---

# StaticDynamicValMapping

Represents the mapping configuration between values of a dynamic picklist on a source object to the values of a static picklist on a target object. This object is available in API version 65.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### Attribute

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The additional details related to the specific event for which the static and dynamic values are mapped.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is automatically generated, but you can supply your own value if you create the record using the API. When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance may slow while Salesforce generates one for each record.

### DynamicValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The dynamic picklist field value which needs to be mapped.

### DynamicValueObject

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The object on which there's a dynamic picklist for which values are mapped.

### DynamicValueObjectField

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The dynamic picklist field for which values are mapped.

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The language of the record.

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The UI label of the record.

### StaticValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The static picklist field value which needs to be mapped.

### StaticValueObject

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The object on which there's a static picklist for which values are mapped.
-   **Possible values**:

    -   `SrvcMgmntRecEvntAsgnt`

### StaticValueObjectField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The static picklist field for which values are mapped.
-   **Possible values**:

    -   `Usage`

