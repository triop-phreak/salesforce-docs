---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5011a535953aeee081aec13efae8d189fd5fcf1bec07a810fdc45c6f0ad0f71b
title: "Data Capture Flow Screen Component: Checkbox Group"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_data_capture_components_checkbox_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_checkbox_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 854ac61bcca24043f757367959b86922db92090c9244cd1dcd8c5c87cbfa98d6
description: Lets users select and deselect multiple options in a checkbox format.
products:
  - Field Service
release: "264"
---
# Data Capture Flow Screen Component: Checkbox Group

Lets users select and deselect multiple options in a checkbox format.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: &nbsp;Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Data Capture Checkbox Group Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_dc_component_checkbox_group.png)

## Configure the Checkbox Group Component

You can select resources from the flow, such as variables or global constants, or you can manually enter a value.

 
| Attribute | Description |
| --- | --- |
| **Disabled** | Determines if the user can change the state of the checkboxes. |
| **Read-Only** | Determines if the user sees the component as read-only. |
| **Required** | Determines if the user must select an option. |
| **Selected Checkbox Group Labels** | A semi-colon separated list of the labels with the options the user selected. Output only. |
| **Selected Checkbox Group Values** | A semi-colon separated list of the values with the options the user selected. Output only. |