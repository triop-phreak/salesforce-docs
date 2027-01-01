---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e7b2764f18ca98082c199dd8ac7325b84fdd4fe2e6338798976c9ef75e5fe7a
title: "Data Capture Flow Screen Component: Address"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_data_capture_components_address.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_address.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4ec3185cb871b92dbd2e4901431c7e157952c27869b2589496883149eda9dec
description: Let users enter an address.
products:
  - Field Service
release: "264"
---
# Data Capture Flow Screen Component: Address

Let users enter an address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: &nbsp;Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

**Address**

![Data Capture Address Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_dc_component_address.png)

**Address with Coordinates**

![Address with coordinates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_dc_component_address_coordinates.png)

## Configure the Address Component

You can select resources from the flow, such as variables or global constants, or you can manually enter a value.

 
| Attribute | Description |
| --- | --- |
| **City** | The city that the user enters. Determines the default city that the user sees in the field. |
| **Country** | Determines the default country that the user sees in the field. |
| **Disabled** | Determines if the user can change the values. |
| **Label** | The label that the user sees. |
| **Latitude** | Determines the default latitude that the user sees in the field. |
| **Longitude** | Determines the default longitude that the user sees in the field. |
| **Read-Only** | Determines if the user sees the address as a string. |
| **Required** | Determines if the user must fill in all of the fields. |
| **State** | Determines the default state that the user sees in the field. |
| **Street** | Determines the default street the user sees. |
| **Use Coordinates** | Determines if the user sees a street address or latitude and longitude coordinates. If you set the Use Coordinates to Tue, the **Detect current location** button appears on the mobile app. |
| **Zip Code** | Determines the default zip code that the user sees. |