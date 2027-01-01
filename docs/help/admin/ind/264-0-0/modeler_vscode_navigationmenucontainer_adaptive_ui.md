---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06e2ea9be7b272b56bf274e38e58a200e804e8307352a3d27111110afe36e952
title: NavigationMenuContainer and NavigationMenuItem Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_navigationmenucontainer_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_navigationmenucontainer_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c68aa11371d963883aa1c5fe2c87a6681a06e964770c341492cf4ad45d93e3dc
description: The NavigationMenuContainer defines the slide-out navigation sidebar, supporting primary module links, collapsible external link sections, and docked footer utilities.
products:
  - Consumer Goods
release: "264"
---
# NavigationMenuContainer and NavigationMenuItem Control

The NavigationMenuContainer defines the slide-out navigation sidebar, supporting primary module links, collapsible external link sections, and docked footer utilities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

![Visit map with filters and store locations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/4_NavMenu_2.png)

## NavigationMenuItem Attributes

The table lists the NavigationMenuItem attributes.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the menu item. | string | Yes | Uniqueness within contract. |
| position | Placement zone within the sidebar panel. | standard | footer | No | Defaults to standard. footer docks item to bottom. |
| variant | Visual semantic state. | standard | destructive | No | Defaults to standard. destructive renders warning red text/icon. |

## Constraints

- Maximum 1 NavigationMenuContainer per UI contract file.
- Requires schemaVersion="2.0".

Sample XML Code

```
<NavigationMenuContainer name="CockpitMenu">
  <NavigationMenuItem name="HomeMenuItem" position="standard">
    <Bindings>
      <Resource target="Title" type="Label" id="HomeLabel" defaultLabel="Home" />
    </Bindings>
  </NavigationMenuItem>

  <NavigationMenuItem name="LogoutMenuItem" position="footer" variant="destructive">
    <Bindings>
      <Resource target="Image" type="Image" id="Logout" />
      <Resource target="Title" type="Label" id="LogoutLabelId" defaultLabel="Logout" />
    </Bindings>
    <Events>
      <ButtonPressedEvent event="User_Logout" />
    </Events>
  </NavigationMenuItem>
</NavigationMenuContainer>
```