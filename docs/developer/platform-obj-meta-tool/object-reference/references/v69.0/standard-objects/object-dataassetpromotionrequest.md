---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bf54d6417c689d00f17d8df43bdb46748fed9a8431df7343ff364b740b5953b
title: DataAssetPromotionRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-dataassetpromotionrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dataassetpromotionrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 630b79d6a9c1dda4d568cbc950773d288108d8d5605233f836b5c0fa3a8351c6
products:
  - Salesforce Platform
---

# DataAssetPromotionRequest

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AcknowledgedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** AcknowledgedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### AcknowledgedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### AdditionalInfo

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0

### Asset

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### AssetLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### CancelledById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** CancelledBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### CancelledDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### CompletedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** CompletedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### CompletedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### DebugInfo

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 67.0

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### ErrorCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0

### FailedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### InstalledDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code, which controls the language of the Data Asset Promotion Request.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for this Data Asset Promotion Request value. This display value is the internal label that doesn't get translated.

### MigrationSucceededDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### NumberOfDependencies

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PackageInfo

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0

### PersonalOrg

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PersonalOrgWorkspace

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PkgExportStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### PkgExportedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Relationship name:** PkgExportedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### PkgExportedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### ProductionOrg

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ProductionOrgWorkspace

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PromotionAdditionalInfo

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0

### PromotionApprovalFlow

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 66.0

### RejectionComment

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### RequestedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** RequestedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### RequestedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### RequesterComment

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### RevertedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** RevertedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### RevertedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 68.0

### SourceRequest

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### TargetAsset

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### TargetRequest

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### TaskType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### WorkspaceAssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** WorkspaceAsset
- **Relationship type:** relationship
- **Refers to:** [AnalyticsWorkspaceAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsworkspaceasset.html)

