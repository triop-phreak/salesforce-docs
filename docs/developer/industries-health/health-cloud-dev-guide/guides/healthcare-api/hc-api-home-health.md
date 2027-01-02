---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89d8a4c77510630f563133e82850ca26e6a552a85899368573c03d6ade5845c2
title: Home Health
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-api-home-health.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-api-home-health.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b461332965376cdcca7ac48695b8f491a713cdbd19a7dd3f2eac41bbbd14e86
products:
  - Health
---

# Home Health

The Home Health data model helps you store data for your organization’s home healthcare services. You can store the preferences patients have for their services, the skills your resources possess, the details of each home visit, and so on. The Home Health data model is primarily built over the Salesforce Field Service data model and uses many of its objects.

|Required Editions|
|-----------------|
|Available in: **Enterprise** and **Unlimited** editions of Health Cloud with the Home Health Add-On|

![An entity relationship diagram for Home Health.](https://developer.salesforce.com/media/health-cloud-dev-guide/hc_home_health_erd.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/home-health.html).

To learn more about the Field Service objects used in Home Health, see [Field Service Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/fsl_dev_soap_objects.htm).

-   **[AccountServicePreference](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-accountservicepreference.md)**  


    Represents the preferences an account has for the services they receive. In Home Health, this object represents the preferences that a patient has for the health workers assigned to their visits. This object is available in API version 58.0 and later.

-   **[CareServiceVisit](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careservicevisit.md)**  


    Associates a service request or a referral request (ClinicalServiceRequest) with a visit (ServiceAppointment) that’s part of that service or referral. This object is available in API version 58.0 and later.

-   **[CareServiceVisitPlan](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careservicevisitplan.md)**  


    Associates a service request with the series of visits that are planned as part of that visit. The series of visits is represented using MaintenancePlan. This object is available in API version 58.0 and later.

-   **[ClinicalServiceRequest for Home Health](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-api-home-health-clinicalservicerequest.md)**  


    Represents requests for a procedure or diagnostic service that needs to be planned, proposed, or performed as part of the patient’s healthcare.

-   **[ClinicalServiceRequestDetail for Home Health](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-api-home-health-clinicalservicerequestdetail.md)**  


    Associates records from different objects to a clinical service request record to add more information to it. This is a multi-object junction object.

-   **[CoverageBenefit for Home Health](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-api-home-health-coveragebenefit.md)**  


    Represents the benefits provided to a covered member by a purchaser’s plan.

-   **[CoverageBenefitItem for Home Health](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-hh-objects-coveragebenefititem.md)**  


    Represents a service covered by the insurance plan.

-   **[MedicationStatement for Home Health](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-api-home-health-medicationstatement.md)**  


    Represents a record of medication that the patient is currently taking or has taken in the past.

-   **[OrderSource](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-ordersource.md)**  


    Represents the source details of an order. This object captures the point of origin for an order and the subsequent action, ensuring full traceability for audit purposes and operational visibility across any organizational process. This object is available in API version 67.0 and later.

-   **[PartyAppointmentRequest](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-partyappointmentrequest.md)**  


    Represents an appointment request raised by a patient for their home healthcare services. This object is available in API version 61.0 and later.

-   **[PartySchedulePreference](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-partyschedulepreference.md)**  


    Represents the schedule preference that a patient has for their home healthcare visit. This object is available in API version 61.0 and later.

-   **[PlanBenefit for Home Health](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-hh-objects-planbenefit.md)**  


    Represents the standard benefits available under a plan that the purchaser offers to their members.

-   **[PlanBenefitItem for Home Health](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-hh-objects-planbenefititem.md)**  


    Represents the details of a benefit available under a purchaser’s plan that is offered to their members.

-   **[ScheduleBroadcast](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-schedulebroadcast.md)**  


    Represents a broadcast of appointments that's sent to resources of specific service territories. This object is available in API version 60.0 and later.

-   **[ScheduleBroadcastAppointment](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-schedulebroadcastappointment.md)**  


    Represents appointments that schedulers broadcast to resources using a schedule broadcast. This object is available in API version 60.0 and later.

-   **[ScheduleBroadcastTerritory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-schedulebroadcastterritory.md)**  


    Represent service territories to which a schedule broadcast is sent. This object is available in API version 60.0 and later.

-   **[ScheduleBrdcstApptResource](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-schedulebrdcstapptresource.md)**  


    Represents a junction between a Schedule Broadcast Appointment and a Service Resource. This object represents the resources to whom a schedule broadcast is sent. This object is available in API version 60.0 and later.

-   **[SkillType](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-skilltype.md)**  


    Represents the broader type or category that a skill belongs to. This object is available in API version 58.0 and later.


**See Also**  


-   [Health Cloud Administrators Guide: Home Health Data Model and Permissions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_data_model_and_permissions.htm&type=5)
-   [Health Cloud Administrators Guide: Set up Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health.htm&type=5)
-   [Salesforce Help: Use Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health.htm&type=5)

