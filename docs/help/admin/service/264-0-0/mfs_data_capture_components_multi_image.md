---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47fe63d1397dafe95c1a889a5fc14774fd307baae8b8fc43b2cb6b9f8f60eb46
title: "Data Capture Flow Screen Component: Multiple Image Preview"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_data_capture_components_multi_image.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_multi_image.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ad3d314dddc509a7f2b6a969fd38b1728234ad089f8c783173f5625ebd30f8f
description: Lets users view a full gallery of related images directly in the form. They can view thumbnails, tap to expand them, and swipe through the images even when working offline. These images are related to a record, such as a work order. By linking the component to a record, the images you want to display can be uploaded to that record even after the form has been created.
products:
  - Field Service
release: "264"
---
# Data Capture Flow Screen Component: Multiple Image Preview

Lets users view a full gallery of related images directly in the form. They can view thumbnails, tap to expand them, and swipe through the images even when working offline. These images are related to a record, such as a work order. By linking the component to a record, the images you want to display can be uploaded to that record even after the form has been created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in the Enterprise, Unlimited and Developer Additions.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note To make images available offline, mobile workers need to load them at least once while they’re online.

![Multiple Images](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/dc_multi.png)

## Configure the Multiple Image Preview Component

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.954177897574123%">
          <col style="width:73.04582210242587%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150311e76">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d150311e79">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d150311e76 ">
              <strong class="uicontrol">Label</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150311e79 ">The label that the user sees. For example, Image Gallery.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d150311e76 "><strong class="uicontrol">Linked Record ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d150311e79 ">
              <p>The ID of the record containing the uploaded images. For example, the work order
                ID.</p>
              <p style="margin-bottom:0;">NOTE: Upload the images to the Notes &amp; Attachments section in the object’s
                Related tab. You can continue to upload images even after creating the form.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Data Capture Flow Screen Components](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components.htm&release=264.0.0&type=5 "The screen components that you can add to Data Capture flows are simplified Lightning Web components. For ease of use, they have fewer properties than standard screen components.")