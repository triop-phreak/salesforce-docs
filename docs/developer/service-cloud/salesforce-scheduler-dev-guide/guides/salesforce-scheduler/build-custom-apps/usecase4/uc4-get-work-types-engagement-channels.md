---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dae112226c84ad05d1f4220d70ef38e3e4332956b49864c90437ec9903a32e1c
title: Change Engagement Channel Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/build-custom-apps/usecase4/uc4-get-work-types-engagement-channels.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc4-get-work-types-engagement-channels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de5338db8b58a7efcc229af257b967107c5394085e6824ff53c3524e93d107f8
products:
  - Scheduler
---

# Change Engagement Channel Type

An engagement channel is a medium, such as Phone, Video, and In Person that service resources use to meet customers.

Before using engagement channels for scheduling appointments:

-   Enable engagement channels in the Salesforce Scheduler Settings of your instance. See [ Enable the Scheduling Appointments Using Engagement Channels Setting](https://help.salesforce.com/s/articleView?id=platform.ls_enable_schedule_appnt_using_engage_channels_setting.htm&type=5).
-   Set up engagement channels, including setting the required access and creating engagement channels. See [Engagement Channels](https://help.salesforce.com/s/articleView?id=platform.ls_engagement_channels.htm&type=5).
-   Create the Shift Engagement Channel and Engagement Channel Work Type records for the applicable shifts.
-   Define Shift Rules in the scheduling policy. See [Define Shift Rules in Scheduling Policy](https://help.salesforce.com/s/articleView?id=platform.ls_use_shifts_to_determine_time_slots.htm&type=5).

1.  Make a `GET` request to the [`engagement-channel-types`](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_engagement_channel_types.htm) API by passing the required `workTypeId` or `workTypeGroupId` parameter.

    **Sample Request**

    This sample API call uses the work type record representing the service territory to filter the engagement channel types.

    ```nolang
    https://yourInstance.salesforce.com/services/data/v68.0/​connect/scheduling/engagement-channel-types?workTypeIds=08qS70000004DQsIAM
    ```

    **Sample Response**

    The request returns the engagement channel types.

    ```nolang
    {
      "result" : {
        "engagementChannelTypes" : [ {
          "contactPointType" : "InPerson",
          "id" : "0eFS70000004CG5MAM",
          "name" : "EngagementChannel1",
          "workTypeGroupIds" : [ ],
          "workTypeIds" : [ "08qS70000004DQsIAM" ]
        }, {
          "contactPointType" : "Video",
          "id" : "0eFS70000004CGFMA2",
          "name" : "EngagementChannel3",
          "workTypeGroupIds" : [ ],
          "workTypeIds" : [ "08qS70000004DQsIAM" ]
        } ]
      }
    }
    ```

2.  Parse the JSON response, and show the engagement channel types on the page. Your users can select a engagement channel type for the appointment from the page.

3.  Make a GET request to the [`getAppointmentSlots`](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/requests_ls_getappointmentslots.htm) REST API to see if the appointment's original time slot is still available for the changed engagement channel type. Otherwise, show the available time slots for the selected engagement channel and allow your users to select a time slot. See [Change Appointment Time](https://developer.salesforce.com/docs/service/uc4-get-appointment-slots.md).


