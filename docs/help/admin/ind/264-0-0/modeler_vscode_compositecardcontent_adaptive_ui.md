---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cb9ac3e7023f385264c763940e441f093ef9f33e7fa578b5660fe9be70156d3
title: CompositeCardContent Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_compositecardcontent_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_compositecardcontent_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b71aa00f46ea7cf2d49234f3a7eea2ac870054cab1f23d86ed917d2ea38e660f
description: The CompositeCardContent in the adaptive UI is a container control that stacks one or more titled ContentSection blocks inside a single CardContainer. Each ContentSection hosts exactly one content control (CockpitList or NoDataMessage), allowing a single card to present multiple lists or display an empty-state message alongside active content.
products:
  - Consumer Goods
release: "264"
---
# CompositeCardContent Control

The CompositeCardContent in the adaptive UI is a container control that stacks one or more titled ContentSection blocks inside a single CardContainer. Each ContentSection hosts exactly one content control (CockpitList or NoDataMessage), allowing a single card to present multiple lists or display an empty-state message alongside active content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

The table lists the CompositeCardContent attributes.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the composite card container. | string | Yes | Uniqueness within contract. |

## ContentSection Attributes

The table lists the attributes supported by <ContentSection> child elements.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the content section. | string | Yes | Uniqueness within contract. |
| showDivider | Controls whether a dividing line renders after the visible section (fallback divider behavior). | true | false | 1 | 0 | No | Evaluated only when no explicit separator is specified. |
| separator | Explicitly positions or suppresses a dividing line relative to adjacent sections. | none | before | after | No | Takes precedence over showDivider. none explicitly suppresses dividers. |

## ContentSection Bindings

The <Bindings> element inside a <ContentSection> supports:

    
| Target | Description | Value or Pattern | Required? | Additional Attributes |
| --- | --- | --- | --- | --- |
| Title | Renders a styled section label above the contained content. Omitting or passing empty hides the header. | Label or fixed string | No | Standard Binding/Resource attributes |
| Visible | Controls section visibility. When resolved to false, the section and its associated divider are completely removed. | Boolean (expression / path) | No | Standard Binding attributes |

## Child Elements

A <CompositeCardContent> element can contain one or more <ContentSection> elements. Each <ContentSection> must contain exactly one of the following content controls:

- <CockpitList>
- <NoDataMessage>

Sample XML Code

```
<CardContainer name="VisitNotesCard">
  <CompositeCardContent name="VisitNotes">
    <ContentSection name="CurrentNote" showDivider="true">
      <Bindings>
        <Binding target="Title" binding="[title binding path]" bindingMode="ONE_TIME" />
      </Bindings>
      <CockpitList> ... </CockpitList>
    </ContentSection>
    <ContentSection name="NoNote" separator="before">
      <NoDataMessage> ... </NoDataMessage>
    </ContentSection>
  </CompositeCardContent>
</CardContainer>
```