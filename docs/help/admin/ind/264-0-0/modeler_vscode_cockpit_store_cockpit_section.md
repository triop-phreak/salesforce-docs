---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 096b83e49137039b68013df33080c32dfff62a3ca028411de7184ee429c5a0e5
title: Store Cockpit Section
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cockpit_store_cockpit_section.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_store_cockpit_section.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dfb4f6b8e5fc05caa5b761a9848382a8cb2f921407c0db45e6d1c6931f9aaed
description: The CockpitSections control in the Consumer Goods Cloud offline mobile app framework defines cards in the cockpit. You can use the control in a CardContainer control or GoogleMapDetails element.
products:
  - Consumer Goods
release: "264"
---
# Store Cockpit Section

The CockpitSections control in the Consumer Goods Cloud offline mobile app framework defines cards in the cockpit. You can use the control in a CardContainer control or GoogleMapDetails element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

A CockpitSections control can have up to five CockpitSection elements. The CockpitSections root contains the required name attribute, which specifies the unique name of the CockpitSections control.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77342e59">Property Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77342e62">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77342e65">Type and Value</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77342e68">Required?</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e59 ">Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e62 ">Unique name of the CockpitSection element.</td>

          <td data-label="Type and Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e65 ">Any string</td>

          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e68 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e59 ">sectionPattern</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e62 ">Defines the layout of CockpitSections.</td>

          <td data-label="Type and Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e65 ">2 columns or 3 columns</td>

          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e68 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e59 ">showSeparator</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e62 ">Defines a line that is used as a separator between two sections. The supported values
            are true and false. The default value is false.</td>

          <td data-label="Type and Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e65 ">Boolean</td>

          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e68 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e59 ">Bindings</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e62 ">
            <p>Defines the container element that contains the resources and the binding data. The
              supported binding targets are:</p>
            <ul>
              <li>col1row1</li>
              <li>col2row1</li>
              <li>col2row2</li>
              <li>col2row3</li>
              <li>col2row4</li>
              <li>col3row4</li>
              <li>Visible</li>
            </ul>
          </td>

          <td data-label="Type and Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e65 ">Supported binding types are listed in the 3-columns table.</td>

          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e68 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e59 ">Events</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e62 ">Defines the container element that contains the name of the event, which is called in
            the process and the framework.</td>

          <td data-label="Type and Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e65 ">–</td>

          <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e68 ">No</td>

        </tr>
      </tbody>
    </table>

## Three-Columns Section Pattern Types

The table lists the binding targets for a three-column layout.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77342e189">Binding Target</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77342e192">Supported Binding Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Binding Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e189 ">col1row1</td>

            <td data-label="Supported Binding Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e192 ">Blob and Image</td>

          </tr>
          <tr class="">
            <td data-label="Binding Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e189 ">col2row1</td>

            <td data-label="Supported Binding Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e192 ">Phone, Email, ItemIdentifier, and ItemSecondary</td>

          </tr>
          <tr class="">
            <td data-label="Binding Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e189 ">col2row2</td>

            <td data-label="Supported Binding Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e192 ">Phone, Email, ItemIdentifier, and ItemSecondary</td>

          </tr>
          <tr class="">
            <td data-label="Binding Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e189 ">col2row3</td>

            <td data-label="Supported Binding Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e192 ">Phone, Email, ItemIdentifier, and ItemSecondary</td>

          </tr>
          <tr class="">
            <td data-label="Binding Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e189 ">col2row4</td>

            <td data-label="Supported Binding Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e192 ">Phone, Email, ItemIdentifier, and ItemSecondary</td>

          </tr>
          <tr class="">
            <td data-label="Binding Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e189 ">col3row4</td>

            <td data-label="Supported Binding Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e192 ">Image</td>

          </tr>
          <tr class="">
            <td data-label="Binding Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e189 ">Visible</td>

            <td data-label="Supported Binding Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77342e192 ">
              <p>Visible</p>
              <p style="margin-bottom:0;">Enables the section to be visible or hidden based. The section is visible if
                the value is true and hidden if the value is false.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Binding Type Properties

The properties of the binding types of section patterns are:

- Phone
- Email
- ItemIdentifier
- ItemSecondary

## Phone

The Phone binding type renders a phone call icon and displays the phone number next to it.

  
| Property Name | Description | Required? |
| --- | --- | --- |
| phoneType | Determines which phone icon is displayed. The supported values are mobile and work. This setting is ignored if the alternateImage property is set. The default value is work. | No |
| alternateImage | Passes an image ID that is displayed as the phone call icon. This property overrides the phoneType setting. | No |
| alternateImageFileType | Specifies the file type of the image defined in the alternateImage property. The default values are .png and .svg. | No |
| target | Defines the binding target that the section pattern supports. | Yes |
| binding | Defines the binding path. | Yes |

## Email

The Email binding type renders an email icon and displays the email address next to it. When you tap the icon, EmailButtonPressedEvent is triggered.

  
| Property Name | Description | Required? |
| --- | --- | --- |
| target | Defines the binding target that the section pattern supports. | Yes |
| binding | Defines the binding path. | Yes |
| alternateImage | Passes an image ID, which is displayed as an email icon. | No |
| alternateImageFileType | Specifies the file type of the image defined in the alternateImage property. The supported file types are .png and .svg. The default value is .png. | No |

## ItemIdentifier

The ItemIdentifier renders text that is bigger than the available space in the column and truncates it with ellipses.

  
| Property Name | Description | Required? |
| --- | --- | --- |
| target | Defines the binding target that the section pattern supports. | Yes |
| binding | Defines the binding path. | Yes |

## ItemSecondary

This binding type renders a smaller black text.

## Blob

The Blob binding type renders an attachment specified in the binding element. An encrypted attachment has a lock icon displayed against it.

  
| Property Name | Description | Required? |
| --- | --- | --- |
| target | Defines the binding target that the section pattern supports. | Yes |
| binding | Defines the binding path. | Yes |
| fileTypeBinding | Specifies the binding path that contains the file type. The supported file types are .jpg and .png. | No |
| defaultImage | Specifies the image ID to display if the binding value is surrounded in quotes or has a null value. | No |
| roundedEdge | Specifies whether the attachment is rendered as is or with rounded edges. The supported values are true and false. The default value is false. | No |
| defaultImageType | Specifies the file type of the default image. | No |
| verticalAlignment | Sets the vertical alignment of the displayed attachment. The supported values are Center, Bottom, and Top. The default is Center. | No |

Image

This binding type renders an image specified by its image ID.

  
| Property Name | Description | Required? |
| --- | --- | --- |
| target | Defines the binding target that the section pattern supports. | Yes |
| binding | Defines the binding path. | Yes |
| imageType | Defines the file type of the image. The supported file types are .png and .svg. | No |
| verticalAlignment | Sets the vertical alignment of the displayed image. The supported values are Center, Bottom, and Top. The default is Center. | No |

## Events

PhoneButtonPressedEvent is triggered when the phone icon is tapped. It has phoneNumber as the parameter with binding value as the value.

EmailButtonPressedEvent: is triggered when the email icon is tapped. It has emailAddress as the parameter with binding value as the value.

Sample code for a cockpit section:

```
<CockpitSections name="ContactStore">
    <CockpitSection name="StoreSection" sectionPattern="3columns" showSeparator="true">
        <Bindings>
            <Binding target="col1row1" type="Blob" binding="ProcessContext::ObjectData.customerProfilePicture" roundedEdge = "true" fileTypeBinding="ProcessContext::ObjectData.profilePictureFileType" defaultImage="StoreCockpit" defaultImageType=".svg"/>
            <Binding target="col2row1" type="ItemIdentifier" binding="ProcessContext::CustomerDetail.name" />
            <Binding target="col2row2" type="ItemSecondary" binding="ProcessContext::CustomerDetail.LoCustomerAddress.MainAddress.street"  />
            <Binding target="col2row3" type="ItemSecondary" binding="ProcessContext::CustomerDetail.LoCustomerAddress.MainAddress.zipCodeAndCity" />
           <Binding target="col3row1" type="Image" imageType=".svg" binding="ProcessContext::CustomerDetail.priorityImage" verticalAlignment = "Bottom" horizontalAlignment = "Left"/>
        </Bindings>
    </CockpitSection>
    <CockpitSection name="ContactSection" sectionPattern="3columns" showSeparator="true">
        <Bindings>
            <Binding target="col1row1" type="Blob" binding="ProcessContext::ObjectData.profilePicture" defaultImage="UserMale" verticalAlignment = "Bottom" horizontalAlignment = "Left"/>
            <Binding target="col2row1" type="ItemIdentifier" binding="ProcessContext::ObjectData.name"  />
            <Binding target="col2row2" type="ItemSecondary" binding="ProcessContext::ObjectData.mainFunction"  />
            <Binding target="col2row3" type="Phone" binding="ProcessContext::ObjectData.phone" phoneType="WORK"  />
            <Binding target="col2row4" type="Phone" binding="ProcessContext::ObjectData.mobile" phoneType="MOBILE" />
            <Binding type="Visible" target="Visible" bindingMode="ONE_WAY" value ="true">
       </Bindings>
        <Events>
            <PhoneButtonPressedEvent event="cardHeader_phonePressed">
            </PhoneButtonPressedEvent>
        </Events>
    </CockpitSection>
</CockpitSections>
```