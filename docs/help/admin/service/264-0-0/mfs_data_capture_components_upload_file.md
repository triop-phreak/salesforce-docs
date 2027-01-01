---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e0d9492e36f26b590f952a05d15c715e5621d2a74b0a22b73abbfbd8626de47
title: "Data Capture Flow Screen Component: Upload File"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_data_capture_components_upload_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_upload_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cda371178fe0b9e7d468f2d69b9809e9758b1f9c36ad6cf8b983fdac74eca34
description: Let users upload and attach files to records.
products:
  - Field Service
release: "264"
---
# Data Capture Flow Screen Component: Upload File

Let users upload and attach files to records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: &nbsp;Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Data Capture Upload File Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_dc_component_upload_file.png)

## Configure the Upload File Component

You can select resources from the flow, such as variables or global constants, or you can manually enter a value.

 
| Attribute | Description |
| --- | --- |
| **Label** | The label that the user sees. |
| **Disabled** | Determines if the user can upload files. |
| **Related Record ID** | The Record ID that the uploaded files will be attached to. |
| **Required** | Determines if the user must upload a file. |