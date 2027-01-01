---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a57302e1c0bd18e418c23100ca6d75d04873cdfddfb601242e1f3e4df26ec77f
title: Attachment Types and Size Limits for Consumer Goods Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_attachment_types_and_size_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_attachment_types_and_size_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d28196eb95fdcda15c0df78758e39380e04ead3e9e08aa92993ce499066daad2
description: Know about the file types and optimal sizes for uploading or downloading attachments for the Consumer Goods Cloud mobile app. During sync, users can download and view attachments in the mobile app. The mobile app syncs uploaded images to Salesforce org. Uploading or downloading attachments that exceed the recommended sizes can cause memory usage issues and affect ‌performance.
products:
  - Consumer Goods
release: "264"
---
# Attachment Types and Size Limits for Consumer Goods Cloud Mobile App

Know about the file types and optimal sizes for uploading or downloading attachments for the Consumer Goods Cloud mobile app. During sync, users can download and view attachments in the mobile app. The mobile app syncs uploaded images to Salesforce org. Uploading or downloading attachments that exceed the recommended sizes can cause memory usage issues and affect ‌performance.

### Required Editions

Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

Users can download and view these supported file types on the mobile app:

- Images: PNG and JPG
- PDF
- Microsoft Office files:
    
    - DOC, DOCX, DOTX, DOCM
    - XLS, XLSX, XLTX, XLSM
    - PPT, PPTX, PPSX, PPTM, PPSM
- Videos: MP4

Users can view these file types in the mobile app but can upload only images from the mobile app to the Salesforce org. Users can view and share the invoice order PDF that is automatically uploaded ‌to the desktop app after the order is released.

## Soft Limits for Attachment Sizes

These recommended upload and download limits help maintain app performance and sync time for the Consumer Goods Cloud mobile app.

 
| **Description** | **Limit** |
| --- | --- |
| Total size of attachments for a mobile device | 500 MB |
| Total size of attachments that can be uploaded to the Salesforce org during sync | 2 MB |

## Hard Limits for Attachment Sizes

Users can't exceed these attachment limits in the Consumer Goods Cloud mobile app.

 
| **Description** | **Limit** |
| --- | --- |
| Maximum size of an attachment that is downloaded automatically on the mobile app during the sync process Automatic download of required attachments occurs during the first sync of the day. For example, a product picture that is required during a survey. | 3 MB |
| Maximum size of an attachment that can be downloaded on the mobile app for nonessential attachments such as videos The default attachment size is 10 MB. You can change this limit in the Download limit section under Mobility Settings in Sync Configuration. However, we recommend keeping this limit low, as it increases sync data load and completion time. The nonessential attachments are synced on demand. | 40 MB |
| Maximum number of pictures you can capture and attach to a visit in the mobile app | 10 |

In addition to the hard and soft limits, keep the [Sales Folder Limits](https://help.salesforce.com/s/articleView?id=ind.cgre_sales_folder_limits.htm&release=264.0.0&type=5 "These limits apply to sales folders.") in mind.