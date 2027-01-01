---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 327e54f7965ab0adf0b2449eeb27ca405f56a816a84d469ac13d1cc196c959b8
title: Add Custom Icons to the Real-Time Location Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_assistant_rtl_custom_icons.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_rtl_custom_icons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 425ffbbff097a8b766df87fbafed7e16da6cf6ea3d70dceb1d974bda4c350560
description: Add your own icons to mark the team member’s and the customer’s locations on the map.
products:
  - Field Service
release: "264"
---
# Add Custom Icons to the Real-Time Location Component

Add your own icons to mark the team member’s and the customer’s locations on the map.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service Appointment Assistant managed package and permission set license are required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56190e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56190e78 ">To customize component settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56190e78 ">Create and Set Up Experience Sites AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Code, and then select **Static Resources**.
2. Click **New**.
3. Name the resource, and choose a file that contains the icon that you want to use for the team member’s location.
4. For Cache Control, select **Private**.
5. Save your changes.
6. In the new static resource, click **View File**.
    
    ![Static Resource page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_static_resource.png)
7. Copy the URL from the browser’s address bar.
8. In the Real-Time Location’s component settings, paste the URL into the URL for the Team Member’s Marker field.
9. Repeat this procedure for the customer’s location marker.
    
    ![URL markers in the Real-Time Location component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_rtl_settings_markers.png)