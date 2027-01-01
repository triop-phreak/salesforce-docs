---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf51fd8352ad2d60df0531e7accd29c6ad87e2818c02db730a3d07d0350de5af
title: InfoControl
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_infocontrol_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_infocontrol_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcf4c545bab4437d58c09455391115231138b8cd6ed2538cfa014ee0ec7e9625
description: An InfoControl is a container component designed to display one or two information sections side-by-side inside a CardContainer, replacing information previously shown in the Card Header. Each section (InfoItem) can feature an icon, primary text, secondary text, and up to three action buttons.
products:
  - Consumer Goods
release: "264"
---
# InfoControl

An InfoControl is a container component designed to display one or two information sections side-by-side inside a CardContainer, replacing information previously shown in the Card Header. Each section (InfoItem) can feature an icon, primary text, secondary text, and up to three action buttons.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

## InfoControl Attributes

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the control. | string | Yes | Uniqueness (contract). |

## InfoItem Attributes

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the information item. | string | Yes | Uniqueness (contract). |

## InfoItem Bindings

Each InfoItem must define a <Bindings> element containing at least one binding with the target Info1, Info2, or Icon.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68308e203">Target</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68308e206">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68308e209">Value / Supported Types</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68308e212">Required?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68308e215">Additional Attributes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e203 ">Icon</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e206 ">Displays an image/icon (4040px). Fails over to Icon_BrokenImageV2.svg.</td>

            <td data-label="Value / Supported Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e209 ">type="Blob"</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e212 ">Optional*</td>

            <td data-label="Additional Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e215 ">
              <p>defaultImage (string)</p>
              <p>defaultImageType (string, default: ".png")</p>
              <p>roundedEdge (boolean)</p>
              <p style="margin-bottom:0;">fileTypeBinding (string, default: "png")</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e203 ">Info1</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e206 ">Primary text line.</td>

            <td data-label="Value / Supported Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e209 ">
              <p>type="itemSemiBold16Action"</p>
              <p>type="itemRegular14Weak"</p>
              <p style="margin-bottom:0;">type="itemBold14Default"</p>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e212 ">Optional*</td>

            <td data-label="Additional Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e215 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e203 ">Info2</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e206 ">Secondary text line.</td>

            <td data-label="Value / Supported Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e209 ">
              <p>type="itemSemiBold16Action"</p>
              <p>type="itemRegular14Weak"</p>
              <p style="margin-bottom:0;">type="itemBold14Default"</p>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e212 ">Optional*</td>

            <td data-label="Additional Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e215 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e203 ">Visible</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e206 ">Controls visibility of the InfoItem. Default is true.</td>

            <td data-label="Value / Supported Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e209 ">Boolean</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e212 ">No</td>

            <td data-label="Additional Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d68308e215 ">—</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note At least one of Icon, Info1, or Info2 is required per InfoItem.

## Supported Typography Types for Info1 and Info2

- itemSemiBold16Action: Semibold (600 weight), 16px font size, blue action color.
- itemRegular14Weak: Regular (400 weight), 14px font size, neutral weak color.
- itemBold14Default: Bold (700 weight), 14px font size, dark default color.

## Events

The <Events> element inside an InfoItem is optional and handles tap/click interactions over the content area (icon and text region, excluding action buttons).

  
| Event | Description | Required? |
| --- | --- | --- |
| PressedEvent | Raised when the user taps on the icon or text area of the InfoItem. | No |

## Actions

The optional <Actions> element contains between 1 and 3 <ImageButton> elements for contextual quick actions.

  
| Element | Occurrence | Description |
| --- | --- | --- |
| ImageButton | 1 to 3 | Renders an icon-based action button. Supports internal <Bindings> with <Resource ... target="Image"/> and <Events> with <ButtonPressedEvent .../>. |

## Validations

- InfoControl must contain at least 1 and at most 2 InfoItem child elements.
- Each InfoItem's <Bindings> must contain at least one binding with target Info1, Info2, or Icon.
- Icon bindings must strictly use type="Blob".
- If specified, Info1 and Info2 type attributes must be one of: itemSemiBold16Action, itemRegular14Weak, or itemBold14Default.
- When the <Actions> container is present, it must contain at least 1 and at most 3 ImageButton elements.

Sample XML Code

```
<CardContainer name="CardStoreInfo" showCardContainerHeader="false" colSpan="3" height="dynamic">
  <Bindings>
    <Binding type="Visible" target="Visible" call="ProcessContext::CardController.isCardVisible">
      <Parameters>
        <Input name="cardName" type="Literal" value="CardStoreInfo" />
      </Parameters>
    </Binding>
    <Binding target="IsReadyToLoad" type="Text" binding="ProcessContext::CardStoreInfo_DataLoaded" bindingMode="ONE_WAY" />
  </Bindings>
  <VisibilityRoles allRoles="true" />
  <Events>
    <LoadContainerData event="CardStoreInfo_loadData" />
  </Events>

  <InfoControl name="InfoControl">
    <!-- Section 1: Store Information -->
    <InfoItem name="InfoItemStore">
      <Bindings>
        <Binding target="Icon" type="Blob" binding="ProcessContext::CustomerContactInfo.customerProfilePicture" roundedEdge="true" fileTypeBinding="ProcessContext::CustomerContactInfo.customerPictureFileType" defaultImage="StoreCockpit" defaultImageType=".svg" />
        <Binding target="Info1" type="itemSemiBold16Action" binding="ProcessContext::CustomerDetail.name" />
        <Binding target="Info2" type="itemRegular14Weak" binding="ProcessContext::CustomerDetail.LoCustomerAddress.MainAddress.street" />
      </Bindings>
      <Events>
        <PressedEvent event="InfoItemStore_Pressed" />
      </Events>
    </InfoItem>

    <!-- Section 2: Contact Information with Quick Actions -->
    <InfoItem name="InfoItemContact">
      <Bindings>
        <Binding target="Icon" type="Blob" binding="ProcessContext::CustomerContactInfo.contactProfilePicture" roundedEdge="true" fileTypeBinding="ProcessContext::CustomerContactInfo.contactPictureFileType" defaultImage="UserMale" />
        <Binding target="Info1" type="itemBold14Default" binding="ProcessContext::CustomerContactInfo.name" />
        <Binding target="Info2" type="itemRegular14Weak" binding="ProcessContext::CustomerContactInfo.mainFunction" />
      </Bindings>
      <Actions>
        <ImageButton name="CallButton" variant="secondary">
          <Bindings>
            <Resource target="Image" type="FWImage" id="phone.svg" />
          </Bindings>
          <Events>
            <ButtonPressedEvent event="PhoneClicked" />
          </Events>
        </ImageButton>
        <ImageButton name="EmailButton" variant="secondary">
          <Bindings>
            <Resource target="Image" type="FWImage" id="email.svg" />
          </Bindings>
          <Events>
            <ButtonPressedEvent event="EmailClicked" />
          </Events>
        </ImageButton>
        <ImageButton name="AddVisitButton" variant="secondary">
          <Bindings>
            <Resource target="Image" type="FWImage" id="add.svg" />
          </Bindings>
          <Events>
            <ButtonPressedEvent event="CardVisits_addNewVisitPressed" />
          </Events>
        </ImageButton>
      </Actions>
    </InfoItem>
  </InfoControl>
</CardContainer>
```