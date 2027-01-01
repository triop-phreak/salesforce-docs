---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2530a8fcf2a4c2369e7403b9e80c7a59d03a77e3b5b7de592c0c4ad19e91131
title: CockpitMap Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cockpit_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3d087bbd04079e963f6bff94c1e591d817f6736ebacc7cb11c9536684220511
description: Define a CockpitMap in the UI contract to display maps in a card container.
products:
  - Consumer Goods
release: "264"
---
# CockpitMap Control

Define a CockpitMap in the UI contract to display maps in a card container.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

  
| Attribute | Description | Value |
| --- | --- | --- |
| Datasource | Data shown in the map. | ApplicationContext or ProcessContext |
| idField | Name of the attribute in the data source record that stores the marker ID for this record. Labels markers on the map. | String |
| latitudeField | Name of the attribute holding the latitude value. | String |
| longitudeField | Name of the attribute holding the longitude value. | String |
| name | Identification of the map. | String |
| pKeyField | Name of the attribute holding the pKey value. | String |
| toolTipField | Name of the attribute in the data source record that stores the tooltip for markers on the map. | String |
| width | Width of the card. | For example 4 cm, 8 cm, 3 cm |

These attributes are hyperlink enabled:

- Data source
- binding
- id

The child nodes for CockpitMap control has these child nodes:

- Bindings (can have up to three child nodes—Binding or Resource or both)
- Binding
- Resource
- Events
- MarkerInfoClickedEvent
- HideSection
- SelectArea
- ShowSection
- ValidateAndSelectArea
- Params
- Param

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note Up to three child nodes (Binding or Resource or both) are allowed in Bindings.

  
| Binding Attributes | Description | Value |
| --- | --- | --- |
| target | The UI element. | MarkerImage, CurrentPositionImage, or DisplayTraffic |
| binding | The source of the binding. | ApplicationContext or ProcessContext |
| bindingMode | The binding mode that controls the updating process. | ONE\_WAY |

  
| Resource Attributes | Description | Value |
| --- | --- | --- |
| target | The UI element. | MarkerImage, CurrentPositionImage, or DisplayTraffic |
| type | Defines how the resource is shown. | Image |
| id | Shows the ID that is used for mapping the localized resource and the UI element. | An Image contract |
| defaultImage | Shows the image that is set as default. | String |

  
| MarkerInfoClickedEvent Attributes | Description | Value |
| --- | --- | --- |
| event | The name of the event that is called in the process. | A case-sensitive event name that matches an event name in the related Process contract. |
| name | The name of the parameter. | String |
| value | The value of the parameter. | String |