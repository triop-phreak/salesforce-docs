---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ba4842d7bd9feb9ec1b9fdc3cc2e710309069c2ff487fe9b20d3f34262239c0
title: Create a Single-Resource Appointment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/usecase1-create-single-resource-appointment.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase1-create-single-resource-appointment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93ebc6b9697ff5a1c6fb319bdfdfa874409e4d8d7e176ef3b64f0aad197ebc89
products:
  - Scheduler
---

# Create a Single-Resource Appointment

This use case explains how you can build a scheduling website to allow users to book service appointments with a single resource using Salesforce Scheduler APIs.

Before you can use the scheduler developer resources to build the app, set up Salesforce Scheduler for your organization. For more information, see [Set Up Salesforce Scheduler](https://help.salesforce.com/articleView?id=platform.ls_set_up.htm&type=5).

Here are the high level steps building an external web site by using the Salesforce Scheduler APIs, which are outlined in detail later.

![A representation of the create service appointment flow.](https://developer.salesforce.com/media/salesforce-scheduler-dev-guide/flow_create_service_appointment.png)

1.  [Authenticate with a Connected App](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc1-scheduler-api-auth.md)  


    The OAuth access token authentication is the most secure way to authenticate SOAP and REST API calls. Before you use Salesforce Scheduler for API-based integration, authenticate the API calls using OAuth.

2.  [Get Work Type Groups](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc1-get-work-type-group.md)  


    A work type group represents a general appointment category or topic, such as a home loan or investment. Show your users your work type groups on the landing page by retrieving the list of work type groups from your Salesforce instance. Your users can select a work type group from the list while booking appointments.

3.  [Get Engagement Channels](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/build-custom-apps/usecase1/uc1-get-channel-types.md)  


    An engagement channel is a medium, such as Phone, Video, and In Person that service resources use to meet customers.

4.  [Get Service Territories](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc1-get-service-territory.md)  


    A service territory represents a branch or office location where your service resources (appointment attendees) operate from or meet customers. Show your users your available service territories on the next page on your website by retrieving a list of active service territories from your Salesforce instance. Your users can search for service territories based on user-entered name, city, postal code, or state. Users can also view the distance between two locations, such as between a service territory and the user's current location.

5.  [Get Service Resources](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc1-get-appointment-candidates.md)  


    A service resource represents an employee from your organization, such as a loan officer, investment advisor, doctor, nurse practitioner, or retail store specialist, who attends appointments with clients.

6.  [Create Service Appointments](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc1-create-single-resource-appointment.md)  


    Show your users the details of a service appointment—an appointment booked through Salesforce Scheduler—so that users can review and create the appointment.


