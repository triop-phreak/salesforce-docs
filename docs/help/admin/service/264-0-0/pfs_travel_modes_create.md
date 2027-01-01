---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c845dbb1d02b09ff4ef2c5801c7463305e4cbcc5228d138ed7c5109552d9b29
title: Create Travel Modes for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_travel_modes_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_travel_modes_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87bfba6eda69f58914d960783fcfb7aae83fcdb24896ad559ba52bb37a41b94a
description: Create travel modes per territory, resource, or both so that routing calculations are accurate based on the transportation type, whether the resource can drive through toll roads, and whether the resource is carrying hazardous materials.
products:
  - Field Service
release: "264"
---
# Create Travel Modes for Field Service

Create travel modes per territory, resource, or both so that routing calculations are accurate based on the transportation type, whether the resource can drive through toll roads, and whether the resource is carrying hazardous materials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Lightning Experience and Salesforce Classic in these editions where Field Service is enabled: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78831e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78831e66 ">To view travel modes: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78831e66 ">Read on travel modes </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78831e66 ">To create, update, or delete travel modes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78831e66 ">Edit on travel modes</td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

1. From the Travel Modes tab, click **New**.
2. Select a travel mode name.
    
    ![The New Travel Mode page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_travel_modes.png)
3. Select the transport type: Car (default), Light Truck, Heavy Truck, Bicycle, or Walking. The truck category that you select is based on the truck’s measurements and maximum load capacity.
    
        
    | Transport Type | Weight (kg) | Height (m) | Length (m) | Width (m) |
    | --- | --- | --- | --- | --- |
    | Light Truck | 8,500 | 4.3 | 12.5 | 2.5 |
    | Heavy Truck | 15,000 | 4.6 | 19 | 3.5 |
4. Indicate whether the travel mode can use toll roads and whether it’s transporting hazmat, and then save your changes. The default is using toll roads, and not carrying hazardous materials.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note When you select walking or bicycle, the hazmat and toll roads settings are ignored during calculation.