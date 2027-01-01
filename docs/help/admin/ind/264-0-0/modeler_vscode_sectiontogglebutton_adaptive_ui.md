---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11cb96981b31be8c44b0bb43dd367f43fc3c88236c290bf286258384e5882c51
title: SectionToggleButton Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_sectiontogglebutton_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_sectiontogglebutton_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ac6e4ff2fe0a284159c43bf4df337a66d34e0f09797dcbf1e04366de98892fd
description: The SectionToggleButton is an icon-only button placed inside a HeaderLine to expand or collapse a collapsible planning section or side panel on the page.
products:
  - Consumer Goods
release: "264"
---
# SectionToggleButton Control

The SectionToggleButton is an icon-only button placed inside a HeaderLine to expand or collapse a collapsible planning section or side panel on the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

The table lists the SectionToggleButton attributes.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the control. | string | Yes | Uniqueness within contract. |
| align | Alignment inside the parent HeaderLine. | left | right | No | Defaults to left. |

## Constraints

- Supported only inside HeaderLine.
- Maximum 1 SectionToggleButton per HeaderLine.
- Requires a matching <Section collapsible="true"> on the page. A page can have at most one section with collapsible="true".

Sample XML Code

```
<HeaderLine>
  <SectionToggleButton name="PanelToggle" align="left" />
</HeaderLine>
```