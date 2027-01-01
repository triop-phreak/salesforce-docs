---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62bf33cb4fc163a498874d24ab5af848eba20df36ae93ca2b47006c743a3c457
title: Partially Reschedule Appointment Slots for an Advanced Therapy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/advanced_therapy_management_partially_reschedule_appointment_slots.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_partially_reschedule_appointment_slots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e195dfe8432a8f7b360a945f05501336da82d5bbf3f50d28c7da3d6ad7a0d0aa
description: Partially reschedule an appointment series downstream with the work type you want to reschedule.
products:
  - Life Sciences
release: "264"
---
# Partially Reschedule Appointment Slots for an Advanced Therapy

Partially reschedule an appointment series downstream with the work type you want to reschedule.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22624e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22624e66 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22624e66 ">Manage Multi-Step Scheduling features</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22624e66 ">To include users in Salesforce Scheduler appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22624e66 ">Let a user be included in appointments in Salesforce Scheduler</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22624e66 ">To create, edit and delete Health Cloud data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22624e66 ">Manage Health Cloud </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Care Program Enrollees**.
    
    Alternatively, from the patient’s record page, go to the Related tab and navigate to the Care Program Enrollee list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Make sure you add the Related List lightning component to the patient’s record page.
2. Select the enrollee record associated with the appointment slot that needs rescheduling.
3. Select **Reschedule Slots**.
4. Select the work type to reschedule. For Partial Reschedule, select any work type except the first one.
5. Click **Done**.
    
    In Appointment History on the Reschedule Appointments tab, you can view the previous appointment slots for the work types to reschedule.
6. Run a basic search or an advanced search.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note You must select new slots for all subsequent work types in the series. For example, if you reschedule the Manufacturing work type, also select slots for the Infusion work type that follows the Manufacturing work type.
7. Click **Reschedule Slots**.
8. Review the patient details and the slot details.
9. Click **Submit**.