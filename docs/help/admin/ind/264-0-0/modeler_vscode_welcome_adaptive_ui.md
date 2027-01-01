---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46effd21137c47e874bfd95d5069986c0798cdb8cff262384ce00ee57342b462
title: Welcome Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_welcome_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_welcome_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dae5ef3e6ef502f4679db782fd5475498d1babaa52019a276a8fd8044d2de05d
description: The welcome control is a header component designed for the Adaptive UI pages. It brings user identity, date navigation, and KPI metrics together into a single, responsive layout. This control replaces older header designs to create a unified experience.
products:
  - Consumer Goods
release: "264"
---
# Welcome Control

The welcome control is a header component designed for the Adaptive UI pages. It brings user identity, date navigation, and KPI metrics together into a single, responsive layout. This control replaces older header designs to create a unified experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

The UserWelcomeV2 is the main element on a page or area in the UIDescription contract. It’s optimized for landscape and portrait tablet orientations so that users can quickly access and view their data.

The table lists the UserWelcomeV2 element attributes.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| name | Identification of this user welcome control. | Any string | yes |

## UserWelcomeV2 Bindings

The Bindings element consists of the Resource and Binding elements inside the subcomponents (WelcomeMessage, DateSelector, Actions, KPIs). The table lists the targets that are supported for the Resource and Binding elements in the UserWelcomeV2 control. At least one subcomponent (WelcomeMessage, DateSelector, Actions, or KPIs) is required.

    
| Attribute | Description | Type | Binding Source | Required? |
| --- | --- | --- | --- | --- |
| userName | User message binding used to map the user's name for macro substitution (#userName#). | Text | Any string. | yes (if WelcomeMessage is used) |
| userMessage | The welcome message label or text to display. | Label | Any label resource available in the project or an arbitrary string. | yes (if WelcomeMessage is used) |
| selectedDate | Selected date binding for schedule management. | Text / Date | Any string or date context. | yes (if DateSelector is used) |

The UserWelcomeV2 Resource node consists of resource elements that can be used in the UserWelcomeV2 control subcomponents. The table lists the attributes of the UserWelcomeV2 Items node.

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Defines the path of the UserWelcomeV2 control target. | string \[userName; userMessage; selectedDate\] |
| type | Defines how the resource is shown. | string \[Label; Text\] |
| binding | Source of the binding. | string |
| bindingMode | Binding mode is used to control the updating process. | string \[ONE\_WAY\] |
| toggleId | Refers to the identifier of a domain. | string |
| defaultLabel | Default Welcome value can be set, depending on the type, that is, defaultText, defaultLabel, and defaultImage. | string |
| labelId | The Welcome ID that is used for mapping the localized resource and the actual element in the UI. | string |

Sample XML Code

```
<UserWelcomeV2 name="UserWelcomeV2">
  <WelcomeMessage>
    <Bindings>
      <Binding target="userName" type="Text" binding="ApplicationContext::User.name" bindingMode="ONE_WAY" />
      <Resource target="userMessage" type="Label" id="CardUserWelcome_MessageText" defaultLabel="Have a great day." />
    </Bindings>
  </WelcomeMessage>
</UserWelcomeV2>
```