---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1946cef4630db6b7221b92abe7719d3362f42e014e00e63f0ef89402d3fbcd83
title: Configure Vehicle Selection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_configure_vehicle_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_configure_vehicle_selection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7001cf799d8aa1916e57660e11b3122ac7d2bd18a4cbe9947662b5b2a2742043
description: Supervisors can configure the options for the technicians to select the vehicle.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Vehicle Selection

Supervisors can configure the options for the technicians to select the vehicle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11531e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11531e61 ">To access Timesheets objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11531e61 ">Labor Cost Optimization Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Timesheets, and then select **Advanced Timesheets Labor Cost Optimization Settings**.
2. Select a vehicle selection option.
    
    - **Vehicle**: In the Field Service mobile app, Technicians can select a specific daily vehicle for their day and individual hourly breakdown. For example, Truck A - Ford F150.
    - **Vehicle model from Vehicle Definition**: In the Field Service mobile app, Technicians can select a vehicle model for their day and individual hourly breakdown. For example, Ford F150.
    - **Assets**: In the Field Service mobile app, Technicians can select multiple vehicles or mobile assets for a single timesheet. For example, Vehicle 99333E2 and Trailer 223452.
    - **Page Layout Control**: In the Field Service mobile app, Technicians can select a vehicle, vehicle definition, or assets based on the page layout.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)
    
    Note You can assign the different vehicle selection to different technicians from the Time Sheet Entry page layout assignment.