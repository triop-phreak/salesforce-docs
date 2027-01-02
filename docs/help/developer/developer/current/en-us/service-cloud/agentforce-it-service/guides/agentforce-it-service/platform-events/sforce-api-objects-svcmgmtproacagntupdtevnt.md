---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6401f5a89cf2bb3eee69bcbd27cbafd696106f56477cf88fce07c2c151df055
title: SvcMgmtProacAgntUpdtEvnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/platform-events/sforce-api-objects-svcmgmtproacagntupdtevnt.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-svcmgmtproacagntupdtevnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b53c29badbbca208ea0f221ba85ea23db358452bed9df9b6d6a95aa905ea8c8
products:
  - Agentforce IT Service
---

# SvcMgmtProacAgntUpdtEvnt

Represents an event that gets the updated details from the response of a proactive agent action and sends the updated details to be displayed on a record page when the user refreshes the action. The event stores details such as the source record for which the action is triggered, the message type for which detals are stored, and the status of the response. This object is available in API version 65.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|No|
|Flows|No|
|Processes|No|
|Streaming API (CometD)|Yes|

## Special Access Rules

The SvcMgmtProacAgntUpdtEvnt object is available only when Incident Actor Agent and Service Cloud are enabled.

## Fields

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies a platform event message.

### MessageType

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Required. The type of message associated with proactive agents for which details are shared by the event.

### ReplayId

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren't guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### ResponseStatus

-   **Type**: picklist
-   **Properties**: Nillable, Restricted picklist
-   **Description**: Required. The status of the response received by the event from a proactive agent. Possible values are `Failure`, `InProgress` (In Progress), or `Success`.

### SourceRecord

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Required. The record for which a proactive agent is triggered.

