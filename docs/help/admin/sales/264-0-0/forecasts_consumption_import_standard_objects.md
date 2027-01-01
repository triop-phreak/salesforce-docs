---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05f9a53a563d67b1bf4a119d7d18aa767a2950e83289bc3675557400310c2fb7
title: Create DLOs for Your Standard Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts_consumption_import_standard_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts_consumption_import_standard_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb12834a3cf93cf4e8e042e9e2aed1fb92b9007d8221dd6847ab7dbe07da4a03
description: If you can't deploy the Forecasting data kit, you can manually configure data streams and DMO mappings for the standard objects.
products:
  - Sales Cloud
release: "264"
---
# Create DLOs for Your Standard Objects

If you can't deploy the Forecasting data kit, you can manually configure data streams and DMO mappings for the standard objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong> with Sales, and in <strong>Agentforce 1 Sales Edition</strong></td></tr></tbody></table>

In Data 360, create data streams to begin the flow of data from the standard objects to Data 360. You also create a data lake object (DLO) while you create a data stream.

Create data streams and DLOs for these objects.

Standard DLOs  
| Objects | Data Stream and DLO Names |
| --- | --- |
| Account | Account |
| User | User |
| UserRole | UserRole |
| Period | Period |
| FrcstCustmzAdjustment | FrcstCustmzAdjustment |
| FrcstCustmzOwnerAdjustment | FrcstCustmzOwnerAdjustment |

See [Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_important.png)

Important

In case of the FrcstCustmzOwnerAdjustment object, the Forecasting Customized Owner Adjustment ID field has more than 40 characters. Rename it to Forecasting Custmz Owner Adjustment ID to bring the character count down. Otherwise, you encounter an error.

## Map DLOs with DMOs

After you create DLOs for your objects, create data model objects (DMOs) for each DLO and map them respectively. Use the same names of the DLOs to name the DMOs. See [Map Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_map_custom_data_model_objects.htm&type=5&language=en_US).

Map your User and UserRole standard DLOs to the corresponding DMOs that are prefixed with `ssot` to avoid an error message stating that the DMO already exists. Make sure that the fields in the DLOs are mapped to the appropriate fields in the corresponding DMOs as mentioned in these tables.

User  
| DLO field labels (api names) | map to the dmo field labels (API Names) |
| --- | --- |
| Full Name (Name\_\_c) | Full Name (FullName\_\_c) |
| User ID (Id\_\_c) | User Id (Id\_\_c) |
| Role ID (UserRoleId\_\_c) | User Role (RoleId\_\_c) |
| Photo (SmallPhotoUrl\_\_c) | Small Photo Url (SmallPhotoUrl\_\_c) |

UserRole  
| DLO field labels (api names) | map to the dmo field labels (API Names) |
| --- | --- |
| Name (Name\_\_c) | Role Name (Name\_\_c) |
| Role ID (Id\_\_c) | Role Id (Id\_\_c) |
| Parent Role ID (ParentRoleId\_\_c) | Parent Role (ParentRoleId\_\_c) |
| User ID (ForecastUserId\_\_c) | Forecast User (ForecastUserId\_\_c) |