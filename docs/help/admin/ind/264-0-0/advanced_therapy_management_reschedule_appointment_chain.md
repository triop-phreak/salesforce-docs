---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d8a6a791882deadff7185ca127eb53c3d6de3352dfdd9230ce70fc660c618e4
title: Reschedule a Series of Appointments for an Advanced Therapy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/advanced_therapy_management_reschedule_appointment_chain.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_reschedule_appointment_chain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0edb135a076a1eef921857871e724b442f34ab51d3ba998430fd63f80f6eef2a
description: In case of sudden unavailability of enrollees, you can easily reschedule the booked slots. But rescheduling occurs for the entire slot chain, meaning all the appointments that are part of the work procedure are rescheduled.
products:
  - Life Sciences
release: "264"
---
# Reschedule a Series of Appointments for an Advanced Therapy

In case of sudden unavailability of enrollees, you can easily reschedule the booked slots. But rescheduling occurs for the entire slot chain, meaning all the appointments that are part of the work procedure are rescheduled.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d154172e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154172e66 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154172e66 ">Manage Multi-Step Scheduling features</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154172e66 ">To include users in Salesforce Scheduler appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154172e66 ">Let a user be included in appointments in Salesforce Scheduler</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154172e66 ">To create, edit and delete Health Cloud data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154172e66 ">Manage Health Cloud </td>

          </tr>
        </tbody>
      </table>

In Advanced Therapy Management, if a patient has a change in plans and is unavailable for the apheresis appointment, the QTC coordinator can reschedule the appointment to a later date. The appointments for the consequent work types of manufacturing and infusion are also rescheduled accordingly.

1. From the App Launcher, find and select **Care Program Enrollees**.
    
    Alternatively, from the patient’s record page, go to the Related tab and navigate to the Care Program Enrollee list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Make sure you add the Related List lightning component to the patient’s record page.
2. Select the enrollee record associated with the appointment slot that needs rescheduling.
3. Select **Reschedule Slots**.
    
    The Reschedule Appointments tab is now visible.
4. Run a basic search or an advanced search.
5. Click **Reschedule Slots**.
6. Review the patient details and the slot details.
7. Click **Submit**.

#### See Also

- [_Salesforce Help_: Schedule Appointments Using Published Slots](https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_schedule_appointments_using_published_slots.htm&release=264.0.0&type=5 "Search for published slots and schedule appointments for patients enrolled in a work procedure.")