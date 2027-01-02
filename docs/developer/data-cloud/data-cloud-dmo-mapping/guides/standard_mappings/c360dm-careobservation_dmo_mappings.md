---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b78a5bfe3e8c1ae308319b358a24cc4a00eaae8d509b6d703f360ced9b57ec05
title: CareObservation DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-careobservation_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-careobservation_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5361ef082cdd090ef30328b6f1bfe1a07479eae3130f218a93c4ad791f81af1e
products:
  - Data 360
---
# CareObservation DLO Mappings

The CareObservation object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CareObservation](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareObservation_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the CareObservation DMO Object
The CareObservation DLO is mapped to the [CareObservation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-careobservationdmo-dmo.md).


![Mapping diagram for CareObservation DLO to CareObservation DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareObservation_to_CareObservationDmo_def_v3.svg '{"class": "image-lg"}')
* The CareObservation DLO field **AdditionalCode1Id** maps to the CareObservation DMO Object **AdditionalCode1Id** field.
* The CareObservation DLO field **AdditionalCode2Id** maps to the CareObservation DMO Object **AdditionalCode2Id** field.
* The CareObservation DLO field **BaselineUnitId** maps to the CareObservation DMO Object **BaselineUnitOfMeasureId** field.
* The CareObservation DLO field **BodySiteId** maps to the CareObservation DMO Object **BodySiteId** field.
* The CareObservation DLO field **Category** maps to the CareObservation DMO Object **CareObservationCategory** field.
* The CareObservation DLO field **CodeId** maps to the CareObservation DMO Object **ExpectedValueId** field.
* The CareObservation DLO field **DataSource** maps to the CareObservation DMO Object **DataSourceId** field.
* The CareObservation DLO field **DataSourceObject** maps to the CareObservation DMO Object **DataSourceObjectId** field.
* The CareObservation DLO field **DerivationSourceIDObject** maps to the CareObservation DMO Object **DerivationSourceObject** field.
* The CareObservation DLO field **DerivationSourceId** maps to the CareObservation DMO Object **DerivationSourceId** field.
* The CareObservation DLO field **DeviceId** maps to the CareObservation DMO Object **DeviceId** field.
* The CareObservation DLO field **EffectiveDateTime** maps to the CareObservation DMO Object **EffectiveDateTime** field.
* The CareObservation DLO field **EncounterId** maps to the CareObservation DMO Object **ClinicalEncounterId** field.
* The CareObservation DLO field **EndDateTime** maps to the CareObservation DMO Object **EndDateTime** field.
* The CareObservation DLO field **Id** maps to the CareObservation DMO Object **Id** field.
* The CareObservation DLO field **IssuedDateTime** maps to the CareObservation DMO Object **IssuedDateTime** field.
* The CareObservation DLO field **LowerBaselineValue** maps to the CareObservation DMO Object **LowerBaselineValue** field.
* The CareObservation DLO field **Name** maps to the CareObservation DMO Object **NameInterfaceField** field.
* The CareObservation DLO field **NumericValue** maps to the CareObservation DMO Object **NumericValueNumber** field.
* The CareObservation DLO field **ObservationEndTime** maps to the CareObservation DMO Object **ObservationEndTime** field.
* The CareObservation DLO field **ObservationStartTime** maps to the CareObservation DMO Object **ObservationStartTime** field.
* The CareObservation DLO field **ObservationStatus** maps to the CareObservation DMO Object **ObservationStatusText** field.
* The CareObservation DLO field **ObservedSubjectId** maps to the CareObservation DMO Object **ObservedSubjectId** field.
* The CareObservation DLO field **ObservedValueCodeId** maps to the CareObservation DMO Object **ObservedValueCodeId** field.
* The CareObservation DLO field **ObservedValueDenominator** maps to the CareObservation DMO Object **ObservedValueDnmtrNumber** field.
* The CareObservation DLO field **ObservedValueNumerator** maps to the CareObservation DMO Object **ObservedValueNmrtrNumber** field.
* The CareObservation DLO field **ObservedValueText** maps to the CareObservation DMO Object **ObservedValueText** field.
* The CareObservation DLO field **ObservedValueType** maps to the CareObservation DMO Object **ObservedValueType** field.
* The CareObservation DLO field **ObservedValueUnitId** maps to the CareObservation DMO Object **ObservedValueUomid** field.
* The CareObservation DLO field **ObserverIDObject** maps to the CareObservation DMO Object **ObserverObject** field.
* The CareObservation DLO field **ObserverId** maps to the CareObservation DMO Object **ObserverId** field.
* The CareObservation DLO field **PatientSpecimenId** maps to the CareObservation DMO Object **PatientSpecimenId** field.
* The CareObservation DLO field **ProcessingResult** maps to the CareObservation DMO Object **ProcessingResultText** field.
* The CareObservation DLO field **RelatedObservationId** maps to the CareObservation DMO Object **RelatedCareObservationId** field.
* The CareObservation DLO field **SourceSystem** maps to the CareObservation DMO Object **SourceSystem** field.
* The CareObservation DLO field **SourceSystemIdentifier** maps to the CareObservation DMO Object **SourceSystemIdentifier** field.
* The CareObservation DLO field **SourceSystemModified** maps to the CareObservation DMO Object **SourceSystemModified** field.
* The CareObservation DLO field **UnitOfMeasureId** maps to the CareObservation DMO Object **ObservedUnitOfMeasureId** field.
* The CareObservation DLO field **UpperBaselineValue** maps to the CareObservation DMO Object **UpperBaselineValueNumber** field.
