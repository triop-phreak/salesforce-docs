---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79fe722b238110007ebbade7877e9dbc55659d734cd992b1b33ab867d7a8072c
title: HealthCloudExt Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/apex-namespace-healthcloudext.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-namespace-healthcloudext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0492a10b7177a3d613db40751756583b1b5bcccbdf4b339724640278d697e597
products:
  - Health
---

# HealthCloudExt Namespace

The `HealthCloudExt` namespace provides an interface and classes for Health Cloud to integrate with a source electronic health records (EHR) system.

The `HealthCloudExt` namespace includes these classes and interfaces.

-   **[HealthCloudExt Namespace for Intelligent Appointment Management](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/apex-namespace-healthcloudext-appointment-management.md)**  


    The `HealthCloudExt` namespace provides an interface and classes for Health Cloud to integrate with a source electronic health records (EHR) system.

-   **[AppointmentBase Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/appointmentbase/apex-class-healthcloudext-appointmentbase.md#appointmentbase-class)**  


    An abstract base class that represents the care provider or the practitioner information.

-   **[AppointmentBookingInterop Interface](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/appointmentbookinginterop/apex-interface-healthcloudext-appointmentbookinginterop.md#appointmentbookinginterop-interface)**  


    Contains default Apex implementation for healthcare appointment availability and booking.

-   **[AppointmentBookingInteropFhirAdapter Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/appointmentbookinginteropfhiradapter/apex-class-healthcloudext-appointmentbookinginteropfhiradapter.md#appointmentbookinginteropfhiradapter-class)**  


    Represents the global class that implements the `AppointmentBookingInterop` interface.

-   **[AppointmentProvider Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/appointmentprovider/apex-class-healthcloudext-appointmentprovider.md#appointmentprovider-class)**  


    Represents additional information about the care provider and an appointment.

-   **[BookAppointmentRequest Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/bookappointmentrequest/apex-class-healthcloudext-bookappointmentrequest.md#bookappointmentrequest-class)**  


    Contains set of options to book a healthcare appointment.

-   **[BookAppointmentResponse Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/bookappointmentresponse/apex-class-healthcloudext-bookappointmentresponse.md#bookappointmentresponse-class)**  


    Represents the appointment booking details from the external scheduling system.

-   **[CancelAppointmentRequest Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/cancelappointmentrequest/apex-class-healthcloudext-cancelappointmentrequest.md#cancelappointmentrequest-class)**  


    Contains set of options to cancel the booked appointment.

-   **[CancelAppointmentResponse Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/cancelappointmentresponse/apex-class-healthcloudext-cancelappointmentresponse.md#cancelappointmentresponse-class)**  


    Represents the appointment cancellation details from the external scheduling system.

-   **[FindSlotsRequest Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/findslotsrequest/apex-class-healthcloudext-findslotsrequest.md#findslotsrequest-class)**  


    Contains set of options to find available time slots for providers who match the patient’s needs. This class extends the `AppointmentBase` class and inherits its properties.

-   **[GetSlotStatusRequest Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/getslotstatusrequest/apex-class-healthcloudext-getslotstatusrequest.md#getslotstatusrequest-class)**  


    Contains set of options to retrieve the slot status.

-   **[HomeHealth](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/homehealth/apex-class-healthcloudext-homehealth.md)**  


    Contains Apex implementation for Manual Scheduling for healthcare appointments.

-   **[Slot Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/slot/apex-class-healthcloudext-slot.md#slot-class)**  


    Represents the time period slot details for the appointment.

-   **[BookingStatus Enum](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/bookingstatus/apex-enum-healthcloudext-bookingstatus.md)**  


    Represents a possible status of a healthcare appointment.

-   **[HealthCloudExt Namespace for Benefit Verification](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/apex-namespace-healthcloudext-benefit-verification.md)**  


    The `HealthCloudExt` namespace provides an interface and classes for Health Cloud to integrate with a source electronic health records (EHR) system.

-   **[HealthCloudExt Namespace for Unified Health Scoring](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/apex-namespace-healthcloudext-unified-healthscore.md)**  


    The `HealthCloudExt` namespace provides an interface and methods for Health Cloud to store health score information in the action logs.

-   **[HealthCloudExt Namespace for Intelligent Content Management](https://developer.salesforce.com/docs/industries/apex-reference/ns-healthcloudext/apex-reference-healthcloudext-intelligent-content-management.md)**  


    The `HealthCloudExt` namespace provides an interface and classes for Health Cloud to manage Intelligent Content.


