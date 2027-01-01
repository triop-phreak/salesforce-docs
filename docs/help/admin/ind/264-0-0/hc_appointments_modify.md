---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: caed58a6793f4e27953725c5a817ff4ac5d61c1e9b4fbe4077ad47fe5c381679
title: Modify Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_appointments_modify.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_appointments_modify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58ee8f11ce3fc8e019d09b7817812ad0a706ad9b4e2da67774c375defcf54438
description: Accommodate patient and provider preferences and availability by modifying appointment details such as the date, time, provider, and asset. If an appointment was booked as part of a series of appointments, view the overall context and modify subsequent appointments in the series. Easily add or remove resources from existing multi-resource appointments.
products:
  - Health
release: "264"
---
# Modify Appointments

Accommodate patient and provider preferences and availability by modifying appointment details such as the date, time, provider, and asset. If an appointment was booked as part of a series of appointments, view the overall context and modify subsequent appointments in the series. Easily add or remove resources from existing multi-resource appointments.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89769e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89769e66 ">To modify appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89769e66 ">Health Cloud Appointment Management</td>

          </tr>
        </tbody>
      </table>

Depending on your org's configuration, you can book providers, assets, or both.

If your org uses Salesforce Scheduler as a back-end scheduling system, you can modify the primary or required resource for several service appointments at one time. See [Reassign Multiple Service Appointments](https://help.salesforce.com/s/articleView?id=platform.ls_reassign_multiple_service_appointments.htm&language=en_US).

1. From the patient’s account page or a clinical service request page, open the Appointment Management console.
2. Click **Appointment List**.
3. In the action menu for the appointment to modify, click **Modify Appointment**.
4. Check the scheduling mode and switch to **Multi-Resource Appointment** mode if needed.
    
    Switching to multi-resource scheduling mode prevents non-bookable assets such as a wheelchair or a cane from getting removed from the appointment. When you modify an appointment in single-resource scheduling mode, non-bookable assets reserved for the appointment are removed after you select a new time slot.
5. To add resources, click **Add Resources** on a search result.
    
    If your org is configured for provider and asset scheduling, select which resource to schedule the appointment with.
6. To narrow the list of available appointment slots, apply filters.
7. Select the patient’s time zone if it's different from your time zone.
8. Select a time.
9. If the appointment was booked as part of a series, click **Next** or click **Keep Slot Selection** to proceed without modifying this appointment. Repeat this step for each appointment in the series.
    
    For group appointments, you can only update attendees for the appointments being modified. If you skip an appointment without changing the time, you can’t update the attendees.If an appointment in the series has already occurred, it’s unavailable to modify.
10. Review the appointment details.
    
    To add non-bookable assets such as a wheelchair or cane to an appointment, select **Add Assets**. Then look up and select up to five assets.
    
    Add extra details in the **Comments** field.
11. Save or confirm your changes.

#### See Also

- [Schedule an Appointment with Multiple Resources](https://help.salesforce.com/s/articleView?id=ind.hc_appointments_multi_resource.htm&release=264.0.0&type=5 "Ensure that all relevant resources are available for patient appointments. Use the Multi-Resource Appointment option on the Appointment Management console to schedule an appointment with two providers or with a single provider and a single asset. Find the common open time slots for selected providers, clinics, rooms, equipment, or other assets. Designate provider attendance as mandatory or optional, and conveniently book all the resources at the same time.")