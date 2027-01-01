---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a5e6ddba837c2635faecbef42918fd3bdac585f632945f364026a06f6b4af80
title: Welcome Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/welcome_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.welcome_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ef6bbbeaf3f5274719f635b321c943757096950dab29adaf7817b3dd7f74cdf
description: The Welcome element defines special welcome message UI control that consists of a welcome message, user name and image.
products:
  - Consumer Goods
release: "264"
---
# Welcome Control

The Welcome element defines special welcome message UI control that consists of a welcome message, user name and image.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note

To experience the adaptive version of this feature, see [Welcome Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_welcome_adaptive_ui.htm&release=264.0.0&type=5 "The welcome control is a header component designed for the Adaptive UI pages. It brings user identity, date navigation, and KPI metrics together into a single, responsive layout. This control replaces older header designs to create a unified experience.").

The table lists the Welcome element attributes.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| name | Identification of this welcome message. | Any string | yes |

## Welcome Bindings

The Bindings element consists of the Resource and Binding elements. The table lists the targets that are supported for the Resource and Binding elements in the Welcome element.

    
| Attribute | Description | Type | Binding Source | Required |
| --- | --- | --- | --- | --- |
| Welcome | The welcome message to display | Label | Any label resource available in the project or an arbitrary string. | yes |
| User | The name to display. | Text | Any string. | yes |
| ImagePath | path definition to related image | Text | Any string  | no |

The Welcome Resource node consists of resource elements that can be used in the Welcome control element. The table list the attributes of the Welcome Items node

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Defines the path of the Welcome control. | string \[Welcome; User\] |
| type | Defines how the resource is shown. | string \[Label; Text\] |
| binding | Source of the binding. | string |
| bindingMode | Binding mode is used to control the updating process. | string \[ONE\_WAY\] |
| toggleId | Refers to the identifier of a domain. | string |
| defaultLabel | Default Welcome value can be set, depending on the type, that is, defaultText, defaultLabel, and defaultImage. | string |
| labelId | The Welcome ID that is used for mapping the localized resource and the actual element in the UI. | string |

Sample XML Code

```
<Welcome name="WelcomeCtrl">
             <Bindings>
               <Resource target="Welcome" type="Label" id="welcomeLableId" defaultLabel="welcomeDefaultLabel" />
               <Binding target="User" type="Text" binding="userBinding" bindingMode="ONE_WAY" />
           <Binding target="ImagePath" type="Text" binding="ApplicationContext::User.ImagePath" bindingMode="ONE_WAY" />
             </Bindings>
</Welcome>
```