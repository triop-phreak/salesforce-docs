---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18b6963e186357c567e5fb6aecad1e6e218d686569c33eaec59af08691b52b72
title: Set Up a Shift Work Topic For Shifts in Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_set_up_shift_work_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_shift_work_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc70947600dc876b01bf278df0d68065570199c43b1da58745c1178fe61ec9ca
description: Configure the availability of a service resource assigned to a service territory for a particular work type.
products:
  - Life Sciences
release: "264"
---
# Set Up a Shift Work Topic For Shifts in Advanced Therapy Management

Configure the availability of a service resource assigned to a service territory for a particular work type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d254838e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254838e66 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254838e66 ">
              <p>Multi-Step Scheduling permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Multi-Step Scheduling
                features</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Shifts**.
2. Select the shift record associated with the service territory you set up.
3. From the Related tab, go to Shift Work Topic, and click **New**.
    
    If you don’t see Shift Work Topic in the Related tab, go to the Object Manager in Setup and select Shifts. Click Page Layouts and select Shift Layout. Drag the Shift Work Topic field onto the page under Related Lists, and save your changes.
4. The shift created for a service resource assigned to a service territory is preselected.
5. Select **All Topics Supported**.
6. Save your changes.