---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1216e0f137b9ca970fc4ef0b3b46ed29c50395696f26c61fd2fba934cda9ad45
title: Create a Concurrent Appointment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/usecase6-create-concurrent-scheduling.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase6-create-concurrent-scheduling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f1a49e4fa48a2b5f0de4290b8ca8da308fe4aeded3c89b3824fd5bc7bcc271c
products:
  - Scheduler
---

# Create a Concurrent Appointment

This use case explains how to build a concurrent appointment scheduling application using Salesforce Scheduler APIs.

Let’s think of a situation where you need to schedule multiple appointments within the same time slot. For example, a doctor’s office can let several patients book a Monday 1:00 PM to 3:00 PM appointment. So what can you do in this “case”?

Salesforce Scheduler can help you in this “case”. Let’s drill down on what all we need to accomplish this.

Salesforce Scheduler provides you with the concurrent scheduling feature that makes it easy to schedule multiple service appointments in the same time slot. An event is created for each service appointment.

**note:** A concurrent time slot can have a minimum of 2 and a maximum of 1000 appointments.

These steps provide a high-level overview of how you can build a concurrent scheduling app, which is explained in detail in the following sections.

![A representation of the create concurrent scheduling flow.](https://developer.salesforce.com/media/salesforce-scheduler-dev-guide/flow_create_concurrent_scheduling.png)

Before you can use the scheduler developer resources to build the concurrent scheduling app, set up Salesforce Scheduler for your organization. For more information, see [Set Up Salesforce Scheduler](https://help.salesforce.com/articleView?id=platform.ls_set_up.htm&type=5).

-   **[Enable and Configure Concurrent Scheduling](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc6-considerations-for-concurrent-appointment.md)**  


    You must enable concurrent scheduling to let users schedule multiple service appointments in the same time slot. Also, there are some things to keep in mind when you implement concurrent scheduling.

-   **[Assign Concurrent Operating Hours to Service Territory Members](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc6-assign-operating-hours-to-stm.md)**  


    Concurrent time slots are applicable only to service territory members. Assign operating hours to a service territory member using the Operating Hours field on the respective record page.

-   **[Authenticate with a Connected App](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc6-scheduler-api-auth.md)**  


    The first step in an API-based integration is to connect to Salesforce and get an access token using OAuth. OAuth access token authentication is the most secure way to authenticate SOAP and REST API calls.

-   **[Get Work Type Groups](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc6-get-work-type-groups.md)**  


    After authentication, you need to show the work type groups for the user to select. A work type group represents a general appointment category or topic, such as a home loan or investment.

-   **[Get Service Territories](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc6-get-service-territories.md)**  


    Get a service territory based on the work type group that is selected in the previous step. A service territory represents a branch or office location where your service resources (appointment attendees) operate from or meet customers.

-   **[Get Work Types](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc6-get-work-types.md)**  


    Get the correct work type record that represents the work type group and service territory that are selected in the previous step.

-   **[Get Appointment Candidates](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc6-get-appointment-candidates.md)**  


    Get a list of service resources based on the work type group or work type, and service territory that are selected in the previous step. A service resource represents an employee from your organization, such as a loan officer, investment advisor, doctor, nurse practitioner, or retail store specialist, who attends appointments with clients.

-   **[Create Service Appointments](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc6-create-single-resource-appointment.md)**  


    The last step in the concurrent scheduling application is to show the service appointment details for the user to review and create the appointment. A service appointment represents an appointment booked through Salesforce Scheduler.


