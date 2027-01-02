---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fc1d4540014289bd1e6643439dabe6cb58101b4a7acde11bb9a990c35b72389
title: NavigationMenuItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-navigationmenuitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-navigationmenuitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0afe4388f8fc89c8455fca6f54d7464e7d9d0e6720790f362f718d2756a2a8e7
products:
  - Salesforce Platform
---
# NavigationMenuItem

Represents a single menu item in a NavigationLinkSet. Use this object to create, delete, or update menu items in your Experience Cloud site’s navigation menu.

## Version

Introduced in API version 35.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Navigation menus are available only in Experience Cloud sites created using Experience Builder templates. To use navigation menus in LWR templates, you must build a custom navigation menu component.

## Fields

### AccessRestriction

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Determines if the menu item is available to guest users who aren’t required to log in to the Experience Cloud site.

### DefaultListViewId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** If the value of the `Type` field is SalesforceObject, the value is the ID of the default list view for the object.
- **Relationship name:** DefaultListView
- **Relationship type:** relationship
- **Refers to:** [ListView](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listview.html)

### DraftRowId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** The ID of the draft navigation menu item. The ID is unique within your organization.
- **Relationship name:** DraftRow
- **Relationship type:** relationship
- **Refers to:** [NavigationMenuItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-navigationmenuitem.html)

### Label

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The text that appears in the navigation menu for this item.

### NavigationLinkSetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The navigation menu that this item is included in.
- **Relationship name:** NavigationLinkSet
- **Relationship type:** relationship
- **Refers to:** [NavigationLinkSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-navigationlinkset.html)

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 39.0
- **Description:** The parent navigation menu.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [NavigationMenuItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-navigationmenuitem.html)

### Position

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The location of the menu item in the navigation menu.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 43.0
- **Description:** Represents if the navigation menu item is published or not. The values can only be DRAFT, LIVE, or null. In API versions 42 and earlier, if the Status field is not set, the field defaults to LIVE. When queried and Status is not part of the query filter, only the NavigationMenuItem objects with a status of LIVE return. In API versions 43 and later, if the Status field is not set, the field defaults to DRAFT. When queried and Status is not part of the query filter, all NavigationMenuItem objects return regardless of status.

### Target

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** If `Type` is ExternalLink or InternalLink, the target is the URL that the link points to. For ExternalLink, your entry looks like this: `https://salesforce.com`. For InternalLink, use a relative URL, such as `/contactsupport`.

### TargetPrefs

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 37.0
- **Description:** If `Type` is ExternalLink, determines whether a navigation menu item opens in the same tab.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of navigation menu item. The available values are:

- SalesforceObject—Available objects include accounts, cases, contacts, and custom objects.
- ExternalLink—Links to a URL outside of your Experience Cloud site. For example, `https://salesforce.com`.
- Event—An event, such as logging in, logging out, or switching accounts. Event is internal only and can’t be used in custom components.
- GlobalAction—Enables users to create object records, but the new record has no relationship with other records.
- InternalLink—Links to a relative URL inside your Experience Cloud site. For example, `/contactsupport`.
- NavigationalTopic—A dropdown list with links to the navigational topics in your Experience Cloud site.
- SystemLink—A system link, such as a link to Experience Builder, Workspaces, or Salesforce setup.

## Usage

You can add up to 20 navigation menu items. You can translate navigation menu items using the Translation Workbench.

