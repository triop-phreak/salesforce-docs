---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d73ebabfa4a2e6fc35307611db547e96395edf06b5b4b1ca446709b902d25083
title: CommunityWorkspacesNode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-communityworkspacesnode.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-communityworkspacesnode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00f286b65237a1cd887f4a879600daa9e5ac266ce9f6adafc1c1f3d3ab88ac4f
products:
  - Salesforce Platform
---
# CommunityWorkspacesNode

Represents a node used in Experience Workspaces.

## Version

Introduced in API version 39.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`

## Supported REST API Methods

`Query`

## Fields

### Description

- **Type:** string
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** A description of the field.

### DevName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** API name of the chart. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

### ExternalId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A unique system-generated numerical identifier for the user.

### HelpLocator

- **Type:** string
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** The URL for the help page.

### Label

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The display label of the Workspaces component.

### Locator

- **Type:** string
- **Required:** No
- **Properties:** Filter, Nillable, Sort
- **Description:** The aura component list (aura page) or page URL (aloha page).

### NetworkId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### PageType

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Type of page accessed within Experience Workspaces.

### Parent

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The devName of the parent node.

### Workspace

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The devName of the workspace the node belongs to.

