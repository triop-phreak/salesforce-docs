---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a45e072d45261d045278eac5b89683e69990103adc3c08923289021b03a0b7d2
title: NavigationMenu Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-navigationmenu-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-navigationmenu-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b360910865cebd7b0a614aac76f62884a5193585ca919d2781469c049832769
products:
  - Salesforce Platform
---

# NavigationMenu Class

Get navigation menu items for an Experience Cloud site.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## NavigationMenu Methods

These methods are for `NavigationMenu`. All methods are static.

-   **[getCommunityNavigationMenu(communityId, navigationLinkSetId, navigationLinkSetDeveloperName, publishStatus, includeImageUrl, addHomeMenuItem, menuItemTypesToSkip)](#getcommunitynavigationmenucommunityid-navigationlinksetid-navigationlinksetdevelopername-publishstatus-includeimageurl-addhomemenuitem-menuitemtypestoskip)**  


    Get navigation menu items for an Experience Cloud site.

-   **[getCommunityNavigationMenu(communityId, navigationLinkSetId, navigationLinkSetDeveloperName, publishStatus, includeImageUrl, addHomeMenuItem, menuItemTypesToSkip, effectiveAccountId)](#getcommunitynavigationmenucommunityid-navigationlinksetid-navigationlinksetdevelopername-publishstatus-includeimageurl-addhomemenuitem-menuitemtypestoskip-effectiveaccountid)**  


    Get navigation menu items for an Experience Cloud based on an effective account.


### `getCommunityNavigationMenu(communityId, navigationLinkSetId, navigationLinkSetDeveloperName, publishStatus, includeImageUrl, addHomeMenuItem, menuItemTypesToSkip)`

Get navigation menu items for an Experience Cloud site.

#### API Version

52.0

#### Available to Guest Users

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.NavigationMenuItemCollection getCommunityNavigationMenu(String communityId, String navigationLinkSetId, String navigationLinkSetDeveloperName, ConnectApi.PublishStatus publishStatus, Boolean includeImageUrl, Boolean addHomeMenuItem, List<ConnectApi.NavigationMenuItemType> menuItemTypesToSkip)`



#### Parameters

**_communityId_**

Type: String

ID of an Experience Cloud site.

**_navigationLinkSetId_**

Type: String

ID of the navigation link set.

**_navigationLinkSetDeveloperName_**

Type: String

Developer name of the navigation link set.

**_publishStatus_**

Type: [`ConnectApi.PublishStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapipublishstatus)

Publish status of the navigation menu item. Values are:

-   `Draft`
-   `Live`

**_includeImageUrl_**

Type: Boolean

Specifies whether to include the image URL with the menu item (`true`) or not (`false`).

**_addHomeMenuItem_**

Type: Boolean

Specifies whether to add the Home menu item (`true`) or not (`false`).

**_menuItemTypesToSkip_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.NavigationMenuItemType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapinavigationmenuitemtype)>

List of menu item types to filter out of the results. Values are:

-   `DataSourceDriven`—Menu items dynamically added from a data source.
-   `Event`—Event, such as logging in, logging out, or switching accounts.
-   `ExternalLink`—URL outside of your site.
-   `GlobalAction`—Lets users create records that aren’t related to other records.
-   `InternalLink`—Relative URL inside your site.
-   `MenuLabel`—Menu label.
-   `Modal`—Modal, such as Account Switcher.
-   `NavigationalTopic`—Dropdown list with links to the navigational topics in your site.
-   `SalesforceObject`—Objects such as accounts, cases, contacts, and custom objects.
-   `SystemLink`—System link, such as a link to Builder, Workspaces, or Setup.

#### Return Value

Type: [`ConnectApi.NavigationMenuItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-navigation-menu-item-collection.md)

#### Usage

Supported navigation menu item types are:

-   `DataSourceDriven`—Menu items dynamically added from a data source.
-   `Event`—Event, such as logging in, logging out, or switching accounts.
-   `ExternalLink`—URL outside of your site.
-   `GlobalAction`—Lets users create records that aren’t related to other records.
-   `InternalLink`—Relative URL inside your site.
-   `MenuLabel`—Menu label.
-   `Modal`—Modal, such as Account Switcher.
-   `NavigationalTopic`—Dropdown list with links to the navigational topics in your site.
-   `SalesforceObject`—Objects such as accounts, cases, contacts, and custom objects.
-   `SystemLink`—System link, such as a link to Builder, Workspaces, or Setup.

### `getCommunityNavigationMenu(communityId, navigationLinkSetId, navigationLinkSetDeveloperName, publishStatus, includeImageUrl, addHomeMenuItem, menuItemTypesToSkip, effectiveAccountId)`

Get navigation menu items for an Experience Cloud based on an effective account.

#### API Version

54.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.NavigationMenuItemCollection getCommunityNavigationMenu(String communityId, String navigationLinkSetId, String navigationLinkSetDeveloperName, ConnectApi.PublishStatus publishStatus, Boolean includeImageUrl, Boolean addHomeMenuItem, List<ConnectApi.NavigationMenuItemType> menuItemTypesToSkip, String effectiveAccountId)`



#### Parameters

**_communityId_**

Type: String

ID of an Experience Cloud site.

**_navigationLinkSetId_**

Type: String

ID of the navigation link set.

**_navigationLinkSetDeveloperName_**

Type: String

Developer name of the navigation link set.

**_publishStatus_**

Type: [`ConnectApi.PublishStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapipublishstatus)

Publish status of the navigation menu item. Values are:

-   `Draft`
-   `Live`

**_includeImageUrl_**

Type: Boolean

Specifies whether to include the image URL with the menu item (`true`) or not (`false`).

**_addHomeMenuItem_**

Type: Boolean

Specifies whether to add the Home menu item (`true`) or not (`false`).

**_menuItemTypesToSkip_**

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.NavigationMenuItemType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapinavigationmenuitemtype)>

List of menu item types to filter out of the results. Values are:

-   `DataSourceDriven`—Menu items dynamically added from a data source.
-   `Event`—Event, such as logging in, logging out, or switching accounts.
-   `ExternalLink`—URL outside of your site.
-   `GlobalAction`—Lets users create records that aren’t related to other records.
-   `InternalLink`—Relative URL inside your site.
-   `MenuLabel`—Menu label.
-   `Modal`—Modal, such as Account Switcher.
-   `NavigationalTopic`—Dropdown list with links to the navigational topics in your site.
-   `SalesforceObject`—Objects such as accounts, cases, contacts, and custom objects.
-   `SystemLink`—System link, such as a link to Builder, Workspaces, or Setup.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made. If unspecified, defaults to the account ID for the context user.

#### Return Value

Type: [`ConnectApi.NavigationMenuItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-navigation-menu-item-collection.md)

#### Usage

Supported navigation menu item types are:

-   `DataSourceDriven`—Menu items dynamically added from a data source.
-   `Event`—Event, such as logging in, logging out, or switching accounts.
-   `ExternalLink`—URL outside of your site.
-   `GlobalAction`—Lets users create records that aren’t related to other records.
-   `InternalLink`—Relative URL inside your site.
-   `MenuLabel`—Menu label.
-   `Modal`—Modal, such as Account Switcher.
-   `NavigationalTopic`—Dropdown list with links to the navigational topics in your site.
-   `SalesforceObject`—Objects such as accounts, cases, contacts, and custom objects.
-   `SystemLink`—System link, such as a link to Builder, Workspaces, or Setup.

