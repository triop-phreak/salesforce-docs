---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 684511b8271cd5f87d98f98b9b1309823c5d9a20805ba52301cc09c180ac0799
title: TextBar Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ui_contract_groupedlist_textbar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract_groupedlist_textbar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e5487235019f70e0abf1dc35fde0b02510b765dcfcb9c6f75671291dc2cd7f4
description: Use TextBar to define additional information, which acts as an aid for the app user to perform the necessary tasks related to the list. TextBar is rendered at the top of the GroupedList and above the SearchBar.
products:
  - Consumer Goods
release: "264"
---
# TextBar Control

Use TextBar to define additional information, which acts as an aid for the app user to perform the necessary tasks related to the list. TextBar is rendered at the top of the GroupedList and above the SearchBar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Considerations for using TextBar:

- Textbar subnode enables you to add an additional headerline to the `GroupedList` control. The `GroupedList` control supports only one additional headerline.
- TextBar control is supported only within the GroupedList element of the UI contracts.
- You can specify only one TextBar control in a GroupedList element.
- TextBar control grows dynamically to support multiple lines of text. It is a single-line text control with automatic wrapping.
- TextBar control is secured against HTML injection as the text displayed through the text binding is HTML sanitized.

The table describes the only attribute supported by the TextBar control.

   
| Attribute | Description | Values/Pattern | Required |
| --- | --- | --- | --- |
| name | Unique name used to identify the text bar. | String | Yes |

The TextBar element can contain the Bindings subelement. The Bindings subelement consists of the Resource and Binding elements. The table lists the targets supported for the Resource and Binding elements in the TextBar control.

  
| Element | Description | Required |
| --- | --- | --- |
| backgroundColor | Specifies the background color for the text bar. The default background color for the text bar is Textbar\_Background. | No |
| fontColor | Specifies the text font color for the text bar. The default font color for the text bar is Textbar\_Font. | No |
| text | Specifies the text to be displayed in the text bar. The text supports the \[b\]...\[/b\] pattern to print bold text. | Yes |

Sample TextBar definition

```
<GroupedList>
     <TextBar name="TextBar1">
<Bindings>
      <Binding target="backgroundColor" type="Color" binding="ProcessContext::MainBo.TextBarBackgroundColor" bindingMode="ONE_WAY"/>
      <Binding target="fontColor" type="Color"
binding="ProcessContext::MainBo.TextBarFontColor" bindingMode="ONE_WAY"/>
      <Binding target="text" type="Text" binding="ProcessContext::MainBo.TextBarText"
bindingMode="ONE_WAY" />
</Bindings>
     </TextBar>
</GroupedList>
```