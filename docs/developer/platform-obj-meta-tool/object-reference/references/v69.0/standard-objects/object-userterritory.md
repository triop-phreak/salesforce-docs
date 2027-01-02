---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f0f4e453a572662e3c21782a0459f5ab01f8d7428e21cf86492ba4879e51553
title: UserTerritory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userterritory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userterritory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bb33a92cc089b1ffb983ab45065b7645f7010bc44754c9b7f30a8abc57556ad
products:
  - Salesforce Platform
---
# UserTerritory

Represents a User who has been assigned to a Territory.

## Version

Introduced in API version 7.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- - Only available if territory management has been enabled for your organization.
- As of Spring ’20 and later, only users with the View Setup and Configuration permission can access this object, and only users with the Manage Territories permission can edit this object.

## Fields

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the user is active in the given territory (`true`), or inactive in the given territory (`false`):

- Users who are active in a territory are explicitly assigned to the territory and can have open opportunities, closed opportunities, or no opportunities associated with that territory.
- Users who are inactive in a territory are not explicitly assigned to the territory, but own an open or closed opportunity that is associated with the territory. For example, a user may have been transferred out of a territory, but still own opportunities in his or her old territory.

Until a user is deleted from a territory (not simply removed from the territory), the record is not returned in a `getDeleted()` call.
- **Default value:** false

### TerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the Territory to which the user has been assigned. This field is required when creating a record in API version 20.0 and later.
- **Relationship name:** Territory
- **Relationship type:** relationship
- **Refers to:** [Territory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory.html)

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the user. This field is required when creating a record.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

If a user is inactive in a territory, and the opportunities they own that are associated with the territory are all closed, the user is not returned in the Territories related list on the User page in Setup. Regardless of whether the user is inactive or the opportunities are closed, the user is returned in the Quotas related list.

