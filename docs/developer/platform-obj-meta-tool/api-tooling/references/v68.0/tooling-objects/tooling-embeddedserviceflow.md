---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4787d2d9e2c0aa738ab7f7486f0014f776e4941a80cdf9f3615eaef0fca84e9b
title: EmbeddedServiceFlow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-embeddedserviceflow.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedserviceflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe027eebbcd7bcca75835f187679a0a06276d57365de9809070d745387f20af9
products:
  - Salesforce Platform
---
# EmbeddedServiceFlow

Represents a Flow Definition used by an Embedded Service deployment.

## Version

Introduced in API version 45.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- To access this type, you need the Customize Application user permission.

## Fields

### EmbeddedServiceConfigId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique ID of [EmbeddedServiceConfig](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedserviceconfig.md) (the Embedded Service deployment).
- **Relationship name:** EmbeddedServiceConfig
- **Relationship type:** masterdetail
- **Refers to:** [EmbeddedServiceConfig](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedserviceconfig.html)

### Feature

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The Embedded Service feature that uses this flow. This is a read-only field.
- **Possible values:**
  - **NotInUse** — NotInUse
  - **Base** — Base
  - **LiveAgent** — LiveAgent
  - **FieldService** — FieldService
  - **Flows** — Flows
  - **ChannelMenu** — ChannelMenu
  - **EmbeddedMessaging** — EmbeddedMessaging

### Flow

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The flow definition name. Use one of the listed standard flows or an ID of a [FlowDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flowdefinition.md) that you created.

Possible standard flow values are:

### FlowType

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The flow type used in a Flow (FL), Appointment Booking (FS), or Chat (LA) feature of Embedded Service.
- **Possible values:**
  - **FL_Flow** — FL_Flow
  - **FS_NewAppointment** — FS_NewAppointment
  - **FS_ModifyAppointment** — FS_ModifyAppointment
  - **FS_CancelAppointment** — FS_CancelAppointment
  - **LA_Survey** — LA_Survey

### IsAuthenticationRequired

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Specifies whether authentication is required for this flow (`true`) or not (`false`). Authentication is required if the `FlowType` is an Appointment Booking type. Default is `false`.
- **Default value:** false

## Usage

The EmbeddedServiceFlow specifies which FlowDefinitions are used by the Embedded Service features Appointment Booking, Chat, and Flow. A [FlowDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flowdefinition.md) executes a [Flow](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flow.md) object. A FlowDefinition can have more than one version of a Flow object but only the active one is executed.

Only certain `ProcessType` values of the Flow object are supported depending on which `FlowType` you select in the EmbeddedServiceFlow object.

- Appointment Booking features, where the `FlowType` starts with “FS”, only support `FieldServiceWeb` and `Appointments` values for `ProcessType`.
- Chat features, where the `FlowType` starts with “LA”, only support the `Flow` value for `ProcessType`.
- Flow features, where the `FlowType` starts with “FL”, only support the `Survey` value for `ProcessType`.

