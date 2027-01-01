---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d548b14e9e84f3f193ae8f36fe273c0b1e1444638c98b300ac24045ec6a4227b
title: Manage Time Zones During Patient Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_time_zone_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_time_zone_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a20dad6749c857830163a70b5a1e7b593b853566b9d5a733ffa87b584a61448
description: The appointment scheduling pages include a Time Zone setting that shows the logged in user’s time zone by default. Schedulers can use this setting to select the patient's time zone instead of their own time zone. This makes it easier for schedulers to coordinate with patients and helps the patients to avoid missed appointments due to time zone confusion or errors. Schedulers can select the patient’s time zone during the initial booking and they can select a different time zone if the patient requests changes later.
products:
  - Health
release: "264"
---
# Manage Time Zones During Patient Scheduling

The appointment scheduling pages include a Time Zone setting that shows the logged in user’s time zone by default. Schedulers can use this setting to select the patient's time zone instead of their own time zone. This makes it easier for schedulers to coordinate with patients and helps the patients to avoid missed appointments due to time zone confusion or errors. Schedulers can select the patient’s time zone during the initial booking and they can select a different time zone if the patient requests changes later.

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
    </table>

Example: A patient who is based in the Pacific Standard Time (PST) time zone calls to make an appointment. The scheduler is based in the Eastern Standard Time (EST) time zone. As the appointment times reflect the logged in user’s time zone by default, the scheduler sees appointment times in EST. To show appointment times in PST, the scheduler uses the Time Zone setting to select the patient’s time zone.

The Time Zone setting is visible in default profiles for all appointment-scheduling types, such as single-resource appointments, multiresource appointments, recurring appointments, and multistep appointments. This setting is available with Salesforce Scheduler and EHR Scheduling.

To make the setting visible in custom profiles, go to the profile's object settings, select **Service Appointments**, and then select **Read** and **Edit** access for the Time Zone field in the Field Permissions section.

The Intelligent Appointment Management component includes a **Show time zone** option, which is enabled by default. You can deselect the option if you want to hide the Time Zone setting.