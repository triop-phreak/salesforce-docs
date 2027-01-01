---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3570fc256309284d62c79c4a25aa1d762390cc29c82c169c67f028b70a3b1f9
title: New and Changed Objects in Agentforce Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_health_new_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_new_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99a8fc7a0c049a90e26763e634ddb19941b274a2ef52951728cb9505afd18044
description: Store and access more data with these new and changed Agentforce Health objects.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Objects in Agentforce Health

Store and access more data with these new and changed Agentforce Health objects.

## Clinical Data Model

Represent the unit of measure for the denominator of the observed value

Use the updated ValueDenominatorUnit field on the CareObservation and CareObservationComponent object.

Represent a specific time of day (hh:mm:ss) that's recorded as the observed value

Use the updated ValueTime field on the CareObservation and CareObservationComponent object.

Represent the reason why the data for the observed value is absent

Use the updated DataAbsentReason field on the CareObservation and CareObservationComponent object.

Represent the details of a care observation. It provides detailed findings or contextual information for a patient's health assessment, such as a particular lab result or a clinician's specific insight. The detailed observations enable providers to capture comprehensive and precise health data

Use the new CareObservationDetail object.

## Digital Health Insurance

Represent the association between an health plan and a designated healthcare facility network. This entity is fundamental in healthcare management, allowing insurers and providers to accurately determine which facilities are in-network for a given patient's plan, facilitating eligibility checks and service coordination

Use the new HealthPlanFacilityNetwork object.

Represent which drugs, medical devices, or services are covered under specific health plan within defined time periods. Each record establishes a relationship between Product2 insurance plans and FormularyItem records

Use the new HealthPlanFormularyItem object.

Represent the junction between an Opportunity and a ProductCategory. Each record represents one Medicare product category (e.g., Part A, Part C, Part D) associated with the opportunity. Used by insurance agents to track which Medicare parts are included in the sales opportunity

Use the new OpportunityProductCategory object.

Specify the intended purpose or context for this formulary

Use the new UsageType field on the Formulary object.

Represent the name of the medication or drug associated with this formulary item

Use the new ItemName field on the FormularItem object.

## Document AI for Health

Represent the Content Hub Repository associated with the Document Extraction Definition Processs Folder

Use the new ContentHubRepository field on the DocumentExtrctDefProcFldr object.

Represent the ID of the file in the external data source used for a data extraction request

Use the new ExternalFileIdentifier field on the DocumentExtractionRequest object.

## Home Health

Specify the scheduler’s inputs for home healthcare visits, such as the clinical service request and work type

Use the new SchedulingInputs field on the CareServiceVisit object.

Specify the scheduler’s inputs for home healthcare visits, such as the clinical service request and work type

Use the new SchedulingInputs field on the CareServiceVisitPlan object.

Specify the start date and time of the first visit in the set of recurring home healthcare visits

Use the new FirstVisitStartDate field on the CareServiceVisitPlan object.

Specify the start date and time of the last visit in the set of recurring home healthcare visits

Use the new LastVisitStartDate field on the CareServiceVisitPlan object.

Indicates whether the next series of recurring home healthcare visits is automatically scheduled when the current set ends

Use the new CanAutoscheduleVisits field on the CareServiceVisitPlan object.

## Integrated Care Management

Represent the summary of the evaluated assessment.

Use the new AssessmentSummary field on the Assessment object.

Represent the date and time when the status of the care gap was updated to Closed.

Use the new ClosedDateTime field on the CareGap object.

Represent a junction entity that captures all care gaps associated with a campaign and links them to their corresponding executed flow records. It enables healthcare organizations to track the specific outcomes and automated workflows triggered for each identified gap in care during a health outreach initiative.

Use the new CareGapCampaign object.

#### See Also

- [_Salesforce Developer Guide:_ Home Health](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_api_home_health.htm)
- [_Salesforce Developer Guide:_ Clinical Data Model](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_clinical_data_model.htm)
- [_Salesforce Developer Guide:_ Assesment](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_assessment.htm)