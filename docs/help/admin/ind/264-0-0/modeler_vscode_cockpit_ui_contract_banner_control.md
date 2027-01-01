---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d224ec29a31a3d8489b874cb82fec39f34b8b204f4e77fc5b4f9599e9f4f2ae
title: Banner and BannerFilter Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cockpit_ui_contract_banner_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_ui_contract_banner_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebd31c84bff5290f9fa9d24c30789c378ce0a8b5a1d1dc1918f2b36ac65264d4
description: Use the Banner control to create a banner and banner filter for the pages of the Consumer Goods Cloud offline mobile app. You can use the BannerFilter control to filter the banners based on the defined search criteria. The Banner control is available in the UI contracts as a subnode following the Page node.
products:
  - Consumer Goods
release: "264"
---
# Banner and BannerFilter Controls

Use the Banner control to create a banner and banner filter for the pages of the Consumer Goods Cloud offline mobile app. You can use the BannerFilter control to filter the banners based on the defined search criteria. The Banner control is available in the UI contracts as a subnode following the Page node.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Banner Control

The Banner control is available in all the pages on the UI contract, except SingleSectionDialogPage. You can have only one Banner control under a Page node. The Banner control supports only an ItemSelectedEvent. On a mobile device, only the banner filter is visible. Edit rights and Role-based Edit and Access rights aren’t supported.

Banner control supports these bindings:

- MediaPath
- Type
- Visible

## Banner Filter

To use the BannerFilter control, place filters on the LO objects after the user makes a selection. If the user doesn’t make a selection, the first element in the list is selected and an itemSelectedEvent is triggered.

The BannerFilter element supports an optional Resource binding with target=ClearStateText. When this binding is set, the text entered in the defaultLabel is displayed after you clear the banner filter. You can specify the Default Label and LabelId values for the Resource binding.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22229e93"> Property Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22229e96">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22229e99">Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e93 ">Bindings</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e96 ">Defines the container element that contains the resources and the binding data.
              This property contains the filter options.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e99 ">
              <ul>
                <li>MediaPath—Used for the mediaPath element.</li>

                <li>Type—Used for file type attachment.</li>

                <li>Visible—Used for hiding the banner and all child elements.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e93 ">BannerFilter</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e96 ">Defines the container element that contains the resources and the binding data.
              This property contains the list of banners.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e99 ">Not applicable.</td>

          </tr>
        </tbody>
      </table>

## BannerFilter Control

You can place filters on the list objects after the user makes a selection. If the user doesn’t make a selection, the first element in the list is selected and an itemSelectedEvent is triggered.

The BannerFilter control has these attributes.

  
| Attribute Name | Description | Type |
| --- | --- | --- |
| textLines | Controls the length of the text in the expanded banner filter, and truncates text by using ellipses. The supported values are 1 and 2. The default is 1. | Integer |
| Datasource | Refers to the data source that contains the list of filter options. | Integer |

## BannerFilter Control Properties

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22229e235">Property Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22229e238">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22229e241">Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e235 ">Bindings</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e238 ">
              <p>Defines the container element that contains the resources and the binding data.
                The BannerFilter control supports an optional binding, ClearStateText.
                ClearStateText displays the text in the Filter area when the Clear option is
                selected. The property has these attributes:</p>
              <ul>
                <li>target</li>
                <li>type</li>
                <li>id</li>
                <li>default label</li>
                <li>bindingMode</li>
              </ul>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e241 ">ClearStateText</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e235 ">Events</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e238 ">Specifies the container element that contains the name of the event, which is
              called in the process or framework.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e241 ">ItemSelectedEvent</td>

          </tr>
          <tr class="">
            <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e235 ">Items</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e238 ">Specifies the filter items list.</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22229e241 ">name</td>

          </tr>
        </tbody>
      </table>

## Binding Types of the Items Property

  
| Binding Type | Description | Required |
| --- | --- | --- |
| MediaPath | Used to set or configure the mediaPath element. MediaPath allows an additional attribute, roundedEdge, which specifies whether to render the attachment as is or to round the edges. The supported values are true and false. The default value is false. | No |
| Type | Used to set or configure the attachment file type. | No |
| Text | Used when text has to be displayed. | No |
| SpecialOption | Used to display the clear selection. To display the Clear option in the BannerFilter control,add an LI with the property SpecialOption=Clear to the afterLoadAsync action. | No |

## Sample Code for Banner Control

```
<UIDescription name="Order::ItemListTab" schemaVersion="0.0.0.5">
  <Page pagePattern="MasterDetailSectionPage" masterSectionFlex="60" detailSectionFlex="40" cachable="false">
    <PageHeader>
    </PageHeader>
    <Banner>
        <Bindings>
            <Binding bindingMode="ONE_WAY" binding="ProcessContext::SomeBo.bannerMediaPath" type="Text" target="MediaPath" />
            <Binding bindingMode="ONE_WAY" binding="ProcessContext::SomeBo.bannerFileType" type="Text" target="Type" />
        </Bindings> 
        <BannerFilter textLines="2" dataSource="ProcessContext::SomeOtherBo.filterList.Items[]">
          <Bindings>
                <Resource target="ClearStateText" type="Label" id="ClearStateTextId" defaultLabel="..." bindingMode="ONE_TIME" />
            </Bindings>
            <Items name="FilterItems">
                <Bindings>
                    <Binding bindingMode="ONE_WAY" binding=".mediaPath" type="Text" target="MediaPath" roundedEdge="true"/>
                    <Binding bindingMode="ONE_WAY" binding=".type" type="Text" target="Type" />
                    <Binding bindingMode="ONE_WAY" binding=".specialOption" type="Text" target="SpecialOption" />
                    <Binding target="Text" type="Label" binding=".actionId" />
                </Bindings>
            </Items>
             <Events>
                 <ItemSelectedEvent event="filterSelected">
                     <Params>
                         <Param name="pKey" value=".pKey" />
                     </Params>
                 </ItemSelectedEvent>
            </Events>
        </BannerFilter>
    </Banner>
   </Page>
</UIDescription>
```