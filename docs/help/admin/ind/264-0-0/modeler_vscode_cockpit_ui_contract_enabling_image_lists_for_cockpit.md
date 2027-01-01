---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59d976153e612fdce42f928566dd0bf9e608db852a21a688b9efc12d9e824833
title: Images in Lists for Cockpit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_cockpit_ui_contract_enabling_image_lists_for_cockpit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_cockpit_ui_contract_enabling_image_lists_for_cockpit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73e2ba4ad0dcf35fed29d234df501b6bc581cfe5cf6d80f69f25572e9900eb62
description: Consumer Goods Cloud Mobile App Framework displays images as attachments and as part of a row in lists.
products:
  - Consumer Goods
release: "264"
---
# Images in Lists for Cockpit

Consumer Goods Cloud Mobile App Framework displays images as attachments and as part of a row in lists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

To enable this feature, an items binding type, blob, is supported in list items of the UI contracts. You can use this binding in all list elements, except MediaList. The referenced property must also have blob as the binding type. The images are displayed as thumbnails. When you click the image or the row, an ItemSelectedEvent is triggered.

![Images shown in a list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_list_with_images.png)

The image types supported are:

- JPG
- PNG

An error message is displayed if the contract refers to an image type that isn’t supported.

A replacement image is displayed in the application to indicate the missing image when an unsupported image type is used.

Here’s an example of the code:

```
UIDescription name="ImageList::OverviewUI" schemaVersion="0.0.0.5">

 <Page pagePattern="SingleSectionPage">

   <PageHeader>

     <Bindings>

       <Resource target="title" type="Label" id="ImageListOverviewId" defaultLabel="Image List test module" />

     </Bindings>

       </PageHeader>

     <Section sectionName="masterSection" sectionPattern="SingleAreaSection">

<Area areaName="mainArea" areaPattern="SingleElementArea">

<GroupedList name="ImageListList" searchable="false" dataSource="ProcessContext::ImageList">

<SearchAttributes>

</SearchAttributes>

<Items name="Items" itemPattern="ImageListOverviewItem">

<ItemListLayout>

<Default>

<Col width="5em" layoutType="Image" bindingId="Logo" />

<Col width="5em">

<Row layoutType="itemSecondary itemRight" bindingId="FileNameLabel" />

<Row layoutType="itemSecondary itemRight" bindingId="FileTypeLabel" />

</Col>

<Col width="6em"><Row layoutType="itemValue" bindingId="FileName" >

<Row layoutType="itemValue" bindingId="FileType" />

</Col>

<Col>

<Row layoutType="itemIdentifier" bindingId="Id" />

</Col>

</Default>

</ItemListLayout>

<Bindings>

<Binding target="Logo" type="Blob" binding=".attachmentBlob" fileTypeBinding=".fileType" />

<Binding target="Id" type="Text" binding=".pKey" />

<Binding target="FileName" type="Text" binding=".fileName" />

<Binding target="FileType" type="Text" binding=".fileType" />

<Binding target="FileNameLabel" type="Literal" value="File Name" />

<Binding target="FileTypeLabel" type="Literal" value="File Type" />

</Bindings>

</Items>

<Events>

</Events>

</GroupedList>

</Area>

</Section>

</Page>

</UIDescription>
```

If the roundedEdge attribute within the blob binding type is set to true, the edges of images in the list cards are rounded and scaled up to cover the images within the circle. The parts of the image outside the circle cut aren’t visible. Use images with equal width and height in pixels to ensure that maximum area of the image is visible.

![Sample image with rounded edge thumbnails.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_list_with_images_rounded_edge.png)

Thumbnails are created for all .jpg and .png files and are displayed in the lists. If an image is encrypted, a generic icon is displayed instead. The thumbnails aren’t synced with the back end but are available on the device.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note Thumbnail creation is enabled by Consumer Goods Cloud Mobile App Framework and doesn’t require customization.

Consumer Goods Cloud offline mobile app automatically cancels attachment download requests for lists that are pending download and are no longer required. If a download operation is in progress, the operation continues. If a download request is in the queue and is yet to be initiated, the request is canceled.