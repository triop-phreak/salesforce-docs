---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b039011c10883e81d96b037caba0d7fa772edda8d5e94c7698ad969bba05ef33
title: UserAppMenuItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-userappmenuitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userappmenuitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02195c47c1dc994a8f7a284d2bfa04ce6865e4a103f7124de05b41a1e7966c31
products:
  - Salesforce Platform
---
# UserAppMenuItem

Represents the organization-wide settings for items in the app menu or App Launcher that the requesting user has access to in Setup.

## Version

Introduced in API version 35.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `search()`

## Fields

### AppMenuItemId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID for the menu item.

### ApplicationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID for the application associated with the menu item.

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A description of this menu item.

### IconUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The icon for the menu item’s application.

### InfoUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URL for more information about the application.

### IsUsingAdminAuthorization

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, the app is pre-authorized for certain users by the administrator.

### IsVisible

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, the app is visible to the user.

### Label

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The app’s name.

### LogoUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The logo for the menu item’s application. The default is the initials of the `Label` value.

### MobileStartUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The location mobile users are directed to after they’ve authenticated. This is only used with connected apps.

### Name

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the item.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The index value that controls where this item appears in the menu. For example, a menu item with a sort order value of 5 will appear between items with sort order values of 3 and 9.

### StartUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The location users are directed to after they’ve authenticated. For a connected app, this is the location specified by the `StartUrl`. Otherwise it’s the application’s default start page.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of application represented by this item. The types are:

- ConnectedApplication
- Network
- ServiceProvider
- TabSet

### UserSortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The index value that represents where the user set this item in the menu (or App Launcher). For example, an item with a sort order value of 5 will appear between items with sort order values of 3 and 9.

This value is separate from SortOrder so you can create logic incorporating both values. For example, if you want the user-sorted items to appear first, followed by the organization order for the rest, use:

```
SELECT ApplicationId,SortOrder,UserSortOrder FROM AppMenuItem order by userSortOrder NULLS LAST, sortOrder NULLS LAST
```

## Usage

See the AppMenuItem object for the organization-wide default settings This object contains the fields the requesting user has permission to see.

