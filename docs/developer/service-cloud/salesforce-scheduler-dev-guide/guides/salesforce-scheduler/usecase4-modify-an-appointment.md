---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2323f6e7ee6b9f8f8a630d1939191952b85a1e07ae71c69287d3ee0240708565
title: Modify a Service Appointment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/usecase4-modify-an-appointment.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase4-modify-an-appointment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 787e36415df8c81cea0dbf940425eb02221cff84dceab6e4bf558765fd0c3951
products:
  - Scheduler
---

# Modify a Service Appointment

Use Salesforce Scheduler APIs to modify a service appointment. This use case explains how you can change the engagement channel, service resource, time slot, or status of an existing appointment. However, you can also modify other details of the appointment in a similar fashion. For example, to change the service territory, use the `service-territories` Connect API.

This topic explains how you can modify an appointment using the custom application that you built for creating appointments.

**note:** For the procedure to be successful, ensure that each unavailable resource marks themselves as absent in Salesforce Scheduler. Otherwise, the API request to retrieve the list of service resources continues to include the resources that are currently unavailable or absent.

These steps provide a high-level overview of how you can let users choose a different engagement channel type, service resource, or time slot for an existing service appointment.

![A representation of the modify service appointment flow.](https://developer.salesforce.com/media/salesforce-scheduler-dev-guide/flow_modify_an_appointment.png)

1.  [Authenticate with a Connected App](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc4-scheduler-api-auth.md)  


    The OAuth access token authentication is the most secure way to authenticate SOAP and REST API calls. Before you use Salesforce Scheduler for API-based integration, authenticate the API calls using OAuth.

2.  [Get Service Appointments](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc4-get-service-appointments.md)  


    A service appointment represents an appointment booked through Salesforce Scheduler.

3.  [Get Service Appointment Details](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc4-get-service-appointment-details.md)  


    A service appointment represents an appointment booked through Salesforce Scheduler.

4.  [Change Appointment Details](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc4-change-appointment-details.md)  


    This section explains how you can show either the engagement channel types, service resources, or time slots page based on what the user chooses to change for the appointment.

5.  [Update Service Appointments](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc4-update-service-appointment.md)  


    Show your users the details of a service appointment—an appointment modified through Salesforce Scheduler—so that users can review and update the appointment.


