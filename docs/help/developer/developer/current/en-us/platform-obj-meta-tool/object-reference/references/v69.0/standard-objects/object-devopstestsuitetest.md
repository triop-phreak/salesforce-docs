---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7db1cb3b9777057fad5096888661369e2cc0d0b2d286265c1e974ed1df514bc8
title: DevopsTestSuiteTest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopstestsuitetest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestsuitetest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 849757708bd4d9c2e6bb7c77ff73353c4b5a1a2f72e71d34659ac50625af821d
products:
  - Salesforce Platform
---

# DevopsTestSuiteTest

Represents the association between a Lifecycle centre Test Suite and an individual DevOps Test, enabling tests to be organized, managed, and synchronized within a test suite.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DevopsTestId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the DevOps Test associated with this test suite entry.
- **Relationship name:** DevopsTest
- **Relationship type:** relationship
- **Refers to:** [DevopsTest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstest.html)

### DevopsTestSuiteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** References the parent Lifecycle centre Test Suite that contains this test.
- **Relationship name:** DevopsTestSuite
- **Relationship type:** masterdetail
- **Refers to:** [DevopsTestSuite](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestsuite.html)

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the test is currently active within the test suite.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The system-generated unique identifier for the record.

### SyncLogId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the synchronization log associated with this test suite entry.
- **Relationship name:** SyncLog
- **Relationship type:** relationship
- **Refers to:** [DevopsTestProviderSyncLog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestprovidersynclog.html)

### UniqueKey

- **Type:** textarea
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Stores a unique identifier used to uniquely distinguish this record within the organization.

