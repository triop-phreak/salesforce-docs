---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8990762eb0deb8e673527bfdab1ea6227c21afcdb59be84e4c80cd8e8343f0e7
title: Schedule Anonymous Appointments with Appointment Distribution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/usecase8-create-appointment-with-apptdistribution.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase8-create-appointment-with-apptdistribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bdcb460981ddc655bc066f7736a2e90fb26137412e1fee2682540d0cd31af96
products:
  - Scheduler
---

# Schedule Anonymous Appointments with Appointment Distribution

Build a scheduling app by using Salesforce Scheduler APIs to book anonymous service appointments via phone calls and video conferences within a large, virtual service territory. For territories with too many associated resources, use Appointment Distribution to show only the least consumed resources.

## Before you begin:

Before building the app, set up Salesforce Scheduler for your org. For more information, see [Set Up Salesforce Scheduler](https://help.salesforce.com/articleView?id=platform.ls_set_up.htm&type=5).

Appointment distribution helps to maintain balance and avoid situations where one resource is overloaded with all the meetings while others' calendars remain free.

## About this task:

Here’s a high-level overview of how to create an app to schedule anonymous appointments.

![A representation of the create service appointment flow.](https://developer.salesforce.com/media/salesforce-scheduler-dev-guide/flow_create_appdist_anonymous_booking.png)

For more information on modifying Appointment Distribution, see *Modify an Anonymous Appointment*.

1.  [Create a Service Territory](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc8-create-new-territory.md)  


    Create a large, virtual service territory using Salesforce Scheduler and add service resources. Set the new territory as the secondary territory for service resources. You can assign a relatively large number of service resources to the territory. Use the territory exclusively for virtual appointments via phone calls and video conferences.

2.  [Assign Service Territory to Work Types](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc8-assign-worktype.md)  


    To use the new virtual service territory, assign the territory to work types in Salesforce Scheduler.

3.  [Assign Service Resources](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc8-assign-resources.md)  


    To choose appointment candidates from the new virtual service territory, assign service resources to the territory in Salesforce Scheduler. Set this new territory as the secondary territory for each service resource.

4.  [Enable Appointment Distribution](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc8-enable-appointment-distribution.md)  


    Make resource selection for territories with relatively large numbers of resources easier by setting Appointment Distribution to show only a short list of least-consumed resources from your resource pool.

5.  [Authenticate API Calls with Salesforce Scheduler APIs](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc8-scheduler-api-auth.md)  


    Use OAuth—the most secure SOAP and REST API call authentication method—to get an access token.

6.  [Get Appointment Time Slots](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc8-get-appointment-slot.md)  


    A time slot is a period in a day when an appointment can be scheduled. Use the `available-territory-slots` Connect API to fetch the consolidated availability of each service resource within the selected territory.

7.  [Create Service Appointments](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc8-create-anonymous-appointment.md)  


    A service appointment represents an appointment booked through Salesforce Scheduler. To create an appointment, make a POST request on the `service-appointments` Connect API.


