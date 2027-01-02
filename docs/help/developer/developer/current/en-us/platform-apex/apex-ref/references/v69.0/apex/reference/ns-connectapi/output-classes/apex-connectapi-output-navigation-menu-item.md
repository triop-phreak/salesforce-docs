---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d768259e3c59aa74983b3a5382e06df33099d442f32472c4bdacb1db07c7128e
title: ConnectApi.NavigationMenuItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-navigation-menu-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-navigation-menu-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82748f8f07c1689f5643e8de0c8a3dd0be60fbb18d76c8d7c3d1e5ae3f1609ef
products:
  - Salesforce Platform
---

# ConnectApi.NavigationMenuItem

Navigation menu item.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`actionType`|[`ConnectApi.​NavigationMenuItem​ActionType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapinavigationmenuitemactiontype)|Event, URL type, or modal navigation menu item. Values are:<ul><li>`Event`—Event-based navigation.<br/>Note: `Event` is internal only and can’t be used in custom components.</li><li>`ExternalLink`—URL outside of your Experience Cloud site.</li><li>`InternalLink`—Relative URL inside your Experience Cloud site.</li><li>`Modal`—Modal, such as Account Switcher.</li></ul>|52.0|
|`actionValue`|String|For `Event` action type, the event fully qualified name for the navigation menu item. For `ExternalLink` and `InternalLink` action types, the route URL for the navigation menu item. For `Modal` action type, the component fully qualified name for the navigation menu item.|52.0|
|`imageUrl`|String|URL to the image of the navigation menu item.|52.0|
|`label`|String|Label for the navigation menu item.|52.0|
|`pageReference`|[`ConnectApi.​NavigationMenuPage​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-navigation-menu-page-reference.md)|Page reference for the navigation menu item. Page reference is returned only for the Storefront Categories data source.|59.0|
|`subMenu`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​NavigationMenuItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-navigation-menu-item.md)>|Submenu for the navigation menu item.|52.0|
|`target`|[`ConnectApi.​NavigationMenuItem​OpenTarget`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapinavigationmenuitemopentarget)|Target for the navigation menu item. Values are:<ul><li>`CurrentWindow`—Navigation menu item opens in the current window.</li><li>`NewWindow`—Navigation menu item opens in a new window.</li></ul>|52.0|

**See Also**  


-   [ConnectApi.NavigationMenuItemCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-navigation-menu-item-collection.md)

