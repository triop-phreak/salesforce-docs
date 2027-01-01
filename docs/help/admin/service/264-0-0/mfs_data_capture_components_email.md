---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36827f2a5a7473ccd942f1c9920f974752d0592786014b0d231cf2c4d41cc2b8
title: "Data Capture Flow Screen Component: Email"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_data_capture_components_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13a26cccadb479ba604df124f01d1f397349f9b64ace204f9da9c7953ee82fac
description: Let users enter an email address.
products:
  - Field Service
release: "264"
---
# Data Capture Flow Screen Component: Email

Let users enter an email address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: &nbsp;Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Data Capture Email Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_dc_component_email.png)

## Configure the Email Component

You can select resources from the flow, such as variables or global constants, or you can manually enter a value.

 
| Attribute | Description |
| --- | --- |
| **Label** | The label that the user sees. |
| **Disabled** | Determines if the user can change the default email. |
| **Max Allowed Characters** | The maximum length of the email. The user can enter up to 255 characters. |
| **Read-Only** | Determines if the user sees the email as read-only. |
| **Required** | Determines if the user must enter an email. |
| **Value** | Determines the default email that the user sees in the field. |