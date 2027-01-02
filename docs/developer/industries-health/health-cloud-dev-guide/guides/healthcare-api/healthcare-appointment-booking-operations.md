---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a6d3c500ceb526cf1709deac50d4d044260789e1dadac67bd8cc631c62b5ad3
title: Intelligent Appointment Management Operations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/healthcare-appointment-booking-operations.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/healthcare-appointment-booking-operations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bfe825a347a88ffaf3725e628ba5070e377768e07c66071c2f4e282a67ddb23
products:
  - Health
---

# Intelligent Appointment Management Operations

The available operations for Intelligent Appointment Management include finding available appointment time slots, determining the status of an appointment slot, creating an appointment, getting a scheduled appointment, and canceling an appointment.

These APIs calls out to an external system, while the [Appointment Management APIs](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_appointment_management_intro.htm) call into the system.

The URL for each operation is formed from two parts:

- `Protocol + Domain`

    - : This is defined in a Named Credential for appointment management.

      -   Create a named credential in Setup.
      -   The name of the credential must be `Appointment_Management`.
      -   Associate the named credential with Intelligent Appointment Management in Setup under Intelligent Appointment Management Configuration.

- `Path`

    - : For each operation this defines the URI path following the value obtained from the Named Credential.

      Each operation uses the default URI paths shown below. The default URI path for each operation can be overridden in Setup under **Intelligent Appointment Management URL Configuration**. If you override default URI paths with custom URIs, make corresponding changes in a custom Apex class that connects with your electronic health record (EHR) system’s middleware. Consistency between custom URI paths and custom Apex ensures that data from each endpoint is parsed as expected.

**note:** The comments in these JSON samples are for documentation purposes only and aren’t meant to be valid JSON.

-   **[Find Available Time Slots for an Appointment](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/healthcare-appointment-booking-operation-find-slots.md)**  


    When a call center agent wants to schedule an appointment, the first step is to find the available time slots for providers who match the patient’s needs. The call center agent gathers selection criteria and then initiates a search to obtain the available slots for providers who match the criteria.

-   **[Get Slot Status](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/healthcare-appointment-booking-operation-get-slot-status.md)**  

-   **[Create Appointment](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/healthcare-appointment-booking-operation-create-appointment.md)**  


    When the patient selects an available slot, the call center agent books the appointment, which triggers a `Get Slot Status` REST call to the EHR system.

-   **[Cancel Appointment](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/healthcare-appointment-booking-operation-cancel-appointment.md)**  


