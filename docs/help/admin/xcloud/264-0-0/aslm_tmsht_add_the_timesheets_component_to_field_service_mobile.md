---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad42dd466e04ee973cfbf9a25b88264cea7952140ce103797b645b15bf2ab6e8
title: Add the Timesheets Component to Field Service Mobile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_add_the_timesheets_component_to_field_service_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_add_the_timesheets_component_to_field_service_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd5b4045547fc467e6f6423ee6688e25cf3a90cae3980ab87ce3209ab3971e18
description: Add the Timesheets Lightning Web Component to the Field Service Mobile App so that technicians can access it from their app.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add the Timesheets Component to Field Service Mobile

Add the Timesheets Lightning Web Component to the Field Service Mobile App so that technicians can access it from their app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27827e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27827e61 ">To configure Field Service Mobile Apps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27827e61 ">Field Service Mobile License</td>

          </tr>
        </tbody>
      </table>

1. Add [LSDK permission to technician profiles](https://help.salesforce.com/s/articleView?id=service.mfs_builder_setup_perms.htm&type=5&language=en_US).
    1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
    2. Select the permission set that's assigned to mobile workers (likely Field Service Resource Permissions).
        
        See [Give Users Access to the Field Service Mobile App.](https://help.salesforce.com/s/articleView?id=service.mfs_perms_standard.htm&type=5&language=en_US)
    3. Click System Permissions, and then click Edit.
    4. Enable Lightning SDK for Field Service Mobile and Custom Applications for Field Service Mobile.
    5. Save the permission set.
2. From Setup, in the Quick Find box, enter Field Service Mobile, and then select **Field Service Mobile App Builder**.
3. Click **New Configuration**.
4. In Name, enter Timesheets, then save your changes.
    
    The new configuration opens in Field Service Mobile App Builder.
5. From Components, drag **LWC Attributes** and drop it in the tabs section.
6. In the LWC Attributes component, in Lightning Web Component, select **timeSheetLandingPage**.
7. In Tab Label, enter Timesheets.
8. If necessary, change the icon.
9. Save your changes.
10. Click **Publish**.
11. To allow your technicians to view your Timesheets configuration in the Field Service App, select the profile you created for the field service technician.
    
    For example, select **Technician**.
12. Click **Publish**.