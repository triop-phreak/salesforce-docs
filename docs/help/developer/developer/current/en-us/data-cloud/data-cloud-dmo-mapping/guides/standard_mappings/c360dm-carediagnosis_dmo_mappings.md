---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd7cff788c7f9f6bb2c65369eb6f9e19b1f1ec69e18b25fc90b147cd5242a069
title: CareDiagnosis DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-carediagnosis_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-carediagnosis_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 775479bc626c46764b93d3f7c9d3a351351838704709663e4e1b2b5787e5e3dc
products:
  - Data 360
---
# CareDiagnosis DLO Mappings

The CareDiagnosis object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CareDiagnosis](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareDiagnosis_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the CareRequestDiagnosis DMO Object
The CareDiagnosis DLO is mapped to the [CareRequestDiagnosis DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-carerequestdiagnosisdmo-dmo.md).


![Mapping diagram for CareDiagnosis DLO to CareRequestDiagnosis DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareDiagnosis_to_CareRequestDiagnosisDmo_def_v3.svg '{"class": "image-lg"}')
* The CareDiagnosis DLO field **CareRequestCaseId** maps to the CareRequestDiagnosis DMO Object **CareRequestCaseId** field.
* The CareDiagnosis DLO field **CareRequestId** maps to the CareRequestDiagnosis DMO Object **CareRequestId** field.
* The CareDiagnosis DLO field **CodeDescription** maps to the CareRequestDiagnosis DMO Object **CodeDescriptionText** field.
* The CareDiagnosis DLO field **CodeType** maps to the CareRequestDiagnosis DMO Object **CodeTypeText** field.
* The CareDiagnosis DLO field **CodeTypeIdentifier** maps to the CareRequestDiagnosis DMO Object **CodeTypeIdentifierText** field.
* The CareDiagnosis DLO field **DataSource** maps to the CareRequestDiagnosis DMO Object **DataSourceId** field.
* The CareDiagnosis DLO field **DataSourceObject** maps to the CareRequestDiagnosis DMO Object **DataSourceObjectId** field.
* The CareDiagnosis DLO field **DiagnosisCodeId** maps to the CareRequestDiagnosis DMO Object **DiagnosisCodeId** field.
* The CareDiagnosis DLO field **DiagnosisCodeSetId** maps to the CareRequestDiagnosis DMO Object **DiagnosisCodeSetId** field.
* The CareDiagnosis DLO field **DiagnosisCodesetIDObject** maps to the CareRequestDiagnosis DMO Object **DiagnosisCodeSetObject** field.
* The CareDiagnosis DLO field **DischargeCode** maps to the CareRequestDiagnosis DMO Object **DischargeCode** field.
* The CareDiagnosis DLO field **DischargeCodeDescription** maps to the CareRequestDiagnosis DMO Object **DischargeCodeDescription** field.
* The CareDiagnosis DLO field **DischargeCodeType** maps to the CareRequestDiagnosis DMO Object **DischargeCodeType** field.
* The CareDiagnosis DLO field **DischargeCodeTypeIdentifier** maps to the CareRequestDiagnosis DMO Object **DischargeCodeTypeIdentifier** field.
* The CareDiagnosis DLO field **DischargeDiagnosisCodeId** maps to the CareRequestDiagnosis DMO Object **DischargeDiagnosisCode** field.
* The CareDiagnosis DLO field **DischargeDiagnosisCodesetIDObject** maps to the CareRequestDiagnosis DMO Object **DischargeDiagnosticCodeSetObject** field.
* The CareDiagnosis DLO field **DischrgeDiagnosisCodeSetId** maps to the CareRequestDiagnosis DMO Object **DischargeDiagnosisCodeSetId** field.
* The CareDiagnosis DLO field **HealthConditionId** maps to the CareRequestDiagnosis DMO Object **HealthConditionId** field.
* The CareDiagnosis DLO field **Id** maps to the CareRequestDiagnosis DMO Object **Id** field.
* The CareDiagnosis DLO field **ModifiedCode** maps to the CareRequestDiagnosis DMO Object **ModifiedCode** field.
* The CareDiagnosis DLO field **ModifiedCodeDescription** maps to the CareRequestDiagnosis DMO Object **ModifiedCodeDescription** field.
* The CareDiagnosis DLO field **ModifiedCodeType** maps to the CareRequestDiagnosis DMO Object **ModifiedCodeType** field.
* The CareDiagnosis DLO field **ModifiedCodeTypeIdentifier** maps to the CareRequestDiagnosis DMO Object **ModifiedCodeTypeIdentifier** field.
* The CareDiagnosis DLO field **ModifiedDiagnosisCodeId** maps to the CareRequestDiagnosis DMO Object **ModifiedDiagnosisCodeId** field.
* The CareDiagnosis DLO field **ModifiedDiagnosisCodeSetId** maps to the CareRequestDiagnosis DMO Object **ModifiedDiagnosisCodesetId** field.
* The CareDiagnosis DLO field **ModifiedDiagnosisCodesetIDObject** maps to the CareRequestDiagnosis DMO Object **ModifiedDiagnosisCodeSetObject** field.
* The CareDiagnosis DLO field **Name** maps to the CareRequestDiagnosis DMO Object **NameInterfaceField** field.
* The CareDiagnosis DLO field **SourceSystem** maps to the CareRequestDiagnosis DMO Object **SourceSystem** field.
* The CareDiagnosis DLO field **SourceSystemIdentifier** maps to the CareRequestDiagnosis DMO Object **SourceSystemIdentifier** field.
