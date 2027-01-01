---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 425b0d1d5b4414411c6a00c0ed76934b942fd8c53058c3d895d12e26f7ebe1c7
title: Header Line Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_header_line_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_header_line_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05bff8da217f79784fab0519b301ea21093bdf31c04815e849acab63798cbf32
description: HeaderLine control is a global control that is similar to a page header. It’s a page-level element and is rendered directly by the page. Only one HeaderLine control is supported per page. The page ignores additionally defined header lines. The control contains search fields from lists and various search buttons. The HeaderLine control doesn’t support editability and accessibility rights by itself but the rights are supported by the controls within it.
products:
  - Consumer Goods
release: "264"
---
# Header Line Control

HeaderLine control is a global control that is similar to a page header. It’s a page-level element and is rendered directly by the page. Only one HeaderLine control is supported per page. The page ignores additionally defined header lines. The control contains search fields from lists and various search buttons. The HeaderLine control doesn’t support editability and accessibility rights by itself but the rights are supported by the controls within it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Attributes

The table describes the attributes supported by the HeaderLine control.

  
| Name | Description | Required? |
| --- | --- | --- |
| Name | Unique name of the control. | Yes |

## Subelements

The table describes the only subelements supported by the HeaderLine control.

 
| Name of the Element | Description |
| --- | --- |
| ImageButton | Child element of the control. |

To support the HeaderLine control, an optional attribute, searchBarPlacement, is available within the GroupedList, MultiSelectionGroupedList, BreadCrumbControl, and MultiSelectionBreadCrumbControl list controls. The attribute can have HeaderLine or Inline as the attribute value. The values are case-sensitive. If the value is HeadlerLine, then the search field is part of the HeaderLine control. Otherwise, the search field renders normally.

## HeaderLine Control Presentation in the CG Cloud Offline Mobile App

- The HeadlerLine control is displayed under the page header or the banner.
- The search field is displayed next to the HeadlerLine control. It has minimum width and scales to occupy the available space depending on the image buttons.
- The text in the image buttons is truncated if it’s longer than the maximum defined width.
- If the number of elements on HeadlerLine control are more, then the line is extended by an additional line.
- The HeadlerLine control doesn’t collapse automatically even if it’s empty.
- On a phone, image buttons placed in the HeadlerLine control display only the image.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
<UIDescription name="Order::ItemListTab" schemaVersion="0.0.0.5">
  <Page pagePattern="MasterDetailSectionPage" masterSectionFlex="60" detailSectionFlex="40" cachable="false">
    <PageHeader>
    </PageHeader>
    <Banner>
      .....
       ....
    </Banner>
    <HeaderLine name="Header">
      <ImageButton>
       .....
    .....
      </ImageButton>
    </Headerline>
    <Section sectionName="masterSection" sectionPattern="FilteredViewAreaSection">
      <Area areaName="viewArea" areaPattern="SingleElementArea">
        <MultiSelectionBreadCrumbControl name="OrderItems" searchBarPlacement="HeaderLine" searchable="true" groupBy="groupText" sortBy="groupId" direction="ASC" dataSource="ProcessContext::MainBO.LoItems.Items[]" master="true">
            .....
        .....

        </MultiSelectionBreadCrumbControl>
      </Area>
    </Section>
     .....
     .....

  </Page>
</UIDescription>
```