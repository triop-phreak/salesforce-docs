---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33f3f209750af55295bd7337880f03a4cf1e847e865729d7df6419c865b89df2
title: ApexTriggerMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-apextriggermember.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextriggermember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f518256282c8c2006f5f476729b81450759903aaa8560679628ae1566768530
products:
  - Salesforce Platform
---
# ApexTriggerMember

Represents the working copy of an Apex trigger for editing, saving, or compiling in a MetadataContainer.

## Version

Introduced in API version 27.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- As of the Spring '20 release, to access ApexTriggerMember you must have both the View All Data and the Author Apex user permissions.

## Fields

### Body

- **Type:** textarea
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Description:** The data for the Apex trigger.

The `Body` field is the only field you can `update()` or `PATCH`.

### Content

- **Type:** textarea
- **Required:** No
- **Properties:** Update
- **Description:** A string representation of ApexTriggerMetadata that lists the version, status, and packaged versions of the corresponding Apex trigger.

### ContentEntityId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** A reference to an Apex trigger.

There can be only one `ContentEntityId` per ApexTriggerMember, otherwise, an error is reported.

This field is required if `FullName` is not specified.
- **Relationship name:** ContentEntity
- **Relationship type:** relationship
- **Refers to:** [ApexTrigger](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextrigger.html)

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 31.0
- **Description:** The full name of the associated object in the Metadata API. Use to avoid race conditions on create, before you have IDs.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

This field is required if `ContentEntityId` is not specified.

### LastSyncDate

- **Type:** datetime
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** The date that this ApexTriggerMember `Body` was replicated from the underlying entity.

When you deploy a MetadataContainer, this value is compared with the `LastModifiedDate` of the underlying Apex trigger. If `LastSyncDate` is older than `LastModifiedDate`, the deployment fails with an error.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Description:** An object that describes the version, status, and packaged versions of the corresponding Apex trigger.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### MetadataContainerId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** A reference to a [MetadataContainer](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-metadatacontainer.md) or [ContainerAsyncRequest](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-containerasyncrequest.md) object.

As part of a successful deployment, this field is reset from the ID of the deployed [MetadataContainer](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-metadatacontainer.md) to the ID of the corresponding [ContainerAsyncRequest](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-containerasyncrequest.md) object.

This field is required.
- **Relationship name:** MetadataContainer
- **Relationship type:** polymorphic
- **Refers to:** [MetadataContainer](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-metadatacontainer.html), [ContainerAsyncRequest](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-containerasyncrequest.html)

### SymbolTable

- **Type:** complexvalue
- **Required:** No
- **Properties:** Nillable
- **Description:** A complex type that represents all user-defined tokens in the `Body` of an ApexClass, ApexClassMember, or ApexTriggerMember and their associated line and column locations within the `Body`.

This field is null if the symbol table cannot be created. A symbol table can’t be created if the content referenced by the `ContentEntityId` field doesn’t use a symbol table. Compiler errors for the last deployment of the [MetadataContainer](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-metadatacontainer.md) in the `MetadataContainerId` field also prevent a symbol table from being created.

## Usage

To edit, save, or compile an Apex trigger, create an ApexTriggerMember object that references it. To create a trigger, use REST API or the Metadata API.

**note:** Once an ApexTriggerMember is successfully deployed in a [MetadataContainer](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-metadatacontainer.md), the `MetadataContainerId` is changed to the ID of the [ContainerAsyncRequest](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-containerasyncrequest.md), and the ApexTriggerMember can’t be modified or reused.

Apex triggers and classes are often dependent on each other for functionality. For example, a method in one class can call a method in another class. If source file A is dependent on modified source file B and you try to save and compile source file A before you’ve saved the changes to source file B, the compiler throws an error. To successfully save and compile a group of related source files, put the corresponding ApexTriggerMember and ApexClassMember objects in a single MetadataContainer object. Use ContainerAsyncRequest to send the MetadataContainer to the application server.

Each ApexTriggerMember object can only refer to a single MetadataContainer object. Multiple ApexTriggerMember objects can refer to the same MetadataContainer object.

