---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc84066945c1a729013ff5ec3b38cde8fec2d9e5951f73734ea1e37ca041fa47
title: MediaList Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_medialist_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_medialist_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9436c97764a7f45653061e8f8e94f45a425fe78580dd00330e6260f83722f24b
description: The MediaListControl UI element defines a media control for including attachments in the application. You can include attachments such as video, images, or documents in the offline mobile app so that end users can review them. This UI element scales images or thumbnails and videos automatically to fit on the page, even if the orientation changes.
products:
  - Consumer Goods
release: "264"
---
# MediaList Control

The MediaListControl UI element defines a media control for including attachments in the application. You can include attachments such as video, images, or documents in the offline mobile app so that end users can review them. This UI element scales images or thumbnails and videos automatically to fit on the page, even if the orientation changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note

To experience the adaptive version of this feature, see [MediaListControl](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_medialistcontrol_adaptive_ui.htm&release=264.0.0&type=5 "The MediaListControl displays categorized galleries for images, videos, and documents bound to a media collection. It automatically groups media into collapsible sections with item counts and thumbnail grids.").

The table lists the MediaListControl attributes.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of control | string | yes |  uniqueness (contract) |
| disabled | Specifies if the MediaControl UI element is enabled or disabled. | boolean | no |   |

The CalendarControl element can contain these child nodes

- Bindings
- Items
- Events

## MediaListControl Bindings

The Bindings element consists of the Resource and Binding elements. The table lists the targets that are supported for the Resource and Binding elements in the MediaListControl element.

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Defines the path of the Media list control. | string |
| type | Defines how the resource is shown. | string |
| binding | Source of the binding. | string |
| bindingMode | Binding mode is used to control the updating process. | string \[One Way\] |

## MediaListControl Items

The MediaListControl Items contain a context menu child node. The context menu child node provides contextual actions to the user. The type and number of actions depend on the data context, the application state, and the control the menu is attached to. The data and resource bindings are available for context menus.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| ItemValue | The value attribute of the data and value is passed to the selection event | Data | Yes |
| ItemText | The text attribute of the data. that appears in the UI. | Data | Yes |

## MediaListControl Events

The MediaListControl Events consist of event elements that can be used in the Calendar control element.

  
| Event Name | Fired when | Required? |
| --- | --- | --- |
| ContextOpeningEvent | An application user opens a context menu. | No |
| ContextSelectedEvent | An application user selects a context menu option. | No |

Sample XML code

```
<MediaListControl name="MediaListCtrl" disabled="false" dataSource="dataSource">
             <Bindings>
               <Binding target="MediaPath" type="Text" binding="mediaPathBinding" bindingMode="ONE_WAY" />
               <Binding target="Description" type="Text" binding="descriptionBinding" bindingMode="ONE_WAY" />
               <Binding target="Type" type="Text" binding="typeBinding" bindingMode="ONE_WAY" />
             </Bindings>
</MediaListControl>
```