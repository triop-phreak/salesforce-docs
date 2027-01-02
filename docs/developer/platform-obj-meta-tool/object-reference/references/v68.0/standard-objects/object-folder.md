---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c09f28e97e5efe1eab701fc7e033d5f4f68d1d9383d35396d8f810821bfd62a
title: Folder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-folder.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-folder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20e8164ac6d6532cfed4d723190a3a58e674c439abd4769410071585587c6fd8
products:
  - Salesforce Platform
---
# Folder

Represents a repository for a Dashboard, Document, EmailTemplate, Macro, QuickText, or Report. Only one type of item can be contained in a folder.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- - You must have the “Modify All Data” permission to create, update, or delete document folders and email template folders.
- Guest and Customer Portal users can’t access this object.
- To query this object, no special permissions are needed.
- As of API version 35.0, when a folder is shared with a role, it is only visible to users in that role. Superior roles in the role hierarchy don’t gain visibility.
- If analytics folder sharing is turned on, then users need these permissions to create and manage report folders and dashboard folders:
  - “`Create Dashboard Folders`”
  - “`Create Report Folders`”
- To use folders for macros and quick text, enable folders for these objects in Setup on the Macro Settings and Quick Text Settings pages.

## Fields

### AccessType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Indicates who can access the Folder. Available values include:
- **Possible values:**
  - **Hidden** — Hidden — Folder is hidden from everyone.
  - **Public** — Public — Folder is accessible by all users.
  - **Shared** — Shared — Folder is accessible only by a User in a particular Group or UserRole. The API doesn’t allow you to view, insert, or update which group or Role the Folder is shared with.

  **note:** If analytics folder sharing is turned on for your organization, then this field is present but not used.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Folder Unique Name**.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### IsReadonly

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this Folder is read-only (`true`) or editable (`false`). Label is `Read Only`.
- **Default value:** false

  **note:** If analytics folder sharing is turned on for your organization, then this field is present but not used.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Label of the folder as it appears in the user interface. Label is **Document Folder Label**.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 13.0
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** ID of the parent object, if any.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [Folder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-folder.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Required. Type of objects contained in the Folder. This field can’t be updated. Available values include:
- **Possible values:**
  - **Dashboard** — Dashboard
  - **Document** — Document
  - **Email** — Email
  - **EmailTemplate** — EmailTemplate
  - **Macro** — Macro
  - **QuickText** — QuickText
  - **Report** — Report

## Usage

Only one type of item can be contained in a folder, either Dashboard, Document, EmailTemplate, Macro, QuickText, or Report.

