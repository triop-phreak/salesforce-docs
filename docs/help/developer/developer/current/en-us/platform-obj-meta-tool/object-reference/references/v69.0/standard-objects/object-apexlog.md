---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d830b76cae1fdf8da5ae6db01bd7e553cc145ebb725b5776081fce78441c69c6
title: ApexLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apexlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb8b894b89c4e20b9c0c087e3383d341fdcb6e055b7cc10442de5bebb1b519d0
products:
  - Salesforce Platform
---

# ApexLog

Represents a debug log containing information about a transaction, including information about Apex, Visualforce, and workflow and validation rules.

## Version

Introduced in API version 19.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Fields

### Application

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** This value depends on the client type that triggered the log.

- For API clients, this value is the client ID.
- For browser clients, this value is `Browser`.

### DurationMilliseconds

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** Duration of the transaction in milliseconds.

### Location

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies the location of the origin of the log. Values are:
- **Possible values:**
  - **Monitoring** — Monitoring — Log is generated as part of debug log monitoring. These types of logs are maintained for seven days or until a user deletes them.
  - **SystemLog** — SystemLog — Log is generated from the Developer Console. These types of logs are maintained for 24 hours or until the user clears them.

### LogLength

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** Length of the log in bytes.

### LogUserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the user whose actions triggered the debug log.

This is a polymorphic relationship field.
- **Relationship name:** LogUser
- **Relationship type:** polymorphic
- **Refers to:** [SelfServiceUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-selfserviceuser.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Operation

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Name of the operation that triggered the debug log, such as `APEXSOAP`, `Apex Sharing Recalculation`, and so on.

### Request

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Request type. Values are:

- `API`—Request came from the API
- `Application`—Request came from the Salesforce user interface

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The unique identifier of the request that triggered the debug log. Use this request identifier to correlate multiple debug logs triggered by the same request.

### StartTime

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** Start time of the transaction.

### Status

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Status of the transaction. This value is either `Success`, or the text of an unhandled Apex exception.

## Usage

You can read information about this object, as well as delete it, but you can't update or insert it.

