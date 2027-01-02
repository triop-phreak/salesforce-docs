---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 064d7bdd348a72fa89dd4b836db321791c68ede75ed4f06bcb846f44a2ec4536
title: AppMenuItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-appmenuitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-appmenuitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcb90728bb1a1381e174b0caf7a63d1f806d5f0453c5e3157df1f7bebfef28a8
products:
  - Salesforce Platform
---

# AppMenuItem

Represents the organization’s default settings for items in the app menu or App Launcher.

## Version

Introduced in API version 28.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Fields

### ApplicationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 32.0
- **Description:** The 15-character ID for the menu item.

### CanvasAccessMethod

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 30.0
- **Description:** The access method for the canvas app. Values can be:
- **Possible values:**
  - **Get** — Get — OAuth Webflow
  - **Post** — Post — Signed Request

### CanvasEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 30.0
- **Description:** Indicates if the app menu item is a canvas app (`true`) or not (`false`). The default setting is `false`.

### CanvasOptions

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 30.0
- **Description:** Represents the options enabled for a canvas connected app. The options are:

- `PersonalEnabled`—The app is enabled as a canvas personal app.
- `HideHeader`—The publisher header, which contains the “What are you working on?” text, is hidden.
- `HideShare`—The publisher **Share** button is hidden.

### CanvasReferenceId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 30.0
- **Description:** The canvas app unique identifier.

### CanvasSelectedLocations

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 30.0
- **Description:** The selected locations for the canvas app which define where the canvas app can appear in the user interface. For example:

```
Chatter,ChatterFeed,Publisher,ServiceDesk
```

### CanvasUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 30.0
- **Description:** The URL of the canvas app.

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

### IsAccessible

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 35.0
- **Description:** If `true`, the current user is authorized to use the app. The default setting is `false`.

### IsRegisteredDeviceOnly

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 49.0
- **Description:** If `true`, indicates that the app is available to registered devices only. The default setting is `false`.

### IsUsingAdminAuthorization

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, the app is pre-authorized for certain users by the administrator. The default setting is `false`.

### IsVisible

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 35.0
- **Description:** If `true`, the app is visible to users of the organization. The default setting is `false`.

### Label

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The app’s name.

### LogoUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The logo for the menu item’s application. The default is the initials of the `Label` value.

### MobileAppBinaryId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URL for the Mobile App Binary file.

### MobileAppInstallUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The location mobile users are directed to install the app.

### MobileAppInstalledDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The date and time that a user installed a mobile app.

### MobileAppInstalledVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The version of the user’s installed mobile app.

### MobileAppVer

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The version number of the mobile app.

### MobileDeviceType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The supported device form factors for the mobile app.

### MobileMinOsVer

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The minimum version required for the app.

### MobilePlatform

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The mobile platform for the app. Possible values include: Available in API version 49.0 and later.
- **Possible values:**
  - **android – Android** — android – Android — Android`
  - **ios – iOS** — ios – iOS — iOS`

### MobileStartUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The location mobile users are directed to after they’ve authenticated. This field is used with connected apps and Experience Builder sites. For sites only, this location is a fully qualified domain name. For other apps, it’s a relative URL.

### Name

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the item.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values:

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The index value that controls where this item appears in the menu. For example, a menu item with a sort order of 5 appears between items with sort order values of 3 and 9.

### StartUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** For a connected app, the location users are directed to after they’ve authenticated. Otherwise, the application’s default start page.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of application represented by this item. The types are:
- **Possible values:**
  - **ConnectedApplication** — ConnectedApplication
  - **Network** — Network
  - **ServiceProvider** — ServiceProvider
  - **TabSet** — TabSet

### UserSortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 35.0
- **Description:** The index value that represents where the user set this item in the menu (or App Launcher). For example, an item with a sort order value of 5 appears between items with sort order values of 3 and 9.

This value is separate from SortOrder so you can create logic incorporating both values. For example, if you want the user-sorted items to appear first, followed by the organization order for the rest, use:

```
SELECT ApplicationId,SortOrder,UserSortOrder FROM AppMenuItem order by userSortOrder NULLS LAST, sortOrder NULLS LAST
```

## Usage

Use this read-only object to view an entry in the Lightning Platform app menu or the App Launcher. You can create a SOQL query to retrieve all items, even items the user does not see from the user interface.

There are many ways you can use AppMenuItem. Here are some examples:

- Build your own App Launcher or app menu in Salesforce. Create a custom page showing all the apps you have access to and that lets you run them using single sign-on.
- Build your own App Launcher or app menu on a tablet or mobile app. You can have your own app for launching applications on various mobile devices.
- Build an app launcher into your company’s intranet. There’s no need to have it run on Salesforce because Salesforce APIs let you integrate with Salesforce programmatically and build an app launcher.

**tip:** To get metadata information about apps and their tabs, use the Apex `Schema.describeTabs()` method, REST API `/vXX.X/tabs/` resource, or SOAP API `describeTabs()` call.

