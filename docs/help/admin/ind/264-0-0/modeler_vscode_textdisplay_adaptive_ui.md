---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02d9cff1bbee194bd6883c932e6a751160e0bc251b390717d148a56951957613
title: TextDisplay Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_textdisplay_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_textdisplay_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46f7e0a44bce22a136ee972a2acc6da7ab4629a7fe33ec9a71c29ea9852fc113
description: A TextDisplay is a read-only multiline text component designed to render uneditable text content inside structured containers such as CardContainer or dialog views like SingleSectionDialogPage.
products:
  - Consumer Goods
release: "264"
---
# TextDisplay Control

A TextDisplay is a read-only multiline text component designed to render uneditable text content inside structured containers such as CardContainer or dialog views like SingleSectionDialogPage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

Depending on the container's layout context, TextDisplay either clips overflowing text at the boundary (e.g., inside fixed-height summary cards accompanied by a "View more" action) or scrolls to display full-length content (e.g., inside a detail flyout or dialog page). It supports no user interactions, editing, inline actions, or event listeners.

## TextDisplay Attributes

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the control. | string | Yes | Uniqueness (contract). |

## TextDisplay Bindings

The <Bindings> element must contain a binding defining the text content via the Text target.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10101e141">Target</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10101e144">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10101e147">Value or Pattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10101e150">Required?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10101e153">Validation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d10101e141 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d10101e144 ">The multiline text content to render.</td>

            <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d10101e147 ">String</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d10101e150 ">Yes</td>

            <td data-label="Validation" class="slds-cell-wrap" style="vertical-align:top;" headers="d10101e153 ">
              <p>When using &lt;Binding&gt;, type must be "Text".</p>
              <p style="margin-bottom:0;">When using &lt;Resource&gt;, type must be "Label".</p>
            </td>

          </tr>
        </tbody>
      </table>

## Generator Validations

- TextDisplay must have a valid name attribute.
- <Bindings> is the only permitted child element. Child elements such as <Events>, <Actions>, or other layout elements are disallowed and will fail schema validation.
- A binding with target="Text" is strictly required. If no <Bindings> element is defined, or if <Bindings> lacks a target="Text" entry, a build-time validation error is reported.
- If target="Text" is mapped using <Binding>, the type attribute must strictly be "Text".
- If target="Text" is mapped using <Resource>, the type attribute must strictly be "Label".

Sample XML

```
<!-- Card: Last Visit Summary -->
<CardContainer name="CardLastVisitSummary" height="fixed">
  <Bindings>
    <Binding type="Visible" target="Visible" call="ProcessContext::CardController.isCardVisible">
      <Parameters>
        <Input name="cardName" type="Literal" value="CardLastVisitSummary" />
      </Parameters>
    </Binding>
    <Resource target="Title" type="Label" id="LastVisitSummaryCardTitle" defaultLabel="Last Visit Summary" />
    <Binding target="Information" type="Text" binding="ProcessContext::CardLastVisitSummary_Date" bindingMode="ONE_WAY" />
    <Binding target="IsReadyToLoad" type="Text" binding="ProcessContext::CardLastVisitSummary_DataLoaded" bindingMode="ONE_WAY" />
  </Bindings>
  <VisibilityRoles allRoles="true" />
  <Events>
    <LoadContainerData event="CardLastVisitSummary_loadData" />
  </Events>
  <TextDisplay name="LastVisitSummaryText">
    <Bindings>
      <Binding target="Text" type="Text" binding="ProcessContext::CardLastVisitSummary_SummaryText" bindingMode="ONE_WAY" />
    </Bindings>
  </TextDisplay>
  <LinkBar>
    <ImageButton>
      <Bindings>
        <Resource target="Text" type="Label" id="LastVisitSummaryViewMore" defaultLabel="View more" />
      </Bindings>
      <Events>
        <ButtonPressedEvent event="CardLastVisitSummary_viewMore" />
      </Events>
    </ImageButton>
  </LinkBar>
</CardContainer>
```

Used inside a modal dialog pattern (such as SingleSectionDialogPage) triggered by the View more action to show the complete summary text with scrolling enabled.

```
<UIDescription name="Call::VisitSummaryUI" schemaVersion="2.0">
  <Page pagePattern="SingleSectionDialogPage">
    <PageHeader>
      <Bindings>
        <Resource target="title" type="Label" id="SummaryTextId" defaultLabel="Last Visit Summary" />
        <Resource target="backButtonLabel" type="Label" id="Close" defaultLabel="Close" />
      </Bindings>
    </PageHeader>
    <Section sectionName="masterSection" sectionPattern="SingleAreaSection">
      <Area areaName="mainArea" areaPattern="SingleElementArea">
        <TextDisplay name="LastVisitSummaryText">
          <Bindings>
            <Binding target="Text" type="Text" binding="ProcessContext::SummaryText" bindingMode="ONE_WAY" />
          </Bindings>
        </TextDisplay>
      </Area>
    </Section>
  </Page>
</UIDescription>
```