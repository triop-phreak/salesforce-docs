---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46178e08d452345989018fb618b2e41052e5a79d1a460293f1ef6bf03cd1c483
title: Intelligent Appointment Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-appointment-management-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-appointment-management-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 830f99fa4674ec7399596a7fd9595eeaef24ec2544c8947fc573152ffeef93b6
products:
  - Health
---

# Intelligent Appointment Management

Health Cloud integrates with a customer’s appointment management system to provide a patient appointment booking experience in Salesforce for call center agents and care coordinators. The Health Cloud data model for appointments enables you to work with multiple source systems operating on different electronic health record platforms.

![Appointment Management Data Model](https://developer.salesforce.com/media/health-cloud-dev-guide/appointment_management_data_model.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/intelligent-appointment-management.html).

-   **[Practitioner Availability at Facilities](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/healthcare-appointment-booking-data-model.md)**  


    To book an appointment, we need to know the availability of a given practitioner at a given facility. To get this information, Health Cloud queries the specific source EHR system, using the IDs of the practitioner and the facility as stored in that source system.

-   **[AppointmentReason](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-appointmentreason.md)**  


    Represents a patient’s reason for making an appointment. Used for self-scheduling in Intelligent Appointment Management. This object is available in API version 53.0 and later.

-   **[ApptReasonEngmtChannelType](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-apptreasonengmtchanneltype.md)**  


    Represents an available engagement channel for a given AppointmentReason. Possible engagement channels could be video, phone, or in person. Possible appointment reasons could be annual physical, fever, or physical therapy. This object is available in API version 56.0 and later.

-   **[AssetType](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-assettype.md)**  


    Represents a type of asset, such as a type of item, physical space, or service offering. This object is available in API version 62.0 and later.

-   **[CarePractnFacilityAppt](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-carepractnfacilityappt.md)**  


    Represents a junction object between a HealthcarePractitionerFacility (practitioner at a facility) and a ServiceAppointment (appointment). This object is available in API version 52.0 and later.

-   **[ClinicalEncounter for Intelligent Appointment Management](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-clinicalencounter.md)**  


    Represents a healthcare related encounter of a patient with a care provider. This is a broad object that covers multiple phases of a patient’s healthcare service experience, all the way from pre-admission to stay to discharge, and everything in between.

-   **[ServiceAppointmentAsset](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceappointmentasset.md)**  


    Represents a junction between Service Appointment and Asset. This junction object enables admins to associate a patient appointment to an asset such as a piece of medical equipment. This object is available in API version 62.0 and later.

-   **[WorkTypeAssetType](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-worktypeassettype.md)**  


    Represents a junction between Work Type and Asset Type. This junction object enables admins to associate a visit type such as PRP Hair Restoration to an asset type such as Room. This object is available in API version 62.0 and later.

-   **[WorkTypeCareSpecialty](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-worktypecarespecialty.md)**  


    Represents a relationship between a care specialty and a visit type (Work Type). This object is available in API version 52.0 and later.

-   **[WorkTypeCodeSetBundle](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-worktypecodesetbundle.md)**  


    Represents a relationship between visit type (Work Type) and code set bundles that represent the service and appointment details for the visit type. This object is available in API version 52.0 and later.


