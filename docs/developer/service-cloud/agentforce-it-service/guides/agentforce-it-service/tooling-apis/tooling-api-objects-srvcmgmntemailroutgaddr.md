---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 563c2b3cbc739f58f9d6f55ccdfac6ed0080f7c4159f2c79e6977b2f31766c4b
title: SrvcMgmntEmailRoutgAddr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/tooling-apis/tooling-api-objects-srvcmgmntemailroutgaddr.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/tooling-api-objects-srvcmgmntemailroutgaddr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 899527343a5fe6203fc26168f11f0e25b77b563a01836515d405fbbe697f0c74
products:
  - Agentforce IT Service
---

# SrvcMgmntEmailRoutgAddr

Represents the relationship between an email address and a generated email address for a specific type of service management operation, such as an incident. This object is available in API version 65.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### AssignedDefaultImpactValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The default value for impact assigned to an incident when it is reported by the employee using the email address.

### AssignedDefaultUrgencyValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The default value for urgency assigned to an incident when it is reported by the employee using the email address.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is automatically generated, but you can supply your own value if you create the record using the API. When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance may slow while Salesforce generates one for each record.

### DisplayName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The display name or label of the routing address configuration.

### EmailAddress

-   **Type**: email
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The email address to which your customers direct their questions. Emails are forwarded from this address.

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The language of the record.

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The UI label of the record.

### ServiceOperationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of service operation for which the routing address is configured.
-   **Possible values**:

    -   `EmailToIncident`

