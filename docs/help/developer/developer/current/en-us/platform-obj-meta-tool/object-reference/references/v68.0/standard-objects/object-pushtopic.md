---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbaa63fe314bb3961b275524856f267a9e8f847e2addf21fd19a9805d797f8a9
title: PushTopic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-pushtopic.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pushtopic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0523f7a163b4b18c4bc3ac6333ffd57146d6651e20d973275ec0568e0e52c9e5
products:
  - Salesforce Platform
---
# PushTopic

Represents a query that is the basis for notifying Streaming API clients of changes to records in an org.

## Version

Introduced in API version 21.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- - This object is available only if Streaming API is enabled for your org.
- Users with the Create permission can create this record.
- To receive notifications, users must have read access on both the object in the PushTopic query and the PushTopic itself.

## Fields

### ApiVersion

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** Required. API version to use for executing the query specified in `Query`. It must be an API version greater than 20.0. If your query applies to a custom object from a package, this value must match the package's `ApiVersion`.

Example value: ${apiVersion}

### Description

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Description of the PushTopic. Limit: 400 characters

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 23.0
- **Description:** Indicates whether the record currently counts towards the organization's allocation.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Descriptive name of the PushTopic, such as `MyNewCases` or `TeamUpdatedContacts`. Limit: 25 characters. This value identifies the channel and must be unique.

### NotifyForFields

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 24.0
- **Description:** Specifies which fields are evaluated to generate a notification.
- **Possible values:**
  - **All** — All
  - **Referenced** — Referenced
  - **Select** — Select
  - **Where** — Where

### NotifyForOperationCreate

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 29.0
- **Description:** `true` if a create operation should generate a notification, otherwise, `false`. Defaults to `true`.

### NotifyForOperationDelete

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 29.0
- **Description:** `true` if a delete operation should generate a notification, otherwise, `false`. Defaults to `true`. Clients must connect using the `cometd/29.0` (or later) Streaming API endpoint to receive delete and undelete event notifications.

### NotifyForOperationUndelete

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 29.0
- **Description:** `true` if an undelete operation should generate a notification, otherwise, `false`. Defaults to `true`. Clients must connect using the `cometd/29.0` (or later) Streaming API endpoint to receive delete and undelete event notifications.

### NotifyForOperationUpdate

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 29.0
- **Description:** `true` if an update operation should generate a notification, otherwise, `false`. Defaults to `true`.

### NotifyForOperations

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 24.0
- **Description:** Specifies which record events may generate a notification.

In API version 29.0 and later, this field is read-only, and doesn’t contain information about delete and undelete events. Use `NotifyForOperationCreate`, `NotifyForOperationDelete`, `NotifyForOperationUndelete` and `NotifyForOperationUpdate` to specify which record events should generate a notification.

A value of `Extended` means that neither create or update operations are set to generate events.
- **Possible values:**
  - **All** — All
  - **Create** — Create
  - **Extended** — Extended
  - **Update** — Update

### Query

- **Type:** string
- **Properties:** Create, Filter, Sort, Update
- **Description:** Required. The SOQL query statement that determines which record changes trigger events to be sent to the channel.

Limit: 1,300 characters

## Usage

The PushTopic defines when notifications are generated in the channel. Determine which fields to configure by checking out these links in the Streaming API Developer Guide.

- [PushTopic Queries](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/pushtopic_queries.htm)
- [Events](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/events.htm)
- [Notifications](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/notifications.htm)

