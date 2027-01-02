---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88834909822cf697a43ee4c7e5391bc3713bda152d39fe6d6ee7efdd509037e3
title: ClinicalServiceRequest DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-clinicalservicerequest_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-clinicalservicerequest_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33644bbf0e5dcef84b20e2062faa609b6bb976f573e10df6849037ffe1983115
products:
  - Data 360
---
# ClinicalServiceRequest DLO Mappings

The ClinicalServiceRequest object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ClinicalServiceRequest](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ClinicalServiceRequest_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ClinicalServiceRequest DMO Object
The ClinicalServiceRequest DLO is mapped to the [ClinicalServiceRequest DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-clinicalservicerequestdmo-dmo.md).


![Mapping diagram for ClinicalServiceRequest DLO to ClinicalServiceRequest DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ClinicalServiceRequest_to_ClinicalServiceRequestDmo_def_v3.svg '{"class": "image-lg"}')
* The ClinicalServiceRequest DLO field **BodySiteId** maps to the ClinicalServiceRequest DMO Object **BodySiteId** field.
* The ClinicalServiceRequest DLO field **CategoryId** maps to the ClinicalServiceRequest DMO Object **ClinicalServiceRequestCategoryId** field.
* The ClinicalServiceRequest DLO field **ConditionId** maps to the ClinicalServiceRequest DMO Object **PatientHealthConditionId** field.
* The ClinicalServiceRequest DLO field **DataSource** maps to the ClinicalServiceRequest DMO Object **DataSourceId** field.
* The ClinicalServiceRequest DLO field **DataSourceObject** maps to the ClinicalServiceRequest DMO Object **DataSourceObjectId** field.
* The ClinicalServiceRequest DLO field **DateSigned** maps to the ClinicalServiceRequest DMO Object **ClinicalServiceRequestSignedDate** field.
* The ClinicalServiceRequest DLO field **DiagnosticReportId** maps to the ClinicalServiceRequest DMO Object **DiagnosticSummaryId** field.
* The ClinicalServiceRequest DLO field **EncounterId** maps to the ClinicalServiceRequest DMO Object **ClinicalEncounterId** field.
* The ClinicalServiceRequest DLO field **EndDate** maps to the ClinicalServiceRequest DMO Object **ClinicalServiceRequestEndDate** field.
* The ClinicalServiceRequest DLO field **FacilityCodeId** maps to the ClinicalServiceRequest DMO Object **HealthcareFacilityCodeId** field.
* The ClinicalServiceRequest DLO field **FacilityId** maps to the ClinicalServiceRequest DMO Object **HealthcareFacilityId** field.
* The ClinicalServiceRequest DLO field **Id** maps to the ClinicalServiceRequest DMO Object **Id** field.
* The ClinicalServiceRequest DLO field **Name** maps to the ClinicalServiceRequest DMO Object **NameInterfaceField** field.
* The ClinicalServiceRequest DLO field **ObservationId** maps to the ClinicalServiceRequest DMO Object **RelatedCareObservationId** field.
* The ClinicalServiceRequest DLO field **OriginalRequestId** maps to the ClinicalServiceRequest DMO Object **OriginalClinicalServiceRequestId** field.
* The ClinicalServiceRequest DLO field **PatientInstruction** maps to the ClinicalServiceRequest DMO Object **PatientInstructionText** field.
* The ClinicalServiceRequest DLO field **PerformerIDObject** maps to the ClinicalServiceRequest DMO Object **PerformerObject** field.
* The ClinicalServiceRequest DLO field **PerformerId** maps to the ClinicalServiceRequest DMO Object **PerformerId** field.
* The ClinicalServiceRequest DLO field **PerformerTypeId** maps to the ClinicalServiceRequest DMO Object **HealthcarePerformerTypeCodeId** field.
* The ClinicalServiceRequest DLO field **PrerequisiteCodeId** maps to the ClinicalServiceRequest DMO Object **ClinicalServiceRqstPreqCodeId** field.
* The ClinicalServiceRequest DLO field **Priority** maps to the ClinicalServiceRequest DMO Object **ClinicalServiceRequestPriority** field.
* The ClinicalServiceRequest DLO field **QuantityDenominator** maps to the ClinicalServiceRequest DMO Object **QuantityDenominatorNumber** field.
* The ClinicalServiceRequest DLO field **QuantityNumerator** maps to the ClinicalServiceRequest DMO Object **QuantityNumeratorNumber** field.
* The ClinicalServiceRequest DLO field **QuantityNumeratorUnitId** maps to the ClinicalServiceRequest DMO Object **QuantityNumeratorUnitOfMeasureId** field.
* The ClinicalServiceRequest DLO field **QuantityType** maps to the ClinicalServiceRequest DMO Object **ClinicalServiceRqstQtyType** field.
* The ClinicalServiceRequest DLO field **ReasonCodeId** maps to the ClinicalServiceRequest DMO Object **ReasonCodeId** field.
* The ClinicalServiceRequest DLO field **RequestCodeId** maps to the ClinicalServiceRequest DMO Object **RequestCodeId** field.
* The ClinicalServiceRequest DLO field **RequesterIDObject** maps to the ClinicalServiceRequest DMO Object **RequesterObject** field.
* The ClinicalServiceRequest DLO field **RequesterId** maps to the ClinicalServiceRequest DMO Object **RequesterId** field.
* The ClinicalServiceRequest DLO field **ServiceRequestGroupIdentifierId** maps to the ClinicalServiceRequest DMO Object **ClinicalServiceRequestGroupId** field.
* The ClinicalServiceRequest DLO field **StartDate** maps to the ClinicalServiceRequest DMO Object **ClinicalServiceRequestStartDate** field.
* The ClinicalServiceRequest DLO field **Status** maps to the ClinicalServiceRequest DMO Object **ClinicalServiceRequestStatus** field.
* The ClinicalServiceRequest DLO field **StatusReason** maps to the ClinicalServiceRequest DMO Object **StatusReason** field.
* The ClinicalServiceRequest DLO field **Type** maps to the ClinicalServiceRequest DMO Object **ClinicalServiceRequestType** field.
* The ClinicalServiceRequest DLO field **SourceChannel** maps to the ClinicalServiceRequest DMO Object **ClinicalServiceRequestSourceChannel** field.
* The ClinicalServiceRequest DLO field **Is_Accepted** maps to the ClinicalServiceRequest DMO Object **IsAccepted** field.
* The ClinicalServiceRequest DLO field **CaseId** maps to the ClinicalServiceRequest DMO Object **CaseId** field.
* The ClinicalServiceRequest DLO field **Has_Prerequisites** maps to the ClinicalServiceRequest DMO Object **HasPrerequisites** field.
* The ClinicalServiceRequest DLO field **CreatedDate** maps to the ClinicalServiceRequest DMO Object **CreatedDateTime** field.
* The ClinicalServiceRequest DLO field **PatientId** maps to the ClinicalServiceRequest DMO Object **AccountId** field.
