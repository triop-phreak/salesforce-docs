---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fff484f173bae9f1dbe1843a48aeb9adf5e663e1cd164f693133d554bb966ab3
title: ActiveScratchOrg
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-activescratchorg.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-activescratchorg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d3b5a09bffd4b3c57f48288b376754636097b4af2e336da9b5e233591586a75
products:
  - Salesforce Platform
---

# ActiveScratchOrg

Represents an active scratch org.

## Version

Introduced in API version 40.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Fields

### AlmReference

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of this scratch org.

### Edition

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The org edition of this scratch org. Possible values are `Group`, `Developer`, `Enterprise`, and `Professional`. This field is read only.

### ExpirationDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Date when the scratch org expires. This field is read only.

### Features

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The features enabled in this scratch org, such as `MultiCurrency`. See the Salesforce DX Developer Guide for the full list of valid features. This field is read only.

### HasSampleData

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 41.0
- **Description:** Specifies whether the scratch org contains sample data. If set to `true`, the sample data is similar to the data in a Salesforce free trial org.
- **Default value:** false

### LastLoginDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date of the last user login to the scratch org. This field is read only.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated ID of this scratch org. This field is read only.

### Namespace

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace associated with this scratch org. This field is read only.

### OrgName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the scratch org. This field is read only.

### ScratchOrg

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The org ID of the scratch org. This field is read only.

### ScratchOrgInfoId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The id of the associated `ScratchOrgInfo` object. This field is read only.
- **Relationship name:** ScratchOrgInfo
- **Relationship type:** relationship
- **Refers to:** [ScratchOrgInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-scratchorginfo.html)

### SignupEmail

- **Type:** email
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The email address of the Administration user. This field is read only.

### SignupInstance

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The Salesforce instance on which this scratch org resides. This field is read only.

### SignupTrialDays

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of days between the scratch org's creation and expiration. This field is read only.

### SignupUsername

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The username of the Administration user of the scratch org. This field is read only.

### Snapshot

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Description:** If this scratch org was created from a scratch org snapshot, then this field contains either the name or ID of the snapshot. Specifically, the name corresponds to the `Name` field of the snapshot’s record in the OrgSnapshot standard object; the ID corresponds to the record ID.

If this scratch org wasn’t created from a snapshot, this field is empty. This field is read only.

### Template

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

## Usage

Salesforce automatically creates an instance of this object after a `ScratchOrgInfo` record moves to the Active state. The new `ActiveScratchOrg` gets many of its field values from the `ScratchOrgInfo` object with which it’s associated.

When you delete an `ActiveScratchOrg` record, its associated scratch org is deleted and its associated `ScratchOrgInfo` record is moved to the Deleted state.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ActiveScratchOrgFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ActiveScratchOrgHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ActiveScratchOrgShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

