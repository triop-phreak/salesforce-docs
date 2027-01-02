---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49b6c1b50f3cf5bb6726314506171d7010001bde48938bdf33fbef345f352a5a
title: Book Concurrent Appointments with Dummy Resource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/build-custom-apps/usecase11/uc11-create-appts-with-dummy-resources.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-create-appts-with-dummy-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22ffa16b3e091a0f7af00771f73b559b659b0aa74b6436f902ab90b278cb73eb
products:
  - Scheduler
---

# Book Concurrent Appointments with Dummy Resource

Use the concurrent scheduling feature of Salesforce Scheduler to easily schedule multiple service appointments in the same time slot. An event is created for each service appointment. Create concurrent appointments by using the dummy resource for the various time slots available for the day.

**note:** A concurrent time slot can have 2 to 1,000 appointments.

Here’s a high-level overview of how to build a concurrent scheduling app.

![A representation of the create concurrent scheduling flow.](https://developer.salesforce.com/media/salesforce-scheduler-dev-guide/flow_create_concurrent_scheduling.png)

-   **[Get Work Type Groups](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-get-work-type-groups.md)**  


    A work type group represents a general appointment category or topic, such as a home loan or investment. Show your users your work type groupson the landing page of your app by retrieving the list of work type groups from your Salesforce instance. Your users can select a work type group from the list while booking appointments.

-   **[Get Service Territories](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-get-service-territories.md)**  


    A service territory represents a branch or office location where your service resources (appointment attendees) operate from or meet customers. Show your users your available service territorieson the next page on your website by retrieving a list of active service territories from your Salesforce instance. Your users can search for service territories based on user-entered name, city, postal code, or state. Users can also view the distance between two locations, such as between a service territory and the user's current location.

-   **[Get Dummy Service Resource](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-get-appointment-candidates.md)**  


    Show your users the dummy resource and its availability based on the selected work type group and service territory.

-   **[Create Service Appointments](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-create-service-appointment.md)**  


    Show your users the details of a service appointment—an appointment booked through Salesforce Scheduler—so that users can review and create the appointment.


