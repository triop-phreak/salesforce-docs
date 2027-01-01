---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5703114d42afbfb1500485298cf884b7316dda342aa01d08057cedb23acb2e93
title: Identify Missing Time Slots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_troubleshoot_unavailable_time_slots.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_troubleshoot_unavailable_time_slots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b40693cdb78c599a53f19b9437c2b7ffd9e389a349697afa81bdb976a51c6d7
description: While scheduling an appointment when you can’t find a specific time slot, you can look into the reason, such as the service resource is already booked or doesn’t have the required skills.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Identify Missing Time Slots

While scheduling an appointment when you can’t find a specific time slot, you can look into the reason, such as the service resource is already booked or doesn’t have the required skills.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33710e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33710e66 ">To run Troubleshooter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33710e66 ">System Admin profile</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Troubleshooter, and then select **Troubleshooter** under Salesforce Scheduler.
2. Select the user profile.
    - To identify missing time slots within an org, click **Admin**.
    - To identify missing time slots for an Experience Cloud user, click **Experience Cloud User**, and then select the Experience Cloud user.
3. Click **Next**.
4. Click **Time Slot Access**.
5. Enter the getAppointmentSlots REST API request body in JSON format.
    
    You can either build an API request or retrieve the getAppointmentSlots REST API request body ( [Retrieve the getAppointmentSlots API Payload for Troubleshooting](https://help.salesforce.com/s/articleView?id=platform.ls_retrieve_getappointmentslots_api_payload.htm&release=264.0.0&type=5 "To identify the reasons for unavailable time slots while scheduling an appointment, retrieve the value in the params parameter from the getAppointmentSlots request API payload.")).
6. Select a time zone for the API response, and click **Submit**.

The API Response field shows the available and unavailable time slots along with the respective reasons. The time slots are for the next 2 days starting from the value specified in the startTime parameter in the API request. To view different dates, change the startTime parameter value.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_example.png)

Example Sample API Response

```
{
  "territoryUnavailability": [],
  "timeSlots": [
    {
      "enddate": "2023-12-21T22:45:00.000",
      "territoryId": "0HhSB00000011Jp0AI",
      "startdate": "2023-12-21T16:45:00.000"
    },
    {
      "enddate": "2023-12-21T23:00:00.000",
      "territoryId": "0HhSB00000011Jp0AI",
      "startdate": "2023-12-21T17:00:00.000"
    },
    {
      "enddate": "2023-12-21T23:15:00.000",
      "territoryId": "0HhSB00000011Jp0AI",
      "startdate": "2023-12-21T17:15:00.000"
    },
    {
      "enddate": "2023-12-21T23:30:00.000",
      "territoryId": "0HhSB00000011Jp0AI",
      "startdate": "2023-12-21T17:30:00.000"
    },
    {
      "enddate": "2023-12-21T23:45:00.000",
      "territoryId": "0HhSB00000011Jp0AI",
      "startdate": "2023-12-21T17:45:00.000"
    }, 
  ],
  "availability": [
    {
      "reason": "STM_AVAILABILITIES_SHIFT",
      "resourceId": "0HnSB00000011A90AI",
      "territoryId": "0HhSB00000011Jp0AI",
      "startTime": "2023-12-21T16:30:00.000",
      "endTime": "2023-12-22T10:15:00.000"
    },
    {
      "reason": "STM_AVAILABILITIES_SHIFT",
      "resourceId": "0HnSB00000011V70AI",
      "territoryId": "0HhSB00000011Jp0AI",
      "startTime": "2023-12-21T16:30:00.000",
      "endTime": "2023-12-22T10:15:00.000"
    }
  ],
  "unavailability": [
    {
      "reason": "EXTERNAL_CALENDAR_EVENT",
      "startTime": "2023-12-01T11:15:00.000",
      "endTime": "2023-12-07T14:15:00.000"
    },
    {
      "reason": "EXTERNAL_CALENDAR_EVENT",
      "resourceId": "0HnSB00000011V70AI",
      "startTime": "2023-12-26T11:15:00.000",
      "endTime": "2023-12-28T14:15:00.000"
    },
    {
      "reason": "EXTERNAL_CALENDAR_EVENT",
      "resourceId": "0HnSB00000011A90AI",
      "startTime": "2023-12-26T12:15:00.000",
      "endTime": "2023-12-26T14:15:00.000"
    }
  ]
}
```

- **[Retrieve the getAppointmentSlots API Payload for Troubleshooting](https://help.salesforce.com/s/articleView?id=platform.ls_retrieve_getappointmentslots_api_payload.htm&release=264.0.0&type=5)**  
    To identify the reasons for unavailable time slots while scheduling an appointment, retrieve the value in the params parameter from the getAppointmentSlots request API payload.
- **[Reasons for Missing Time Slots](https://help.salesforce.com/s/articleView?id=platform.ls_troubleshooter_missing_timeslot_reasons.htm&release=264.0.0&type=5)**  
    The Salesforce Scheduler Troubleshooter identifies these reasons for missing time slots.