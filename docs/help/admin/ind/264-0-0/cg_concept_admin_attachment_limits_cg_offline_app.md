---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5ff8765655faa699ae18889bf7a06749f8e657ba9978ce5ae96b9204a777890
title: Attachment Types and Size Limits for Consumer Goods Cloud Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_attachment_limits_cg_offline_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_attachment_limits_cg_offline_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79598bd982dda1c57bf31f0a91a43396b35e689dd34f2919c012852bdb8d5a6f
description: Know about the file types and optimal sizes for uploading or downloading attachments for the Consumer Goods Cloud (CG Cloud) offline mobile app. During synchronization, your users can download and view the attachments on the Consumer Goods Cloud offline mobile app. Similarly, images from the mobile app must be uploaded and synced to the Salesforce org. Uploading or downloading attachments that exceed the recommended sizes can cause memory usage issues and affect ‌performance.
products:
  - Consumer Goods
release: "264"
---
# Attachment Types and Size Limits for Consumer Goods Cloud Offline Mobile App

Know about the file types and optimal sizes for uploading or downloading attachments for the Consumer Goods Cloud (CG Cloud) offline mobile app. During synchronization, your users can download and view the attachments on the Consumer Goods Cloud offline mobile app. Similarly, images from the mobile app must be uploaded and synced to the Salesforce org. Uploading or downloading attachments that exceed the recommended sizes can cause memory usage issues and affect ‌performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Users can download and view these supported file types on the offline mobile app:

- Images: PNG and JPG
- PDF
- Microsoft Office files:
    - DOC, DOCX, DOTX, DOCM
    - XLS, XLSX, XLTX, XLSM
    - PPT, PPTX, PPSX, PPTM, PPSM
- Videos: MP4

Users can view the listed file types on the offline mobile app but can upload only images from the CG Cloud offline mobile app to the Salesforce org. Users can view and share the invoice order PDF that is automatically uploaded ‌to the desktop app after the order is released.

## Soft Limits for Attachment Sizes

These recommended limits on the upload and download sizes assure optimal performance and sync time for the offline mobile app.

 
| Description | Limit |
| --- | --- |
| Total size of attachments for a mobile device | 500 MB |
| Total size of attachments that can be uploaded to the Salesforce org during sync | 2 MB |

## Hard Limits for Attachment Sizes

Here are some limits that users can’t exceed when uploading and downloading attachments in the offline mobile app.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45521e148">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45521e151">Limit</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45521e148 ">Maximum size of an attachment that is downloaded automatically on the mobile
              app during the sync process. Automatic download of required attachments occurs
              during the first sync of the day. For example, a product picture that is required
              during a survey.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d45521e151 ">3 MB</td>

          </tr>
          <tr class="">
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45521e148 ">
              <p>Maximum size of an attachment that can be downloaded on the mobile app for
                nonessential attachments such as videos.</p>
              <p> The default attachment size is 10 MB.
                You can change this limit in the Download limit section under Mobility Settings in
                Sync Configuration. However, we recommend keeping this limit low, as it increases
                sync data load and completion time.</p>
              <p style="margin-bottom:0;">The nonessential attachments are synced
                on demand.</p>
            </td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d45521e151 ">40 MB</td>

          </tr>
          <tr class="">
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45521e148 ">Total number of pictures that you can capture and attach to a visit when you're
              on the offline mobile app.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d45521e151 ">10</td>

          </tr>
        </tbody>
      </table>

In addition to the hard and soft limits, keep the [Salesforce Folder Limits](https://help.salesforce.com/s/articleView?id=ind.cg_concept_retail_sales_folder_limit.htm&release=264.0.0&type=5 "These limits apply to sales folders.") in mind.

#### See Also

- [Considerations for Working with the Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_considerations_cg_offline_app.htm&type=5&language=en_US)