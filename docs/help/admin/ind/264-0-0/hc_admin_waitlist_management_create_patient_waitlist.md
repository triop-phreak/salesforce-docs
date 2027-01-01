---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3684e08bfec7f92a9bcfe1f210e31b05787c4d8bce64d6082157ba8709ae721
title: Create a Patient Waitlist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_waitlist_management_create_patient_waitlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_create_patient_waitlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d0c420ea1df45a704051cc51f84e12684c18c72349d01d17d4ed2925a44b23a
description: Create a patient waitlist based on a combination of appointment visit type and service territory. We recommend you create a waitlist before you configure and activate the Patient Waitlist flows. Doing so avoids a scenario where the Start Waitlist Management flow is triggered but there’s no waitlist available.
products:
  - Health
release: "264"
---
# Create a Patient Waitlist

Create a patient waitlist based on a combination of appointment visit type and service territory. We recommend you create a waitlist before you configure and activate the Patient Waitlist flows. Doing so avoids a scenario where the Start Waitlist Management flow is triggered but there’s no waitlist available.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57478e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57478e66 ">To use Health Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57478e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

You can create multiple waitlists for your organization. The flow searches for the first matching waitlist participant across all waitlists.

The waitlist orders patients by the created date of the patient’s waitlist participant record. However, you can create your own ordering logic. To learn more, see [Set Custom Criteria to Prioritize Participants on a Patient Waitlist](https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_set_waitlist_order_criteria.htm&release=264.0.0&type=5 "The created date of waitlist participant records determines the order of patients on a waitlist. Create your own ordering logic to incorporate factors such as priority into the patient order.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note You can also create a waitlist via the Waitlist Management Settings in Setup.

1. From the App Launcher, find and select **Waitlists**.
2. Click **New**.
3. Enter a name for the waitlist.
4. Select a service territory. You can only assign one service territory to a waitlist.
5. Optionally, enter a description for the waitlist.
6. Leave Destination URL blank and keep the Enable self check in option blank. These settings don’t apply to patient waitlists.
7. Click **Next**.
8. Select at least one visit type (work type) for this waitlist. The available visit types have an appointment category with Regular and Drop In selected. You can create one waitlist per service territory and appointment visit type combination.
9. Click **Next**.
10. Select at least one service resource for this waitlist. You can only assign service resources that have the selected service territory as their primary territory.
11. Click **Next**.
12. Click **Finish**. The waitlist record is created and the related waitlist work type and waitlist service resources are automatically created.
13. To mark the waitlist as active, open the record and select Active, then save your changes.
14. Select the Related tab to view the work types and service resources related to the waitlist, and add waitlist participants. It’s not necessary to select Available for waitlist service resources as this option isn't relevant for waitlist appointments.