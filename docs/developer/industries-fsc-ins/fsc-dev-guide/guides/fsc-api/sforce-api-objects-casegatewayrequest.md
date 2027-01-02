---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87a625c94ddbd8922f36902bcf393f604be3e8c79dfdae5173aa592ce62ad8dc
title: CaseGatewayRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-casegatewayrequest.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-casegatewayrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29673a7c667a3b653215d17e177e51cf3b8f48280259b5059f2e402d9d3c6aaa
products:
  - Financial Services
---

# CaseGatewayRequest

Holds the JSON output from the Financial Services Cloud flows and serves as an endpoint for integration with backend systems. It records the data interchange between the integrated systems.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()`

## Fields

### CaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the associated case.

### IntegrationPayload

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The data payload for the integration, in JSON format. Here’s an example.

    
    ```javascript
    {
      "FlowName": "",
      "ServiceRequestNumber": "",
      "ServiceRequestId": "",
      "AccountId": "",
      "FinancialAccountId": ""
    }
    ```


### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, Sort
-   **Description**: An auto-generated string assigned to this record.

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the source system this record was obtained from.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of this record in the source system.

### StatusCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The status code of the transmission.

### StatusMessage

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The status of the transmission.

