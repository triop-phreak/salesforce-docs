---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ea47df62099ccb23d2c7d6ac422812e7f4c5273a8a5f9b09a0ef1b79af640cf
title: Build Custom Appointment Booking Experiences Using Salesforce Scheduler APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/salesforce-scheduler-apis-use-cases.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/salesforce-scheduler-apis-use-cases.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2e0aa32d22df9763cdf1ef7e27f7cbbb156c3f6fba9e35971debc41e69f708b
products:
  - Scheduler
---

# Build Custom Appointment Booking Experiences Using Salesforce Scheduler APIs

This section demonstrates how to build a seamless appointment booking experience using our Salesforce Scheduler APIs. With these use cases, developers can learn how to build custom scheduling apps with the Salesforce Scheduler APIs.

The sample application currently shows an example implementation for simple appointment booking, automatic resource assignment, and anonymous appointment booking. It also shows an example of an appointment booking modification. These implementations help development teams understand how to use the APIs and begin their own journey of building amazing appointment booking experiences.

-   **[Schedule an Anonymous Appointment](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase2-create-anonymous-appointment.md)**  


    Build a scheduling application using Salesforce Scheduler APIs to book an anonymous appointment by assigning service resources automatically. Account users and guest users don’t always know the name of the service resource, and sometimes they don’t care which resource they’re assigned to. You can automatically assign a service resource based on the time slot that a user selects. To protect users’ privacy, you can also hide their names on the review appointment page.

-   **[Schedule Anonymous Appointments with Appointment Distribution](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase8-create-appointment-with-apptdistribution.md)**  


    Build a scheduling app by using Salesforce Scheduler APIs to book anonymous service appointments via phone calls and video conferences within a large, virtual service territory. For territories with too many associated resources, use Appointment Distribution to show only the least consumed resources.

-   **[Schedule Appointments by Selecting Location First](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase9-show-nearest-available-service-territories.md)**  


    This use case explains how you can build a scheduling app to have the service location selection first in your appointment scheduling experience using Salesforce Scheduler APIs.

-   **[Modify an Anonymous Appointment](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase5-modify-anonymous-booking.md)**  


    This use case explains how to change the service resource of an existing anonymous service appointment by using Salesforce Scheduler APIs.

-   **[Create a Single-Resource Appointment](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase1-create-single-resource-appointment.md)**  


    This use case explains how you can build a scheduling website to allow users to book service appointments with a single resource using Salesforce Scheduler APIs.

-   **[Modify a Service Appointment](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase4-modify-an-appointment.md)**  


    Use Salesforce Scheduler APIs to modify a service appointment. This use case explains how you can change the engagement channel, service resource, time slot, or status of an existing appointment. However, you can also modify other details of the appointment in a similar fashion. For example, to change the service territory, use the `service-territories` Connect API.

-   **[Create a Multi-Resource Appointment](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase3-create-multi-resource-appointment.md)**  


    Build a scheduling application using Salesforce Scheduler APIs to book a multi-resource service appointment. Multi-resource scheduling lets users create appointments that include more than one required service resource.

-   **[Modify a Multi-Resource Service Appointment](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase7-modify-multiresource-appointment.md)**  


    Use Salesforce Scheduler APIs to modify a multi-resource service appointment. This use case explains how you can change the secondary service resources or the time slot of an existing multi-resource appointment.

-   **[Create a Concurrent Appointment](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase6-create-concurrent-scheduling.md)**  


    This use case explains how to build a concurrent appointment scheduling application using Salesforce Scheduler APIs.

-   **[Schedule Appointments by Using Sharing Availability](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase10-create-appointments-using-sharing-availability.md)**  


    This use case describes how to create an external website by using the Salesforce Scheduler APIs that your users can use to book appointments using the invitation URL.

-   **[Schedule Appointments with a Dummy Resource and Reassign to Actual Resources](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/build-custom-apps/usecase11/uc11-schedule-appt-with-dummy-resource-and-reassign-to-actual-resource.md)**  


    Learn how to create concurrent appointments by using a dummy resource and to reassign the appointments to actual resources later in scenarios where appointments are scheduled before actual resources can be assigned. For example, a wealth management advisory desk that accepts 50 or more appointments for various time slots between 10:00 AM and 5:00 PM. The desk can reassign these appointments to the actual resources only two days before the appointment date. Or, a call center whose resources are assigned randomly in real time, but can schedule 50 appointments for various time slots in a day.


