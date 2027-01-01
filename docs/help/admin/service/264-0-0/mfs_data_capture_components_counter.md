---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f26da2097357fd76294b0f4b0902cff73c44b3f6cdab579e1a8f161ce6ece596
title: "Data Capture Flow Screen Component: Counter"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_data_capture_components_counter.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_counter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d585eed3c960f49f473c301c3cdda229c515c00cf5bc44db67abd42cfe3bd12
description: Let users enter a number in counter format.
products:
  - Field Service
release: "264"
---
# Data Capture Flow Screen Component: Counter

Let users enter a number in counter format.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: &nbsp;Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Data Capture Counter Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_dc_component_counter.png)

## Configure the Counter Component

You can select resources from the flow, such as variables or global constants, or you can manually enter a value.

 
| Attribute | Description |
| --- | --- |
| **Label** | The label that the user sees. |
| **Disabled** | Determines if the user can change the default counter. |
| **Required** | Determines if the user must use the counter to set a value. |
| **Value** | Determines the default value shown by the counter. |
| **Increment** | The increment step for the plus and minus buttons. |
| **Maximum** | The maximum value allowed. |
| **Minimum** | The minimum value allowed. |
| **Maximum Error Message** | The message the user sees when they reach the maximum limit. |
| **Minimum Error Message** | The message the user sees when they reach the minimum limit. |