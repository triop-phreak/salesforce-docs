---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed79f697f83925666a9e872291a153040f625d668cccde5e89186bb9e1e41642
title: Schedule Appointments When Slots Are Not Published
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/advanced_therapy_management_schedule_appointments_when_slots_are_not_published.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_schedule_appointments_when_slots_are_not_published.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b322f3bc0299fcedc10cb70b48f3d9e8838fadcf6053163c25f3eb2429ff912f
description: In some cases, appointment slots are not published by the service territory. You can still book appointments for the other steps in the procedure. But if no slots aren’t available for the service territory where manufacturing is performed, reach out to the service territory contact for details.
products:
  - Life Sciences
release: "264"
---
# Schedule Appointments When Slots Are Not Published

In some cases, appointment slots are not published by the service territory. You can still book appointments for the other steps in the procedure. But if no slots aren’t available for the service territory where manufacturing is performed, reach out to the service territory contact for details.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d241982e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241982e66 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241982e66 ">Manage Multi-Step Scheduling features</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241982e66 ">To include users in Salesforce Scheduler appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241982e66 ">Let a user be included in appointments in Salesforce Scheduler</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241982e66 ">To create, edit and delete Health Cloud data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241982e66 ">Manage Health Cloud </td>

          </tr>
        </tbody>
      </table>

For Advanced Therapy Management, consider a situation when the available slots are not published for the apheresis work type. The qualified treatment center (QTC) coordinator can still proceed with booking slots for apheresis as they can manually enter the start and end dates of the slot.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning Don't manually book slots for manufacturing if no slots are available for the service territory where manufacturing is performed. Instead, reach out to the service territory contact for help.

1. From the App Launcher, find and select **Care Program Enrollees**.
    
    Alternatively, from the patient’s record page, go to the Related tab and navigate to the Care Program Enrollee list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Make sure you add the Related List lightning component to the patient’s record page.
2. Select the enrollee record you want to schedule appointments for.
3. Click **Book New Slots**.
    
    The Schedule Appointments tab is now visible.
4. To perform a basic search:
    1. Select a work procedure. For example, the broader therapy process such as Cell and Gene Therapy.
    2. For Work Procedure Organization, select the parent service territory for the work procedure.
    3. Search with date ranges for either the first work type or the last work type. Select the work type and enter the dates.
    4. Click **Search**.
5. To search using additional criteria, expand Advanced Search:
    1. Select a work type.
    2. Select up to three locations where the work type is performed.
    3. To broaden your search, add more work types and associated locations.
    4. Click **Search**.
6. To view the available slots, click on the results. You can view the available slots in the consecutive work types as well.
7. If the time slots for apheresis haven’t been published, you see a prompt to reach out to the Service Territory contact.
    
    ![No slots are published for Apheresis CGT. The QTC coordinator has to reach out to the Service Territory contact for details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/advanced_therapy_management_slots_not_published_contact.png)
8. Click **Book Selected Slots**.
9. Review the patient details and the slot details.
10. For slots that haven’t been published, elect a start time and end time to book the appointment.
    
    ![Review Request Summary window with slots manually selected for Apheresis CGT.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/advanced_therapy_management_review_request_no_slots_published_prompt.png)
11. Click **Submit**.
    
    The request for scheduling slots is submitted for review.

#### See Also

- [_Salesforce Help_: Schedule Appointments Using Published Slots](https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_schedule_appointments_using_published_slots.htm&release=264.0.0&type=5 "Search for published slots and schedule appointments for patients enrolled in a work procedure.")