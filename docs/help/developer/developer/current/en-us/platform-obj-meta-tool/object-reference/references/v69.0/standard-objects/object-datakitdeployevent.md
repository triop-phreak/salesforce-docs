---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89a9fdd4597c1f22ed5a93f45fdfba517bd9ab0615520214f46cef97f4779309
title: DataKitDeployEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datakitdeployevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datakitdeployevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fe213c6459eef13f953a287f544ce3b139b0c8a6b067c4741ce53b731c82ad4
products:
  - Salesforce Platform
---

# DataKitDeployEvent

Represents a data kit deployment event that notifies subscribers of the status of the data kit component deployment.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `describeSObjects()`

## Special Access Rules
- Users that have access to Data Cloud.

## Fields

### DataKitDeployStatus

- **Type:** picklist
- **Properties:** Create, Nillable, Restricted picklist
- **Introduced:** API version 62.0
- **Description:** The deployment status of the components deployed from a data kit.
- **Possible values:**
  - **Active** — Active
  - **Deleting** — Deleting
  - **Error** — Error
  - **Inactive** — Inactive
  - **Processing** — Processing

### DataKitName

- **Type:** string
- **Properties:** Create, Nillable
- **Introduced:** API version 61.0
- **Description:** Name of the data kit from which a component is deployed.

### DataspaceName

- **Type:** string
- **Properties:** Create, Nillable
- **Introduced:** API version 61.0
- **Description:** Name of the data space into which a component is deployed.

### DeployStartTime

- **Type:** datetime
- **Properties:** Create, Nillable
- **Introduced:** API version 61.0
- **Description:** The date and time the deployment starts.

### ErrorDetails

- **Type:** textarea
- **Properties:** Create, Nillable
- **Introduced:** API version 61.0
- **Description:** Explanation of the error.

### EventCreationDate

- **Type:** datetime
- **Properties:** Create, Nillable
- **Introduced:** API version 61.0
- **Description:** The date and time the data kit deploy creation event was created.

### EventPublishDate

- **Type:** datetime
- **Properties:** Create, Nillable
- **Introduced:** API version 61.0
- **Description:** The date and time of the data kit deploy publish event.

### EventType

- **Type:** picklist
- **Properties:** Create, Nillable, Restricted picklist
- **Introduced:** API version 64.0
- **Description:** The event type action of the data kit components.
- **Possible values:**
  - **Deploy** — Deploy
  - **Undeploy** — Undeploy

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 52.0
- **Description:** The unique ID of the event.

### IsDataKitDeployStatusSuccess

- **Type:** string
- **Properties:** Create, Nillable
- **Introduced:** API version 61.0
- **Description:** Status of the data kit component deployment. Possible values are:

- `Active`
- `Failure`

### JobIdentifier

- **Type:** string
- **Properties:** Create, Nillable
- **Introduced:** API version 61.0
- **Description:** Data kit component deployment job identifier.

### ReplayId

- **Type:** id
- **Properties:** Nillable
- **Description:** The ID of the data kit deploy event replay.

### TemplateName

- **Type:** string
- **Properties:** Create, Nillable
- **Introduced:** API version 61.0
- **Description:** The template name from which the data kit deploy event is created.

