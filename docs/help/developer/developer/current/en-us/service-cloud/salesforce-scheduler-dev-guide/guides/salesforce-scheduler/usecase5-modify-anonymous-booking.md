---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44ca06635ad9356020c3740e85b92c5f609ed68a23448f2a6616468c12df7782
title: Modify an Anonymous Appointment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/usecase5-modify-anonymous-booking.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/usecase5-modify-anonymous-booking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2465e6af9e23b0f5649611a0d78249e25baef38b5718db209322717b60443d7d
products:
  - Scheduler
---

# Modify an Anonymous Appointment

This use case explains how to change the service resource of an existing anonymous service appointment by using Salesforce Scheduler APIs.

Typically, anonymous appointments are scheduled when users who don't belong to your organization request for appointments. For example, a subscriber of your app requests for an appliance maintenance appointment from your service app. After a service appointment is scheduled by using the anonymous mechanism, the service resource for the appointment can mark themselves unavailable. In that scenario, as an administrator or an appointment orchestrator for your organization, ensure that you modify the anonymous service appointment and assign a different resource to the appointment.

**note:** For the procedure to be successful, ensure that each unavailable resource marks themselves as absent in Salesforce Scheduler. Otherwise, the API request to retrieve the list of service resources continues to include the resources that are currently unavailable or absent.

This flowchart provides an overview of the procedure:

![A representation of the flow to modify an anonymous service appointment when the associated resource is unavailable.](https://developer.salesforce.com/media/salesforce-scheduler-dev-guide/flow_modify_anonymous_booking.png)

1.  [Authenticate with a Connected App](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc5-scheduler-api-auth.md)  


    The first step in an API-based integration is to connect to Salesforce and get an access token by using OAuth. OAuth access token authentication is the most secure way to authenticate SOAP and REST API calls.

2.  [Get Service Appointments](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc5-get-service-appointments.md)  


    The `AssignedResource` object represents a service resource who is assigned to a service appointment in Salesforce Scheduler. Retrieve service appointment IDs of all scheduled appointments associated with specific resources by using the `query` request on the `AssignedResource` object.

3.  [Get Service Appointment Details](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc5-get-service-appointment-details.md)  


    A service appointment represents an appointment that’s booked via Salesforce Scheduler. Use a GET method to fetch the details of a service appointment record.

4.  [Get Available Resources](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc5-get-available-resources.md)  


    Retrieve the resources that are available for an anonymous appointment.

5.  [Update Service Appointments](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc5-update-anonymous-appoint.md)  


    A service appointment represents an appointment that is booked via Salesforce Scheduler. To update the appointment, run a PATCH request on the `service-appointments` Connect API.


