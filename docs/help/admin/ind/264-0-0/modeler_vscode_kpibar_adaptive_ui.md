---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d10d2fbe09ea81fb0d6835c201c7d454086b85216b1ef7ee3b0b49b32568b8c8
title: KPIBar Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_kpibar_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_kpibar_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe2b83308f0faf05b688905c9dafb369f27a30d248abf2fdc04d87b3cad29aee
description: KPIBar is a standalone Adaptive UI strip displaying up to four key metrics. Positioned at the page level between the page header and the first content section, it highlights critical figures without requiring a welcome card container.
products:
  - Consumer Goods
release: "264"
---
# KPIBar Control

KPIBar is a standalone Adaptive UI strip displaying up to four key metrics. Positioned at the page level between the page header and the first content section, it highlights critical figures without requiring a welcome card container.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

## KPIBar Attributes

The table lists the KPIBar attributes.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the KPI bar container. | string | Yes | Uniqueness within contract. |

## KPI Attributes

The table lists the attributes supported by <KPI> elements inside <KPIs>.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the individual KPI item. Serves as fallback text if no Label binding is provided. | string | No | Optional identifier. |

## KPI Bindings

The <Bindings> element inside a <KPI> supports:

    
| Target | Description | Value or Pattern | Required? | Additional Attributes |
| --- | --- | --- | --- | --- |
| Label | Display label for the metric. Falls back to the name attribute if empty or omitted. | Label or fixed string | No | Standard Binding/Resource attributes |
| Value | Dynamic numerical or text value of the metric. Renders empty if resolved to null. | string or number | No | Standard Binding attributes |

## Child Elements

A <KPIBar> element must contain exactly one <KPIs> child container:

- <KPIs>: Container holding between 1 and 4 <KPI> child elements.

## Validations and Constraints

- The <KPIBar> must be a direct child of <Page>, positioned between <PageHeader> and the first <Section>. Nesting inside <CardContainer> triggers validation error 3113077.
- Requires schemaVersion="2.0" or higher (3113070). Renders nothing when Adaptive UI mode is inactive (isLumina = false).
- The <KPIBar> must contain a <KPIs> element with at least one <KPI> (3113071), and allows a maximum of 4 <KPI> items.
- Static read-only display in this release; does not support click actions, trend indicators, or inline sparklines.

Sample XML Code

```
<Page pagePattern="SingleSectionPage">
  <PageHeader> … </PageHeader>
  <KPIBar name="OrderKPIs">
    <KPIs>
      <KPI name="Open">
        <Bindings>
          <Binding target="Label" type="Text" binding="ProcessContext::OrderKPIs.openLabel" bindingMode="ONE_TIME" />
          <Binding target="Value" type="Text" binding="ProcessContext::OrderKPIs.openCount" bindingMode="ONE_WAY" />
        </Bindings>
      </KPI>
    </KPIs>
  </KPIBar>
  <Section sectionName="Body" sectionPattern="SingleAreaSection"> … </Section>
</Page>
```