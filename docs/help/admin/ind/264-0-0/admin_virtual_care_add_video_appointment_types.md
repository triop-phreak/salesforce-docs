---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ab867f2ce919f4cfeaceee57fbd72ed90dd504e898a1e8a989e669fa37617a3
title: Add Video Appointment Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_virtual_care_add_video_appointment_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_add_video_appointment_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 452bdc1fac58ad1c5548da116cfd651286fa414e6d2b7ba1760a08273b17bd83
description: To differentiate video calls from other types of service appointments, add Video picklist values to the Default Appointment Type Picklist.
products:
  - Health
release: "264"
---
# Add Video Appointment Types

To differentiate video calls from other types of service appointments, add Video picklist values to the Default Appointment Type Picklist.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d148269e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148269e66 ">To administer
              Video
              Calls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148269e66 ">Health Cloud Video Calls permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, choose Object Manager, then find and select the Service Appointment object.
2. Select **Fields & Relationships**.
3. Select **Appointment Type**.
4. In the Default Appointment Type Values section, click **New**.
5. Add the picklist value Video.
6. Save your changes.