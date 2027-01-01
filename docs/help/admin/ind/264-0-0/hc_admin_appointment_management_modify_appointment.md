---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 084ce20a45baf62b4a8a647e279f2c99db30bdb4c6a86599519704cc1076d655
title: Show an Appointment List with Modify and Cancel Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_modify_appointment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_modify_appointment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea4269b1baf9311e59240702b9f6e5f6076fde8d1f256cd8384996f922457ff8
description: Make it convenient for schedulers to modify and cancel appointments by showing the list of existing appointments on the console. From the appointment list, users can click the Modify Appointment action to change appointment details such as the date, time, provider, and asset. Users can also click the Cancel Appointment action to cancel individual appointments.
products:
  - Health
release: "264"
---
# Show an Appointment List with Modify and Cancel Actions

Make it convenient for schedulers to modify and cancel appointments by showing the list of existing appointments on the console. From the appointment list, users can click the Modify Appointment action to change appointment details such as the date, time, provider, and asset. Users can also click the Cancel Appointment action to cancel individual appointments.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164798e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164798e66 ">To edit Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164798e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

If an appointment was booked along with other appointments in a multi-step process, the scheduler can view the overall context and modify subsequent appointments in the series.

If you use Salesforce Scheduler, make sure the Service Appointment page doesn’t include the Modify Service Appointment action. This Salesforce Scheduler action isn’t compatible with the Modify Appointment action for Intelligent Appointment Management. To remove Salesforce Scheduler's Modify Appointment action, go to the Service Appointment object and select the Service Appointment Layout. Then, in the Salesforce Mobile and Lightning Experience Actions section, click override the predefined actions and drag the Modify Appointment action back to the Mobile &Lightning Actions section in the palette.

1. Open a page with the Intelligent Appointment Management component, such as a person account, clinical service request, or task page. Click the Setup icon, and then select **Edit page**.
2. Click the tab used for appointment scheduling, and then click the Healthcare Appointment Scheduler component.
3. Select **Show appointments list**. The component shows the Appointments List tab.
4. Save your changes.