---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 023513852fd4fc49e5f5306eb41e5d85851b72a7cf74e684149cec1f0ba2c702
title: HeaderLine Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_headerline_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_headerline_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d5b6bf7b508e1aeab27c6d53e7c9a49966e90436c19aa7b6c8bbae5e64f0ad4
description: The HeaderLine component is a unified action bar in Adaptive UI. It hosts multiple types of action controls such as CalendarNavigation, SectionToggleButton, ImageButton, ButtonGroup, Dropdown, and MenuItems.
products:
  - Consumer Goods
release: "264"
---
# HeaderLine Control

The HeaderLine component is a unified action bar in Adaptive UI. It hosts multiple types of action controls such as CalendarNavigation, SectionToggleButton, ImageButton, ButtonGroup, Dropdown, and MenuItems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

## HeaderLine Bindings

The `<Bindings>` element inside HeaderLine supports:

   
| Target | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| Text | Resource binding that displays a bold category/task label on the left side of the header. | Label | No |

Sample XML Code

```
<HeaderLine>
  <Bindings>
    <Resource target="Text" type="Label" id="ActivitiesId" defaultLabel="Activities" />
  </Bindings>
  <ImageButton name="AddQuestion">
    <Bindings>
      <Resource target="Text" type="Label" id="addQuestionId" defaultLabel="Add Question" />
      <Resource target="Image" type="Image" id="PlusBlue" defaultImage="PlusBlue.svg" />
    </Bindings>
    <Events>
      <ButtonPressedEvent event="addQuestion" />
    </Events>
  </ImageButton>
</HeaderLine>
```