---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d178b18a0962f9dd0407ce82187b938a8dc132bd49d231e27dd5def4095283e8
title: PageFooter Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_pagefooter_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pagefooter_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13bf758a500e6df3797b791bdf5d4061f4629e67f2f7799066bf25d13c27146c
description: The PageFooter is an action and progress footer control designed for workflows requiring persistent actions and step indicators after the page body (for example, checkout flows, wizards, order confirmation).
products:
  - Consumer Goods
release: "264"
---
# PageFooter Control

The PageFooter is an action and progress footer control designed for workflows requiring persistent actions and step indicators after the page body (for example, checkout flows, wizards, order confirmation).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

It renders directly after the page body wrapper in normal document flow (not fixed or absolute) and exposes an accessible contentinfo landmark. On tablet and desktop, it organizes actions into a 3-column layout; on phones, it automatically reflows into a 2-row layout with the progress indicator on top.

## PageFooter Attributes

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the footer control used in generated descriptors and automation. | string | No | Optional identifier. |

## Structure and Named Slots

A <Page> can declare at most one <PageFooter> element as a direct child. <PageFooter> defines three named layout slots:

   
| Slot | Purpose | Typical Contents | Max Children |
| --- | --- | --- | --- |
| <Start> | Leading action slot (left-aligned). | Previous, Cancel, Back | 2 |
| <Center> | Centered status/progress slot. | StepIndicator | 2 |
| <End> | Trailing action slot (right-aligned). | Next, Confirm, Save, Submit | 2 |

## Supported Bindings

    
| Target | Description | Element Type | Data Type | Required? |
| --- | --- | --- | --- | --- |
| Visible | Dynamically controls footer visibility. A false value suppresses the entire footer markup. | <Binding> | Boolean | No |

## Responsive and Runtime Behavior

- Normal Document Flow: Renders as a sibling after PageBodyWrapper. It is neither fixed to the viewport nor nested inside the scrolling body container, allowing it to function inside flyouts.
- Keypad Suppression: The footer automatically hides when the onscreen numeric keypad is open.
- Empty State: If Visible resolves to false or all three slots contain no content, no DOM elements are rendered.
- Tablet / Desktop Layout (3 Columns): Slots render in 3 equal-width columns (Start left, Center middle, End right). Empty slots preserve their layout footprint so Center content remains horizontally centered.
- Phone Layout (2 Rows):
- Row 1: <Center> slot occupies the full width above the buttons.
- Row 2: <Start> and <End> share the action row.
- Action buttons maintain a 40 px target height (40 × 40 px for icon-only buttons).
- Accessibility: Emits <footer class="PageFooter PageFooter--lumina" role="contentinfo">. StepIndicator inside <Center> provides its own progressbar role and accessibility values while hiding decorative icons.

Sample XML Code

Order Confirmation Footer with StepIndicator and Action Buttons

```
<UIDescription name="Order::Order_HeaderTabUI" schemaVersion="2.0">
  <Page pagePattern="SingleSectionDialogPage">
    <PageHeader>
      <Bindings>
        <Resource target="title" type="Label" id="OrderConfirmTitle" defaultLabel="Review Order" />
      </Bindings>
    </PageHeader>

    <Section sectionName="mainSection" sectionPattern="SingleAreaSection">
      <Area areaName="mainArea" areaPattern="SingleElementArea">
        <!-- Main body content omitted -->
      </Area>
    </Section>

    <!-- Page-Level Action & Progress Footer -->
    <PageFooter name="OrderConfirmationFooter">
      <Bindings>
        <Binding target="Visible" type="Boolean" binding="ProcessContext::IsFooterVisible" bindingMode="ONE_WAY" />
      </Bindings>

      <!-- Leading Slot: Navigation/Cancel -->
      <Start>
        <ImageButton name="PreviousButton" variant="secondary" iconPosition="left">
          <Bindings>
            <Resource target="Text" type="Label" id="PreviousId" defaultLabel="Previous" />
            <Resource target="Image" type="Image" id="ChevronLeftDarkGrey24" />
          </Bindings>
          <Events>
            <ButtonPressedEvent event="previousPage" />
          </Events>
        </ImageButton>
      </Start>

      <!-- Center Slot: Progress Tracking -->
      <Center>
        <StepIndicator count="2">
          <Bindings>
            <Binding target="CurrentStep"
                     binding="ProcessContext::CurrentStep"
                     bindingMode="ONE_WAY" />
          </Bindings>
        </StepIndicator>
      </Center>

      <!-- Trailing Slot: Primary Commit Action -->
      <End>
        <ImageButton name="ConfirmOrderButton" variant="primary" iconPosition="left">
          <Bindings>
            <Resource target="Text" type="Label" id="ConfirmOrderId" defaultLabel="Confirm Order" />
            <Resource target="Image" type="Image" id="CheckmarkLumina" />
            <Binding type="Editable"
                     target="Editable"
                     call="ProcessContext::MainBO.releaseButtonActive" />
          </Bindings>
          <Events>
            <ButtonPressedEvent event="releaseOrder" />
          </Events>
        </ImageButton>
      </End>
    </PageFooter>

  </Page>
</UIDescription>
```