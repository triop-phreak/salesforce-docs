---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 223b53eae3be84ffdcd7b13434376d678a0f20f5bc7c610f762da9cdcb789ebb
title: "Data Capture Flow Screen Component: Signature"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_data_capture_components_signature.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_signature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1cc2639d841090d711839c54d2dae0adb4056c456d1ebe118a6e647f78fad09
description: Let users capture a signature.
products:
  - Field Service
release: "264"
---
# Data Capture Flow Screen Component: Signature

Let users capture a signature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: &nbsp;Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Data Capture Signature Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_dc_component_signature.png)

## Configure the Signature Component

You can select resources from the flow, such as variables or global constants, or you can manually enter a value.

 
| Attribute | Description |
| --- | --- |
| **Label** | The label that the user sees. |
| **Disabled** | Determines if the user can change the default signature. |
| **Required** | Determines if the user must enter a signature. |
| **Value** | The ID of the record of the saved digital signature. Optional. You can enter a default ID. |
| **Parent Record ID** | The ID of the parent record associated with the digital signature. |
| **Related Record ID** | An additional record associated with the digital signature. |