---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dc3069a7008ef98b349e7c355e64dcc6e7894bbf54457471ec668b5da12ba6a
title: UserPackageLicense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userpackagelicense.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userpackagelicense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d4aec1eccb64d43152676a32ff04dc03d0f62b6f581d32f8effe59f4186ace3
products:
  - Salesforce Platform
---
# UserPackageLicense

Represents a license for an installed managed package, assigned to a specific user.

## Version

Introduced in API version 8.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Fields

### IsRevoked

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 58.0
- **Description:** Reserved for internal use.
- **Default value:** false

### LastCreatedByChangeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** ID of the user access change record related to this managed package license assignment. This field is available only if user access policies are enabled.

This field is a relationship field.
- **Relationship name:** LastCreatedByChange
- **Relationship type:** relationship
- **Refers to:** [UserAccessChange](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-useraccesschange.html)

### LastDeletedByChangeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** ID of the user access change record related to this managed package license assignment being revoked. This field is available only if user access policies are enabled.

This field is a relationship field.
- **Relationship name:** LastDeletedByChange
- **Relationship type:** relationship
- **Refers to:** [UserAccessChange](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-useraccesschange.html)

### PackageLicenseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The 18-character Globally Unique ID (GUID) that identifies the package license

This is a relationship field.
- **Relationship name:** PackageLicense
- **Relationship type:** relationship
- **Refers to:** [PackageLicense](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-packagelicense.html)

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The User ID of the user licensed to use this package
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Use this object, in conjunction with PackageLicense, to provide users access to a managed package installed in your organization.

