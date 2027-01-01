---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da515bb5176b6335e84fbd43126e1d01ffd1b3fb6cd43fda6504e04d75ee30f8
title: Set Up Operating Hours in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_configure_schedulerset_up_operating_hours_and_holidays_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_configure_schedulerset_up_operating_hours_and_holidays_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03a57b5523d2d5b67dc856ba79659bc575d5d35c99e19808fcdfeb8195e4004f
description: Operating hours help identify the availability of a resource for a work type in a service territory. Define time slots for service territories, work types, and service territory members to ensure the right resource availability for an appointment. You can also link holidays to the service territories to avoid bookings on days when the service territory isn’t operational. For example, set up operating hours for the San Francisco Dealer Showroom service territory and link July 4 as a holiday. Define time slots for each weekday such as 8 AM to 6 PM.
products:
  - Automotive
release: "264"
---
# Set Up Operating Hours in Automotive Cloud

Operating hours help identify the availability of a resource for a work type in a service territory. Define time slots for service territories, work types, and service territory members to ensure the right resource availability for an appointment. You can also link holidays to the service territories to avoid bookings on days when the service territory isn’t operational. For example, set up operating hours for the San Francisco Dealer Showroom service territory and link July 4 as a holiday. Define time slots for each weekday such as 8 AM to 6 PM.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18836e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18836e63 ">To create Operating Hours:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18836e63 ">Create access on Operating Hours</td>

          </tr>
        </tbody>
      </table>

When you set up operating hours for a service territory, all service resources that are assigned as members of the territory inherit the operating hours. But, you can also set up operating hours for a specific service territory member. For example, some of the service technicians in the San Francisco Dealer Showroom aren’t available on Tuesdays and Thursdays. Additionally, you can set up operating hours for a specific work type to indicate that a particular type of job is performed during selected hours at a particular location. For example, the accessories fitment for vehicles task isn’t performed at the San Francisco Dealer Showroom before 10 AM.

1. In the Salesforce Scheduler Setup app, on the Operating Hours tab, click **New**.
2. Enter a name for the record.
3. Select a time zone.
4. On the Related tab of the Operating Hours record, click **New** on the Time Slots related list.
5. Select a day, start time, and end time for the time slot.
6. Add more rows as required.
7. Click **Save**.
8. On the Related tab of the Operating Hours record, click **New** on the Operating Hours Holidays related list.
9. For Holiday, search for and select a Holiday record the admin has set up.
10. Click **Save**.