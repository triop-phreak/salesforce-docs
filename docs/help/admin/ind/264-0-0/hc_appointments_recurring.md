---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02bb562d11c641242c8e94017506f5740d1e01e47fe65d71e45cefd673ae4caa
title: Schedule a Recurring Appointment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_appointments_recurring.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_appointments_recurring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36bcea63848950317ac5a2274a0a1a7538f52e988915c9131250b251e4c5714b
description: Create a series of ongoing appointments at a specified frequency. For example, schedule physical therapy, mental health counseling, or chronic disease management appointments that occur every Wednesday for 12 weeks. Set the number of appointment occurrences and adjust individual occurrences before booking the appointment series. Modify or cancel an occurrence later, or cancel the entire series if needed.
products:
  - Health
release: "264"
---
# Schedule a Recurring Appointment

Create a series of ongoing appointments at a specified frequency. For example, schedule physical therapy, mental health counseling, or chronic disease management appointments that occur every Wednesday for 12 weeks. Set the number of appointment occurrences and adjust individual occurrences before booking the appointment series. Modify or cancel an occurrence later, or cancel the entire series if needed.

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
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112866e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112866e68 ">To schedule appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112866e68 ">Health Cloud Appointment Management</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112866e68 ">To use the home page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112866e68 ">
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
3. Click **Start Recurring Scheduling**.
4. Select a visit type.
5. If your org is configured for provider and asset scheduling, select which resource to schedule the appointment with.
6. Gather the patient’s preferences for the engagement channel, start date, time, time zone, distance, and provider or asset for this appointment.
7. Specify the frequency of the appointments and an end date or number of occurrences to schedule. Then click **Set Recurrence**.
    
    The calendar highlights suggested visit times based on the patient preferences. If the usual time slot is unavailable on a certain day, the calendar alerts you by highlighting an alternative time slot in a contrasting color.
    
    To change the time slot for an appointment, drag it to an available time slot on the same day.
    
    To skip an appointment, click it and select **Skip Occurrence**. To add a skipped appointment back to the series, click it and deselect **Skip Occurrence**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip To set a recurrence that repeats every 2 months or more on a specific date, select the first preferred occurrence as your start date. For example, if a patient wants an appointment on the first of the month every 3 months, select the first of the next month as the start date. Otherwise your first scheduled appointment is 3 months from the start date.
8. To view subsequent appointment occurrences, click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If preferred time slots aren’t available for appointment occurrences on the next page, suggested appointment times don’t necessarily match patient preferences.
9. Click **Create Appointment**.
10. Review the recurring appointment details.
    
    To add non-bookable assets such as a wheelchair or cane to an appointment, select **Add Assets**. Then look up and select up to five assets.
    
    Add extra details in the Comments field.
11. Confirm your changes.