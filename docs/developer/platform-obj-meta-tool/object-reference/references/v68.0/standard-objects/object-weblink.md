---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2eeab10d5b804ff887dc9c4ad9cb93114dde82a70689876321c714aec689b97
title: WebLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-weblink.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-weblink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d4b718dab39f0a05a46bdd59165f797ea0e9b27eea96e5e6c8f18d828980d60
products:
  - Salesforce Platform
---
# WebLink

Represents a custom link to a URL or Scontrol.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- - To create a custom link, the client application must be logged in with the “Customize Application” permission.
- Customer Portal users can’t access this object.

## Fields

### Availability

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 8.0
- **Description:** Description of the custom link. Limit is 1,000 characters.

### DisplayType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 8.0
- **Description:** Type of display: button, link, or mass-action button.

### EncodingKey

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Encoding of parameters on the URL link.

### HasMenubar

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the popup window shows a menu bar (`true`) or not (`false`).
- **Default value:** false

### HasScrollbars

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the popup window shows scroll bars (`true`) or not (`false`).
- **Default value:** false

### HasToolbar

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the popup window shows browser toolbars (`true`) or not (`false`). Toolbars normally contain navigation buttons like Back, Forward, and Print.
- **Default value:** false

### Height

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Height of the popup in pixels.

### IsProtected

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 14.0
- **Description:** Indicates whether the object is protected (`true`) or not (`false`). Protected components that have been installed in other organizations can’t be linked to or referenced by components created in the subscriber organization. A developer can easily delete a protected component contained in a managed package in a future release of the package without worrying about failing installations. However, once a component is marked as unprotected and is released globally, the developer can’t delete it.
- **Default value:** false

### IsResizable

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether users are allowed to resize the popup window (`true`) or not (`false`).
- **Default value:** false

### LinkType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Type of link (S-control or URL).

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 8.0
- **Description:** Master label for the link. Limit is 240 characters. This display value is the internal label that is not translated.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Name to display on page.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 8.0
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

This field can’t be accessed unless the logged-in user has the Customize Application permission.

### OpenType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. How the custom link opens when clicked in a browser—NewWindow, Sidebar, or NoSidebar.

### PageOrSobjectType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Required. For standard objects, the name of the page on which to display the custom link. For custom objects, the name of the object.

### Position

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Location on the screen where the popup should open—TopLeft, FullScreen, or None.

### RequireRowSelection

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 8.0
- **Description:** Indicates whether the custom link requires a row selection (`true`) or not (`false`).
- **Default value:** false

### ScontrolId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the custom s-control object (Scontrol) to link to. Can include fields as tokens within the custom s-control object. Label is **Custom S-Control ID**.
- **Relationship name:** Scontrol
- **Relationship type:** polymorphic
- **Refers to:** [ApexPage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexpage.html), FlowDefinition, [Scontrol](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-scontrol.html)

### ShowsLocation

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the popup window shows the browser’s address bar containing the URL (`true`) or not (`false`).
- **Default value:** false

### ShowsStatus

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Show the status bar at the bottom of the browser.
- **Default value:** false

### Url

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Required. URL of the page to link to. Can include fields as tokens within the URL. Limit: 1,024 KB.

### Width

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Width of the popup in pixels.

## Usage

Use this object to programmatically manage custom links, which allow client applications to integrate data with external URLs, an organization’s intranet, or other back-end office systems. A custom link can point to:

- An external URL, such as `www.google.com` or your company's intranet.
- A custom s-control, such as a Java applet or Active-X control.

Custom links can include fields as tokens within the URL or custom s-control.

