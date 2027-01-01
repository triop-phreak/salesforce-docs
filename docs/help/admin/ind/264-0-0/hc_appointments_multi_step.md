---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f40192ce155a5842675bb4c89aaceaff5aa9b604b05d9a7a8983744db2e11c1
title: Schedule a Series of Related Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_appointments_multi_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_appointments_multi_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c948ea7da63af5395e42965de1a16587090d3c3f6e061a2572915dbbc0bcbc6
description: Book a series of related appointments at once. Select a template that specifies the types of appointments to book in a series, in the right order, at the right time intervals. Then walk through the steps to book each of the appointments and confirm the availability of appointment slots each step of the way. You can skip appointments that you don’t want to schedule yet, and act promptly when notifications alert you to scheduling issues.
products:
  - Health
release: "264"
---
# Schedule a Series of Related Appointments

Book a series of related appointments at once. Select a template that specifies the types of appointments to book in a series, in the right order, at the right time intervals. Then walk through the steps to book each of the appointments and confirm the availability of appointment slots each step of the way. You can skip appointments that you don’t want to schedule yet, and act promptly when notifications alert you to scheduling issues.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59709e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59709e66 ">To schedule appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59709e66 ">Health Cloud Appointment Management</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59709e66 ">To use the home page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59709e66 ">
              <p>Omnistudio User permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Omnistudio Admin permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

Depending on your org's configuration, you can book providers, assets, or both.

1. From the patient’s account page or a clinical service request page, open the Appointment Management console.
2. If your console shows an appointment list, click **Schedule Appointments**.
3. Click **Start Multi-Step Scheduling**.
4. Select a work procedure. A work procedure stores information about an overall process that involves several appointments, for example pre-surgical appointments or a vaccination series.
    
    The work procedure preview shows the appointments to schedule.
5. Select a patient and click **Next**.
6. To book multiple resources, for Scheduling Mode, select **Multi-Resource Appointment**. Or click **Add Resources** on a search result.
    
    If your org is configured for provider and asset scheduling, select which resource to schedule the appointment with.
7. Gather the patient’s preferences for day, time, time zone, distance, and provider or asset for this appointment.
8. To narrow the list of available appointment slots, apply filters.
9. Select a time and click **Next** or click **Skip Slot Selection** to proceed without scheduling this appointment. Repeat this step for each appointment in the series.
10. After the last appointment in the series, review the appointment details.
    
    To add non-bookable assets such as a wheelchair or cane to an appointment, select **Add Assets**. Then look up and select up to five assets.
    
    Add extra details in the **Comments** field.
11. Click **Confirm**.

#### See Also

- [Schedule an Appointment with Multiple Resources](https://help.salesforce.com/s/articleView?id=ind.hc_appointments_multi_resource.htm&release=264.0.0&type=5 "Ensure that all relevant resources are available for patient appointments. Use the Multi-Resource Appointment option on the Appointment Management console to schedule an appointment with two providers or with a single provider and a single asset. Find the common open time slots for selected providers, clinics, rooms, equipment, or other assets. Designate provider attendance as mandatory or optional, and conveniently book all the resources at the same time.")