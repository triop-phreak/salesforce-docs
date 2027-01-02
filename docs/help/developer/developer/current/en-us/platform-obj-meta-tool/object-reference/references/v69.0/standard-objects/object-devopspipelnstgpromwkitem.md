---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81a996474828a46a42a022db18e6e144f1a83aa2351b1136e89d4e64f1ef6618
title: DevopsPipelnStgPromWkItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopspipelnstgpromwkitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelnstgpromwkitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b68548d011d68f6d6d9e22d22a59f5ceea8eb9c5e7ca3763bde3d8511182ec08
products:
  - Salesforce Platform
---

# DevopsPipelnStgPromWkItem

Represents the association between a work item and a pipeline stage promotion. The object tracks the merge status of the work item into the target stage branch in source control.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### DevopsPipelnStgPromId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the parent pipeline stage promotion record.

This field is a relationship field.
- **Relationship name:** DevopsPipelnStgProm
- **Relationship type:** masterdetail
- **Refers to:** [DevopsPipelnStgProm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelnstgprom.html)

### MergeCompletionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the merge operation for this specific work item was completed in the source control system.

### MergeRemoteReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A unique reference identifier from the remote source control provider, such as a Pull Request ID, for the merge associated with this promotion.

### MergeSourceBranchId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the source branch in the repository from which changes were merged for this work item during this promotion.

This field is a relationship field.
- **Relationship name:** MergeSourceBranch
- **Relationship type:** relationship
- **Refers to:** [SourceCodeRepositoryBranch](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sourcecoderepositorybranch.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique identifier for the pipeline stage promotion work item record.

### WorkItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the work item that is promoted.

This field is a relationship field.
- **Relationship name:** WorkItem
- **Relationship type:** relationship
- **Refers to:** [WorkItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workitem.html)

## Usage

Use this object to track how individual work items move forward through the release lifecycle. When a work item is promoted, either individually as part of custom promotion or as part of a stage promotion, this record captures the source branch information and the completion status of the merge operation in the source control system.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DevopsPipelnStgPromWkItemChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [DevopsPipelnStgPromWkItemFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [DevopsPipelnStgPromWkItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DevopsPipelnStgPromWkItemOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [DevopsPipelnStgPromWkItemShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

