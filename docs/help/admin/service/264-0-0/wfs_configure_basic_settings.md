---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2d9d84df36c09cb407d233aa06c8609f059a3344d2c6086d1f5dd1cbb4bf747
title: Configure Additional Basic Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_configure_basic_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_configure_basic_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 344e86c1f4c0327a8d01e8f17f0ba3a1557b650f1512347b17d53fb8d746b657
description: Turn on optional Workforce Scheduling features, including approval-based absence blocking and geolocation data sharing with Google and Apple.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Configure Additional Basic Settings

Turn on optional Workforce Scheduling features, including approval-based absence blocking and geolocation data sharing with Google and Apple.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11970e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11970e64 ">To configure basic settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11970e64 ">Workforce Scheduling Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Workforce Scheduling, and then select **Basic Settings**.
2. Optionally, enable these features.
    
    - **Block Scheduling Only for Approved Absences**: When approval confirmation is on, only approved absences block a service resource's availability. Unapproved absences aren't considered in scheduling. This setting needs an approval process on the Resource Absence object that sets the Approved field. Without one, no absence is ever approved, and no absence blocks scheduling. For more information, see [Set Up an Approval Process](https://help.salesforce.com/s/articleView?id=sf.approvals_getting_started.htm&language=en_US).
    - **Send Geolocation and Map Data to Google and Apple**: Allow Workforce Scheduling to send location and map data to Google and Apple so that maps and routes appear.