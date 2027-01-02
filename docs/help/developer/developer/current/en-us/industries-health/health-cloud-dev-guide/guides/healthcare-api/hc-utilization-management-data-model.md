---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f039abe3409e6d6b84463852f5dc50a61384fa72a74c8257fbace9fb9407a36
title: Utilization Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-utilization-management-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-utilization-management-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9dc302f413ba791365b22773f6440888fd25de3fb16c4f81a737b28d56f62b8
products:
  - Health
---

# Utilization Management

Utilization Management (UM) is a health insurance plan's process of interfacing with plan members and contracted medical providers to interpret, administer, and explain the medical policies of the health plan. Health Cloud provides objects you can use to review and evaluate medical care services, communicate about clinical policies, and help health plan members ensure they receive the right care in the right setting at the right time.

|Required Editions|
|-----------------|
|Available in: Lightning Experience<br/> Available in: **Enterprise** and **Unlimited** Editions with Health Cloud|

Utilization Management uses objects in the Discovery Framework data model. To learn more about the Discovery Framework objects, see [Discovery Framework Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/discovery_framework_standard_objects.htm).

![Diagram of the Utilization Management data model showing the object relationships](https://developer.salesforce.com/media/health-cloud-dev-guide/hc_utilization_mgmt_ERD.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/utilization-management.html).

-   **[CareDiagnosis](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/api/objects/sforce-api-objects-carediagnosis.md)**  


    Represents the details of a diagnosis including code type, name, and description. One or more care diagnoses can be associated with a care request.

-   **[CareProcessingError](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careprocessingerror.md)**  


    Stores information on processing errors sent from payer to provider on a member’s authorization request. This object is available in API version 58.0 and later.

-   **[CareRequest](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/api/objects/sforce-api-objects-carerequest.md)**  


    Represents the general details of a care-related request including member information, admission date, decision reason, and so on. A single request can contain multiple diagnoses, services, or drugs. Care requests include preauthorizations for drugs and services, admission notifications, concurrent review of admissions, appeals, complaints, and grievances.

-   **[CareRequestDrug](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/api/objects/sforce-api-objects-carerequestdrug.md)**  


    Represents the details of a requested drug including name, strength, frequency, and instructions for administration. One or more drug requests can be associated with a care request.

-   **[CareRequestExchangeInfo](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-carerequestexchangeinfo.md)**  


    Represents information about a care request exchange. This object is available in API version 63.0 and later.

-   **[CareRequestExtension](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/api/objects/sforce-api-objects-carerequestextension.md)**  


    Represents extra details for a care request such as the subscriber details for the member's health plan, home healthcare status, and ambulance transportation details.

-   **[CareRequestItem](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/api/objects/sforce-api-objects-carerequestitem.md)**  


    Represents the details of a care service request, including name, modifiers, and the effective date. One or more care service requests can be associated with a care request.

-   **[CareRequestReviewer](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/api/objects/sforce-api-objects-carerequestreviewer.md)**  


    Represents the details of a care request reviewer including name, reviewer type, status of the care request at the end of the review, the reviewer’s notes, and date of review. A care request, care request item, care request drug, or care diagnosis can be associated with a care request reviewer. This object is available in API version 52.0 and later.

-   **[CareRequestSupportingCntnt](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-carerequestsupportingcntnt.md)**  


    Represents details about supporting content of a care request such as assessments or content documents. This object is available in API version 63.0 and later.

-   **[TrackedCommunication](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-trackedcommunication.md)**  


    Stores information request or communication details sent from payer to provider on a member’s authorization request. This object is available in API version 57.0 and later.

-   **[TrackedCommunicationDetail](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-trackedcommunicationdetail.md)**  


    Stores additional information associated with TrackedCommunication records. This object is available in API version 57.0 and later.


