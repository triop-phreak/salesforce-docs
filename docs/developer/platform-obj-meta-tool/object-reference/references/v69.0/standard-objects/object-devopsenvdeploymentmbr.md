---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4b69213ad003b38263c4991e6f69e910168d4983e319edc0697101e92e7ad3d
title: DevopsEnvDeploymentMbr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopsenvdeploymentmbr.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvdeploymentmbr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2eb243bb67bfbf39162a755fa2715d7ae7f871e1f8cfa06b4ca06c99b0629bc8
products:
  - Salesforce Platform
---

# DevopsEnvDeploymentMbr

Represents a metadata component or configuration data record included in a deployment to a Lifecycle Center pipeline environment. Use it to verify what was promoted or deployed.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### ChangeType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Specifies the type of change for this member.

The default value is `NEW`.
- **Possible values:**
  - **CHANGE** — CHANGE — Update to an existing component.
  - **DATA** — DATA — Configuration data record.
  - **DELETE** — DELETE — A component marked for removal (destructive change).
  - **NEW** — NEW (default) — New component.
- **Default value:** NEW

### ChangedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the user who last modified the member.

This field is a relationship field.
- **Relationship name:** ChangedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ChangedOn

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the component was last modified.

### DevopsEnvDeploymentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the parent deployment record this member belongs to.

This field is a relationship field.
- **Relationship name:** DevopsEnvDeployment
- **Relationship type:** masterdetail
- **Refers to:** [DevopsEnvDeployment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvdeployment.html)

### MemberName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the metadata component or data record.

### MemberType

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The type of the component, such as CustomObject, ApexClass, or Layout.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique identifier for the deployment member record.

### NumberOfRecords

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of data records associated with this member, applicable when `ChangeType `is `DATA`.

### VersionNumber

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The version number of the component being deployed.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DevopsEnvDeploymentMbrFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [DevopsEnvDeploymentMbrHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

