---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ec1f198ce99f4a6ab0420aaaa6905a01d9d7e613c3c695bcfce5ae20490012b
title: GoogleMap Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/googlemap_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.googlemap_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3207d9a5a6bdcb6eb4784e5c14b4a2d49060b6507a16e80ab1c61b24b079c74f
description: The GoogleMap element defines a map UI control to show waypoints and routes on a map.
products:
  - Consumer Goods
release: "264"
---
# GoogleMap Control

The GoogleMap element defines a map UI control to show waypoints and routes on a map.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the GoogleMap attributes.

   
| Attribute | Description | Data Type | Required |
| --- | --- | --- | --- |
| name | Identification of this map. | String | yes |
| displayRoute | Draw Route for the Waypoints | Boolean | no |
| latitudeField | Name of the field holding the latitude value. | String | no |
| longitudeField | Name of the field holding the longitude value. | String | no |
| initialZoomLevel | to modify the width of an image button | int | no |
| dataSource | Refers to the data displayed in the Map. It defines the latitudeField, longitudeField, visibilityField, idField, toolTipField attributes. | string |   |
| idField | Defines the data linked to the list. | string |   |
| toolTipField | Refers to the name of the Any string Noattribute in the dataSourcetool record that stores the tooltip for this record. This is used to provide tooltip for planned waypoint marker on the map. | string |   |
| visibilityField | Refers to the name of the attribute in the dataSource record holding the visibility flag value forthis record. This visibility flag determines whether the planned waypoint. | string |   |

The GoogleMap element contains these sub-elements

- Bindings
- GoogleMapDetails
- Events

## Bindings

The Bindings element consists of the Resource and Binding elements.

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Describes the actual UI element. | string \[DataSource|DisplayRoute|DisplayTraffic|Position|DisplayAdditionalDatasource\] |
| binding | Source of the Binding | string |
| bindingMode | Binding mode is used to control the updating process. | string \[One Way\] |

## Items

For GoogleMap element , the Items element defines the itemPattern used for the items of a list and which data is displayed using this pattern.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| target | The target describes what the actual UIelement is. | string \[AdditionalDatasource\] |   |
| dataSource | Refers to the data displayed in the Map. It defines the latitudeField, longitudeField, visibilityField, idField, toolTipField attributes. | string |   |

## List Binding node

For GoogleMap element , the Items element defines the List Binding attributes used for the items of a list and which data is displayed using this pattern.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| target | The target describes what the actual UIelement is. | string \[LatitudeField|LongitudeField|MapPinField|ToolTipField|visibilityField\] |   |
| binding | Source of the Binding | string |   |
| Type | The type defines how the resource is shown | string \[DomDecimal|DomText|DomBool\] |   |