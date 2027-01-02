---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30a24c4759368750a97c5a8fd4154eef1125b76ed20a1b0c95a349b9eb3c449b
title: ContentWorkspace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contentworkspace.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentworkspace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdfb36e18fbdd35692b9f6c961998dbac851cb6aaa69f2208f9f48189677522c
products:
  - Salesforce Platform
---

# ContentWorkspace

Represents a content library.

## Version

Introduced in API version 17.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

**note:** create( ), update( ) and delete( ) on ContentWorkspace are supported in API version 40.0 and later only.

## Special Access Rules
- - The Access Libraries user permission allows orgs to make libraries available to users without requiring that they have the legacy Salesforce CRM Content license. This permission is available for profiles and permission sets on most standard user licenses, and isn’t available for High Volume Customer Portal, Customer Community, or Chatter Free licenses. Available in API versions 40.0 and later.
- Users with the Create Libraries user perm or the Manage Salesforce CRM Content administrator permission can create libraries (ContentWorkspaces) from the Libraries tab in Salesforce Classic and from the API.
- Customer and Partner Portal users can only edit the library document object if they have a Salesforce CRM Content feature license.
- Customer and Partner Portal users can query this object if they have the “View Content in Portal” permission. A user can query all public libraries where they’re members, regardless of library permissions.
- Automated process users can’t publish documents to libraries (ContentWorkspaces).

## Fields

### DefaultRecordTypeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the default content type for the library. Content types are the containers for custom fields in Salesforce CRM Content.
- **Relationship name:** DefaultRecordType
- **Relationship type:** relationship
- **Refers to:** [RecordType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordtype.html)

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Text description of the content library.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 39.0
- **Description:** The unique name of the library in the API. Allows a link to the library to be packaged when an asset file is added to a package. Although libraries aren’t a packageable entity, references to libraries with a developer name will be included in the package when asset files are packaged. These links can then be restored in the target org.

This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. Label is Unique Name.

### IsInheritContentTypes

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### IsRestrictContentTypes

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Read only. Indicates whether content types have been restricted (`true`) or not (`false`).
- **Default value:** false

### IsRestrictLinkedContentTypes

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Read only. Indicates whether linked content types have been restricted (`true`) or not (`false`).
- **Default value:** false

### LastWorkspaceActivityDate

- **Type:** datetime
- **Properties:** Nillable, Sort
- **Introduced:** API version 36.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the library.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 39.0
- **Description:** The unique name of the library in the API. Allows a link to the library to be packaged when an asset file is added to a package. Limit: 15 characters.

### RootContentFolderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 39.0
- **Description:** ID of root folder of the library.
- **Relationship name:** RootContentFolder
- **Relationship type:** relationship
- **Refers to:** [ContentFolder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentfolder.html)

### ShouldAddCreatorMembership

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Group
- **Introduced:** API version 40.0
- **Description:** Automatically create a library membership for the user creating the library. Note this field isn’t meant for query and always returns false in query.
- **Default value:** false

### TagModel

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of tagging assigned to a library.
- **Possible values:**
  - **U** — U — Unrestricted. No restrictions on tagging. Users can enter any tag when publishing or editing content.
  - **G** — G — Guided. Users can enter any tag when publishing or editing content, but they’re also offered a list of suggested tags.
  - **R** — R — Restricted. Users must choose from a list of suggested tags.

### WorkspaceImageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 43.0
- **Description:** ID of a library image. Image files can be assigned to libraries for branding and easy identification. Library image is visible to all users, even if they are not library members.

This is a relationship field.
- **Relationship name:** WorkspaceImage
- **Relationship type:** relationship
- **Refers to:** [ContentAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentasset.html)

### WorkspaceType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 39.0
- **Description:** Differentiates between different types of libraries.
- **Possible values:**
  - **R** — R — Regular library
  - **B** — B — Org asset library

## Usage

Use this object to query libraries to find out where documents can be published.

If the content type isn’t specified when publishing a new version into a library, it is determined by the `DefaultRecordTypeId` of the primary library.

As of 40.0, you can create, update, or delete a library via the API.

