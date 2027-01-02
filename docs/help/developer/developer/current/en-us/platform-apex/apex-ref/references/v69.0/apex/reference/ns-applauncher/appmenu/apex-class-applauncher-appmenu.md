---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59d274fadb5e215deb0647cae9b474677a001480212786ca65a89335e41bf571
title: AppMenu Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-applauncher/appmenu/apex-class-applauncher-appmenu.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-applauncher-appmenu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92bcfdb4d8022f996ef58092cc27df4aca9cecfeeab95d1510bbbc533e4cdea0
products:
  - Salesforce Platform
---

# AppMenu Class

Contains methods to set the appearance of apps in the App Launcher.

## Namespace

[AppLauncher](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-applauncher.md)

-   **[AppMenu Methods](#appmenu-methods)**  


## AppMenu Methods

The following are methods for `AppMenu`.

-   **[setAppVisibility(appMenuItemId, isVisible)](#setappvisibilityappmenuitemid-isvisible)**  


    Shows or hides specific apps in the App Launcher.

-   **[setOrgSortOrder(appIds)](#setorgsortorderappids)**  


    Sets the organization-wide default sort order for the App Launcher based on a List of app menu item IDs in the desired order.

-   **[setUserSortOrder(appIds)](#setusersortorderappids)**  


    Sets an individual user’s default sort order for the App Launcher based on a List of app menu item IDs in the desired order.


### setAppVisibility(appMenuItemId, isVisible)

Shows or hides specific apps in the App Launcher.

#### Signature

`public static void setAppVisibility(Id appMenuItemId, Boolean isVisible)`



#### Parameters

-   **_appMenuItemId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The 15-character application ID value for an app. For more information, see the `ApplicationId` field for [AppMenuItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_appmenuitem.htm) or the `AppMenuItemId` field for [UserAppMenuItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userappmenuitem.htm) in the *Salesforce Object Reference*

-   **_isVisible_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    If `true`, the app is visible.


#### Return Value

Type: void

### setOrgSortOrder(appIds)

Sets the organization-wide default sort order for the App Launcher based on a List of app menu item IDs in the desired order.

#### Signature

`public static void setOrgSortOrder(List<Id> appIds)`



#### Parameters

-   **_appIds_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)\>

    A list of application ID values. For more information, see the `ApplicationId` field for [AppMenuItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_appmenuitem.htm) in the *Salesforce Object Reference*.


#### Return Value

Type: void

### setUserSortOrder(appIds)

Sets an individual user’s default sort order for the App Launcher based on a List of app menu item IDs in the desired order.

#### Signature

`public static void setUserSortOrder(List<Id> appIds)`



#### Parameters

-   **_appIds_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)\>

    A list of application ID values. For more information, see the `AppMenuItemId` field for [UserAppMenuItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userappmenuitem.htm) in the *Salesforce Object Reference*.


#### Return Value

Type: void

