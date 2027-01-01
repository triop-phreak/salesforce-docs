---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0883b80d2ffb97a3ddeb9c8c1252bb5bc98df0b05e3abad32d58a43bcabf739a
title: ImageSelector Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_imageselector_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_imageselector_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cda1cf0aee32bbb01b7ab13676a7ed30e108c9433459b8743382438b57ea7ce1
description: The ImageSelector element defines a list-type UI control that displays images with labels and a user can select an image.
products:
  - Consumer Goods
release: "264"
---
# ImageSelector Control

The ImageSelector element defines a list-type UI control that displays images with labels and a user can select an image.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the ImageSelector attributes.

   
| Attribute | Description | Data Type | Required |
| --- | --- | --- | --- |
| name | Identification of this image selector. | String | yes |
| type | The type of the image selector. | string \[FilterElement\]  | yes |
| dataSource | The data is linked to the image selector. | Any list data where the list elements contain a reference to an image. | yes |
| filter | Defies the ImageSelector as Master Control in a MasterDetailSectionPage. | boolean | no, defaults to false |

The ImageSelector element contains these sub-elements.

- Bindings
- Resource
- Events

## Bindings

The Bindings node consists of Binding elements that can be used in the ImageSelector Control element. 

    
| Attribute | Description | Type | Binding Source |   |
| --- | --- | --- | --- | --- |
| Image | The attribute in the list entries that points to the image resource. | Image | Any image resources available in the project | yes |
| Text | The attribute in the list entries that points to a text resource. displays as a label for the images | Text | Any label resource available in the project or an arbitrary string. | no, defaults to no text displayed |
| Info | The attribute in the list entries that points to an additional information resource. displays as floating text over the image. | Text | Any label resource available in the project or an arbitrary string. | no, defaults to no info displayed |

## Resource

The ImageSelector Resource node consists of resource elements that can be used in the ImageSelector control element. The table list the attributes of the ImageSelector Items node

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Describes the actual UI element. | string \[RootLabel\] |
| type | Defines how the resource is shown. | string \[Label\] |
| Id | The ID is used to map the localized resource and the actual element in the UI. | string |
| defaultLabel | One default value can be set, depending on the type, that is, defaultText, defaultLabel, and defaultImage. | string |
| bindingMode | Only applies if type = Label. Determines whether a long line of text is wrapped (true) or trimmed (false). | string \[One Way\] |

## Events

The ImageSelector Events node consists of the event elements that can be used in the ImageSelector control element. ItemSeletedEvent is triggered when an offline mobile app user tap on an image.

Sample XML Code.

```
<ImageSelector name="ImageSelectorCtrl" type="FilterElement" dataSource="dataSource" filter="true">
             <Items>
               <Bindings>
                 <Binding target="Image" type="Image" binding="imageBinding" bindingMode="ONE_WAY" />
                 <Binding target="Text" type="Text" binding="textBinding" bindingMode="ONE_WAY" />
                 <Binding target="Info" type="Text" binding="infoBinding" bindingMode="ONE_WAY" />
               </Bindings>
             </Items>
             <Events>
               <ItemSelectedEvent event="filterSelected">
                 <Params>
                   <Param name="filterCode" value="value" />
                 </Params>
               </ItemSelectedEvent>
             </Events>
</ImageSelector>
```