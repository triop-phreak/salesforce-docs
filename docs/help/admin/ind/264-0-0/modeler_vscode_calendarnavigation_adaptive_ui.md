---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82f7fe9b1c027e54e44cd03254f17aae28f146f0c338c9807c9f9e4802552802
title: CalendarNavigation Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_calendarnavigation_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_calendarnavigation_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fa6cff2dd0a16b6544904f1ec939782aff11f002b9396789e6d100b5f0be8d9
description: The CalendarNavigation control provides week range display, next/previous week toggles, a Today button, and a date-picker popover inside a HeaderLine.
products:
  - Consumer Goods
release: "264"
---
# CalendarNavigation Control

The CalendarNavigation control provides week range display, next/previous week toggles, a Today button, and a date-picker popover inside a HeaderLine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

The table lists the CalendarNavigation attributes.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the control. | string | Yes | Uniqueness within contract. |
| align | Controls alignment within the parent HeaderLine. | left | right | No | Defaults to left. |

## Constraints and Rules

- Supported only as a direct child of HeaderLine.
- Maximum 1 CalendarNavigation per HeaderLine.

## CalendarNavigation Bindings

The Bindings element supports the following targets:

   
| Target | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| CurrentDate | Binds to the calendar's active date in ANSI format (YYYY-MM-DD). | ANSI date string | Yes |
| WeekRange | Binds to the display string representing the current week range. | string | Yes |

Sample XML Code

```
<HeaderLine>
  <CalendarNavigation name="CalendarNav" align="right">
    <Bindings>
      <Binding target="CurrentDate" binding="ProcessContext::CurrentDate" />
      <Binding target="WeekRange" binding="ProcessContext::weeklyHeader" />
    </Bindings>
  </CalendarNavigation>
</HeaderLine>
```