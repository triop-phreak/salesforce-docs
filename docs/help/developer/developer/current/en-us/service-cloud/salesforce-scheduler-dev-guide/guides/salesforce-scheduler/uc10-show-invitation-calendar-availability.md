---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2faafe0ad61c33ced2a0efd6c764291e4f1bd873d5317fb1474cfdc1b9fde7c4
title: Show Calendar Availability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/uc10-show-invitation-calendar-availability.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc10-show-invitation-calendar-availability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05893009c0b1f932db7e44e0bb596c5ba996026e532452c17ecab0e01aea886e
products:
  - Scheduler
---

# Show Calendar Availability

A time slot is a period in a day when an appointment can be scheduled. Use the `getAppointmentSlots` API to retrieve the calendar availability of the service resources associated with the appointment invitation.

Before making an API request to retrieve the invitation time slots, create a page on your website that shows the calendar availability of the service resources associated with the appointment invitation. The calendar availability is determined by the service territory ID, the work type group ID, and the service resource IDs that you obtained previously.

**note:** Ensure that the calendar shows only the available time slots for the selected resource between the shared invitation start and end dates.

1.  To fetch the calendar availability for an appointment invitation, make a POST request on the [`getAppointmentSlots`](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/requests_ls_getappointmentslots.htm) REST API.

    **Resource URI**

    ```nolang
    https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X/scheduling/getAppointmentSlots
    ```

    Where `YOUR_INSTANCE` is a variable.

    **Sample Request**

    This sample calls the `getAppointmentSlots` API by passing the work type group ID, territory IDs, resource IDs, and invitation booking start and end dates.

    **note:** The `workTypeGroupId` field is required.

    ```nolang
    {
      "startTime": "2022-06-14T00:00:00.000Z",
      "endTime": "2022-06-30T00:00:00.000Z",
      "workTypeGroupId": "0VSx00000002Uh4GAE",
      "territoryIds": [
        "0Hhx00000002LzGCAU"
      ],
      "requiredResourceIds": [
        "0Hnx000000007d7CAA"
      ]
    }
    ```

    **Sample Response**

    The request returns the calendar availability for the service resources associated with the invitation.

    ```nolang
    {
      "timeSlots": [
        {
          "endTime": "2022-06-14T02:15:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-14T01:15:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-14T02:30:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-14T01:30:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-14T12:30:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-14T11:30:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-14T12:45:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-14T11:45:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-15T02:15:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-15T01:15:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-15T02:30:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-15T01:30:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-15T12:30:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-15T11:30:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-15T12:45:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-15T11:45:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-16T01:45:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-16T00:45:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-16T02:00:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-16T01:00:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-17T12:30:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-17T11:30:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-17T12:45:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-17T11:45:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-18T01:45:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-18T00:45:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-18T02:00:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-18T01:00:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-20T02:15:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-20T01:15:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-21T03:15:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-21T02:15:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-21T03:30:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-21T02:30:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-25T07:45:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-25T06:45:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-27T12:30:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-27T11:30:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-27T12:45:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-27T11:45:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-28T02:15:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-28T01:15:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-28T02:30:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-28T01:30:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-28T02:45:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-28T01:45:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-29T12:15:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-29T11:15:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-29T12:30:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-29T11:30:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        },
        {
          "endTime": "2022-06-29T12:45:00.000+0000",
          "remainingAppointments": 1,
          "startTime": "2022-06-29T11:45:00.000+0000",
          "territoryId": "0Hhx00000002LzGCAU"
        }
      ]
    }
    ```

2.  Parse the response and show the time slots on your relevant website page so that users can choose an appointment time.


Create another page on your website to show the appointment details for users to review and book a selected appointment.

