---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 115a440b75cb0caad98217caa6e433ed07f0aeb626a5841b0f6a5e432719d4c3
title: InputArea Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_inputarea_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_inputarea_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 595ef4a2d0e69bcc897fba0d3540a90f8bce96a35248facaae26fc64ee9eed5e
description: An InputArea element defines a single line text field that can accept user input. Text areas also have a label that is displayed to the user. The InputArea control can render only one line of text. For multiline text use InputAreaMultiLine UI control instead.
products:
  - Consumer Goods
release: "264"
---
# InputArea Control

An InputArea element defines a single line text field that can accept user input. Text areas also have a label that is displayed to the user. The InputArea control can render only one line of text. For multiline text use InputAreaMultiLine UI control instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the InputArea element attributes.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| name | Identifier of the InputArea element | string | yes |
| disabled | Specifies if the InputArea element is enabled or disabled. | boolean | no |
| editable | Specifies if the InputArea element is editable. | boolean | no |

## InputArea Bindings

The Bindings element consists of the Resource and Binding elements. The table lists the targets that are supported for the Resource and Binding elements in the InputArea element.

    
| Attribute | Description | Type | Binding Source | Required |
| --- | --- | --- | --- | --- |
| Label | The text to display in the text fields label. | Label | Any label resource available in the project or an arbitrary string. | no, defaults to no label displayed |
| Value | The data bound to the text field | Data | Any label resource available in the project or an arbitrary string. | no, defaults to no text initially visible in the field. |

The InputArea Resource node consists of resource elements that can be used in the InputArea control element. The table list the attributes of the InputArea Items node

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Defines the path of the InputArea control. | string \[Label; Value\] |
| type | Defines how the resource is shown. | string \[Label; Text\] |
| binding | Source of the binding. | string |
| bindingMode | Binding mode is used to control the updating process. | string \[ONE\_WAY/TWO\_WAY/ONE\_TIME\] |
| toggleId | Refers to the identifier of a domain. | string (domain) |
| defaultLabel | One default value can be set, depending on the type, that is, defaultText, defaultLabel, and defaultImage. | string |
| labelId | The ID that is used for mapping the localized resource and the actual element in the UI. | string |

Sample XML Code

```
<InputArea name="InputArea" disabled="false" editable="true">
            <Bindings>
              <Resource target="Label" type="Label" defaultLabel="defaultLabel" id="labelId" />
              <Binding target="Value" type="TEXT" format="valueFormat" binding="valueBinding" bindingMode="ONE_WAY" />
            </Bindings>
</InputArea>
```