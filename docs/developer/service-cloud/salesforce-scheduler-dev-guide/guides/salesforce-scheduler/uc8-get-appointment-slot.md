---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 268a1428bff14a427452f638883374f3c08d14900d7d22f7fdaef29972993416
title: Get Appointment Time Slots
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/uc8-get-appointment-slot.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc8-get-appointment-slot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0e02bda43b2f709b47b4d2fcc58bdab874324220027c702e9f1e0821b784af9
products:
  - Scheduler
---

# Get Appointment Time Slots

A time slot is a period in a day when an appointment can be scheduled. Use the `available-territory-slots` Connect API to fetch the consolidated availability of each service resource within the selected territory.

1.  Create a page in your app where you can show the available time slots based on the work type group and service territory.

2.  Make a POST request on the `available-territory-slots` Connect API by passing the required `workType` and `territoryIds` parameters.

3.  Restrict the number of service resources returned by the request by passing a finite, integer value to the `resourceLimit​ApptDistribution` parameter.

    When appointment distribution is enabled, Salesforce Scheduler fetches and shows a list of appointment time slots based on the resource utilisation calculation frequency: monthly, parameter-based, or weekly. The Salesforce Scheduler uses the service resources’ utilization score for a specific period to suggest time slots for the least occupied resources. For more information, see [How Appointment Distribution Works](https://help.salesforce.com/s/articleView?id=platform.ls_how_appt_distribution_works.htm&type=5).

    In the custom app, you can hard code most of the parameters, including `territoryIds` and `resourceLimit​ApptDistribution`. Set the `territoryIds` parameter to the ID of the new virtual territory that you created in the beginning of this procedure. If the new territory is assigned to multiple work types, you can let your end user select a value for `workType`

4.  Parse the JSON response, and show only the available time slots on the page so that users can select a time slot for their appointment. To ensure privacy, don’t show the service resources.

    Here’s how a page showing the available time slots can look.

    ![A representation of the Select Service Appointment Time screen.](https://developer.salesforce.com/media/salesforce-scheduler-dev-guide/screen_service_appointment_time.png)

5.  Write custom code to select the least utilized resource or to randomly select a service resource for the appointment based on the time slot that the user selects.

    This sample code automatically selects the least utilized resource from the list available for the selected time slot.

    ```nolang
    var serviceResourceId=resources[0]
    ```

    This sample code automatically selects a service resource and stores it in `serviceResourceId`. Pass the list of service resources available for the selected time slot in `resources`.

    ```nolang
    var index = Math.floor(Math.random() * Math.floor(resources.length)); 
    var serviceResourceId=resources[index]
    ```



## Example

**Resource URI**

```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X/connect/scheduling/available-territory-slots
```

Where `YOUR_INSTANCE` is a variable.

**For an Existing User (Account)**

To consider an existing user’s preferred visiting hours, pass `accountId` in the input request body.

You can also specify the `startTime` and `endTime` parameters with the request.

The preference is enforced when the [Enforce Account's Visiting Hours policy rule](https://help.salesforce.com/articleView?id=platform.ls_scheduling_policies.htm&type=5) is enabled.

Sample Request

```nolang

{
    "accountId" : "001B000001McLhMIAV",
    "workType" :  {
        "id": "0VS2x000000PVu5GAG"
      },
    "resourceLimit​ApptDistribution" : 10,
    "territoryIds" : [
       "0Hh2w000000XmoXCAS"
    ]
 }
```

Sample Response

The API returns the available time slots and service resources based on resource utilization. The response returns only 10 least consumed resources, as specified by the `resourceLimit​ApptDistribution` parameter.

**note:** Setting a maximum number of resources you want to show for scheduling makes it possible to optimise performance for large territories, such as virtual or tele scenarios.

```nolang
{
    "result" : {
       "territorySlots" : [ {
       "slots" : [ {
         "endTime" : "2021-05-24T17:00:00.000Z",
         "resources" : [ "0HnB0000000LVbfKAG", "0HnB0000000TavDKAS", "0HnB0000000Tav3KAC", "0HnB0000000TauyKAC", "0HnB0000000TavMQAS" ],
         "startTime" : "2021-05-24T16:00:00.000Z"
       }, {
         "endTime" : "2021-05-24T17:30:00.000Z",
         "resources" : [ "0HnB0000000Tav3KAC", "0HnB0000000TaozKAL", "0HnB0000000TavMQAS", "0HnB0000000TaiOKCS", "0HnB0000000TacOLCM" ],
         "startTime" : "2021-05-24T16:30:00.000Z"
       }, {
         "endTime" : "2021-05-24T18:00:00.000Z",
         "resources" : [ "0HnB0000000Tav3KAC", "0HnB0000000TauyKAC", "0HnB0000000LVgfKBG", "0HnB0000000TayMQQS", "0HnB0000000TacOLCM" ],
         "startTime" : "2021-05-24T17:00:00.000Z"
       }, {
         "endTime" : "2021-05-24T18:30:00.000Z",
         "resources" : [ "0HnB0000000Tav3KAC", "0HnB0000000TauyKAC", "0HnB0000000LVgfKBG", "0HnB0000000TayMQQS", "0HnB0000000TacOLCM" ],
         "startTime" : "2021-05-24T17:30:00.000Z"
       }, {
         "endTime" : "2021-05-24T19:00:00.000Z",
         "resources" : [ "0HnB0000000LVbfKAG", "0HnB0000000TavDKAS", "0HnB0000000Tav3KAC", "0HnB0000000TauyKAC", "0HnB0000000TavMQAS" ],
         "startTime" : "2021-05-24T18:00:00.000Z"
       }, {
         "endTime" : "2021-05-24T19:30:00.000Z",
         "resources" : [ "0HnB0000000LVbfKAG", "0HnB0000000TavDKAS", "0HnB0000000Tav3KAC", "0HnB0000000TauyKAC", "0HnB0000000TavMQAS" ],
         "startTime" : "2021-05-24T18:30:00.000Z"
       }, {
         "endTime" : "2021-05-24T20:00:00.000Z",
         "resources" : [ "0HnB0000000LVbfKAG", "0HnB0000000TavDKAS", "0HnB0000000Tav3KAC", "0HnB0000000TauyKAC", "0HnB0000000TavMQAS" ],
         "startTime" : "2021-05-24T19:00:00.000Z"
       }],
       "territoryId" : "0Hh2w000000XmoXCAS"
       } ]
    }
 }
```

**For a Guest User (Lead)**

Sample Request

```nolang

{
    "workType" :  {
        "id": "0VS2x000000PVu5GAG"
      },
    "resourceLimit​ApptDistribution" : 10,
    "territoryIds" : [
       "0Hh2w000000XmoXCAS"
    ]
 }
```

Sample Response

The API returns the available time slots and service resources based on resource utilization. The response returns only 10 least consumed resources, as specified by the `resourceLimit​ApptDistribution` parameter.

**note:** Setting a maximum number of resources you want to show for scheduling makes it possible to optimise performance for large territories, such as virtual or tele scenarios.

```nolang
{
    "result" : {
       "territorySlots" : [ {
       "slots" : [ {
         "endTime" : "2021-05-24T17:00:00.000Z",
         "resources" : [ "0HnB0000000LVbfKAG", "0HnB0000000TavDKAS", "0HnB0000000Tav3KAC", "0HnB0000000TauyKAC", "0HnB0000000TavMQAS" ],
         "startTime" : "2021-05-24T16:00:00.000Z"
       }, {
         "endTime" : "2021-05-24T17:30:00.000Z",
         "resources" : [ "0HnB0000000Tav3KAC", "0HnB0000000TaozKAL", "0HnB0000000TavMQAS", "0HnB0000000TaiOKCS", "0HnB0000000TacOLCM" ],
         "startTime" : "2021-05-24T16:30:00.000Z"
       }, {
         "endTime" : "2021-05-24T18:00:00.000Z",
         "resources" : [ "0HnB0000000Tav3KAC", "0HnB0000000TauyKAC", "0HnB0000000LVgfKBG", "0HnB0000000TayMQQS", "0HnB0000000TacOLCM" ],
         "startTime" : "2021-05-24T17:00:00.000Z"
       }, {
         "endTime" : "2021-05-24T18:30:00.000Z",
         "resources" : [ "0HnB0000000Tav3KAC", "0HnB0000000TauyKAC", "0HnB0000000LVgfKBG", "0HnB0000000TayMQQS", "0HnB0000000TacOLCM" ],
         "startTime" : "2021-05-24T17:30:00.000Z"
       }, {
         "endTime" : "2021-05-24T19:00:00.000Z",
         "resources" : [ "0HnB0000000LVbfKAG", "0HnB0000000TavDKAS", "0HnB0000000Tav3KAC", "0HnB0000000TauyKAC", "0HnB0000000TavMQAS" ],
         "startTime" : "2021-05-24T18:00:00.000Z"
       }, {
         "endTime" : "2021-05-24T19:30:00.000Z",
         "resources" : [ "0HnB0000000LVbfKAG", "0HnB0000000TavDKAS", "0HnB0000000Tav3KAC", "0HnB0000000TauyKAC", "0HnB0000000TavMQAS" ],
         "startTime" : "2021-05-24T18:30:00.000Z"
       }, {
         "endTime" : "2021-05-24T20:00:00.000Z",
         "resources" : [ "0HnB0000000LVbfKAG", "0HnB0000000TavDKAS", "0HnB0000000Tav3KAC", "0HnB0000000TauyKAC", "0HnB0000000TavMQAS" ],
         "startTime" : "2021-05-24T19:00:00.000Z"
       }],
       "territoryId" : "0Hh2w000000XmoXCAS"
       } ]
    }
 }
```

On the next page, you can show the appointment details for the user to review and create the appointment.

