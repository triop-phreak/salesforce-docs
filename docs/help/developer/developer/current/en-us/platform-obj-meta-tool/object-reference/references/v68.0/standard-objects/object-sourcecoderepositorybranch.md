---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7551f13fda3524c820d1ab643ea9d445c4fe2d6281bcf74051220de9537c970
title: SourceCodeRepositoryBranch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-sourcecoderepositorybranch.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sourcecoderepositorybranch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 809ee2b65334912dad3895b258706290fa33a02960baaae60669b7854507d872
products:
  - Salesforce Platform
---
# SourceCodeRepositoryBranch

Represents a specific branch within a source control repository, such as a feature branch for a work item or a release branch for a pipeline stage. Work Item and Pipeline Stage records refer to this object.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### IgnoreRules

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Serialized JSON representation of the preprocessed contents of the .forceignore file on the branch.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the branch as it exists in the source control provider. For example, feature/WI-000001.

### ParentRemoteReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique identifier of the parent branch from which this branch was originally created. In GitHub, this ID is called a SHA. DevOps Center uses this ID to recreate the branch if necessary.

### RemoteReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique identifier representing the latest synced state of this branch in the source control provider. In GitHub, this ID is called the HEAD SHA.

### RemoteReferenceDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The last date and time when the branch identified by Remote Reference field was last updated or synced.

### SourceCodeRepositoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the parent SourceCodeRepository record in which the branch lives.

This field is a relationship field.
- **Relationship name:** SourceCodeRepository
- **Relationship type:** masterdetail
- **Refers to:** [SourceCodeRepository](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sourcecoderepository.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates the current health or sync state of the branch.
- **Possible values:**
  - **DEPLOYMENT_ERROR** — DEPLOYMENT_ERROR — A deployment to the environment associated with this branch failed.
  - **MERGE_CONFLICT** — MERGE_CONFLICT — A conflict exists between this branch and its target promotion branch.

## Usage

Use this object to track the state of the feature branch every time a developer starts a new work item. Similarly, each stage in a pipeline is mapped to a specific branch defined in this object. It stores remote references (commit SHAs) and tracks sync issues like merge conflicts.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SourceCodeRepositoryBranchChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [SourceCodeRepositoryBranchFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [SourceCodeRepositoryBranchHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [SourceCodeRepositoryBranchOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SourceCodeRepositoryBranchShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

