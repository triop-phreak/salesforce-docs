---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9933b08702937d79c6df86925e36bb81178071ae18652557226e6f577787fb71
title: "Data Capture Flow Screen Component: Lookup"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_data_capture_components_lookup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_lookup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee2b6fca1b369856a6e550e135ab38e73130a3e6b95cca73bde758be217991d6
description: Lets users search for and select one or more Salesforce records, even when working offline. For example, mobile workers can look up a contact and the flow can use the value to populate another field, such as the contact’s address. Alternatively, mobile workers can look up an asset, capture data about the asset in the form, and the flow can update the asset’s record with these details.
products:
  - Field Service
release: "264"
---
# Data Capture Flow Screen Component: Lookup

Lets users search for and select one or more Salesforce records, even when working offline. For example, mobile workers can look up a contact and the flow can use the value to populate another field, such as the contact’s address. Alternatively, mobile workers can look up an asset, capture data about the asset in the form, and the flow can update the asset’s record with these details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in the Enterprise, Unlimited and Developer Additions.</td></tr></tbody></table>

## Single Value Lookup

![Single Lookup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/dc_lookupsingle.png)

## Multiple Value Lookup

![Multiple Lookups](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/dc_lookup_multi.png)

## Use Case

A flow can automatically update the lookup field. For example, an org uses work orders with related work order line items, where each work order line item relates to a specific asset. A mobile worker initiates a data capture flow directly from the work order line item, and the flow automatically populates the asset’s lookup component.

## Configure the Lookup Component

When you define values, you can select resources from the flow, such as variables or global constants, or enter them manually.

 
| Attribute | Description |
| --- | --- |
| **Label** | The label that the user sees. For example, Search Contact. |
| **Object API Name** | The object to search in. You can select resources from the flow, such as variables or global constants, or you can manually enter a value. |
| **Record ID** | Defines the default value when Multi Selection is set to False. |
| **Record IDs Collection** | Defines the default value when Multi Selection is set to True. |
| **Searched Fields** | Defines the object’s fields that users can search. By default, users search the object’s name field. Enter the API names of the fields that you want to use instead of the name field, using a comma-separated list. For example, enter SerialNumber to search by serial number instead of by name. Enter Name, SerialNumber to search for both. You can add up to two fields. |
| **Multi Selection** | Defines whether the user can select single or multiple values. |
| **Required** | Determines whether the user must enter text. |
| **Disabled** | Determines whether the user can change the default text. |
| **Read-Only** | Determines whether the user sees the date as read-only. |

#### See Also

- [Data Capture Flow Screen Components](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components.htm&release=264.0.0&type=5 "The screen components that you can add to Data Capture flows are simplified Lightning Web components. For ease of use, they have fewer properties than standard screen components.")