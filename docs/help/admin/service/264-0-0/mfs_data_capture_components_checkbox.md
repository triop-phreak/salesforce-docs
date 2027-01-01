---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfe46c28e6bca62560ed36cf70421ed2f9b9c52897201e41b688c7f17d482fad
title: "Data Capture Flow Screen Component: Checkbox"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_data_capture_components_checkbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_checkbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 782d2383fef4bbf433384c74bcafe9ed8bdd268995492e5303db4cfbb25355c7
description: Let users select and deselect an option with a checkbox format.
products:
  - Field Service
release: "264"
---
# Data Capture Flow Screen Component: Checkbox

Let users select and deselect an option with a checkbox format.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: &nbsp;Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Data Capture Checkbox Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_dc_component_checkbox.png)

## Configure the Checkbox Component

You can select resources from the flow, such as variables or global constants, or you can manually enter a value.

 
| Attribute | Description |
| --- | --- |
| **Disabled** | Determines if the user can change the values. |
| **Default Value** | Determines the default latitude that the user sees in the field. |
| **Label** | The label that the user sees. |
| **Read-Only** | Determines if the user sees the component as read-only. |

## Usage

When the user selects the checkbox, the screen component evaluates to `true`. If the user doesn’t select the checkbox, the screen component evaluates to `false`. If the associated screen isn’t executed, the screen component evaluates to `null`.