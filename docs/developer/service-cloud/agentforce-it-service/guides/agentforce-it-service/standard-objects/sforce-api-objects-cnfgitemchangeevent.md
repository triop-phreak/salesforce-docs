---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b691eac9f4cccf24c2fd274e537a387bc45684b6c4eb468afa25bda66892a52d
title: CnfgItemChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-cnfgitemchangeevent.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgitemchangeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 973e2993aa64cf840cf27ace96fcb3bb97dd80ce20b0e7ac985816bce756875d
products:
  - Agentforce IT Service
---

# CnfgItemChangeEvent

Stores Configuration Item (CI) change events when a CI is created or updated in CMDB and matches a CI Type that's enabled for asset tracking. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### ChangeSource

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: Specifies whether the change originated from a configuration item or an asset.

### CnfgItmAttributes

-   **Type**: textarea
-   **Properties**: Create
-   **Description**: Stores unstructured name-value pairs (attributes) related to the Configuration Item record.

### CnfgItmRecord

-   **Type**: string
-   **Properties**: Create
-   **Description**: Stores the unique identifier (ID) for the associated Configuration Item record.

### CnfgItmRecordName

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: Stores the name of the associated Configuration Item record.

### CnfgItmTypeDef

-   **Type**: string
-   **Properties**: Create
-   **Description**: Stores the unique identifier (ID) of the Configuration Item Type Definition record.

### EventDateTime

-   **Type**: dateTime
-   **Properties**: Create
-   **Description**: Stores the date and time when the corresponding change event was recorded.

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies the platform event message.

### ReplayId

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: An opaque ID value that is populated by the system and refers to the position of the event in the event stream.

