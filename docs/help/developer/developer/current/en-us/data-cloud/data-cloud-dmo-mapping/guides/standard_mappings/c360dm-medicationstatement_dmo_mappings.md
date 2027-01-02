---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12724c7531d3921e74823ad37312417d72114edb04d2442dbc73af33e8bea7e0
title: MedicationStatement DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-medicationstatement_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-medicationstatement_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2312fdd0748e3ce5a97f371c42dfa401ac28de061ff19d235aeca387b743ceca
products:
  - Data 360
---
# MedicationStatement DLO Mappings

The MedicationStatement object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for MedicationStatement](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MedicationStatement_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PatientMedicationStatement DMO Object
The MedicationStatement DLO is mapped to the [PatientMedicationStatement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-patientmedicationstatementdmo-dmo.md).


![Mapping diagram for MedicationStatement DLO to PatientMedicationStatement DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MedicationStatement_to_PatientMedicationStatementDmo_def_v3.svg '{"class": "image-lg"}')
* The MedicationStatement DLO field **AssertionDateTime** maps to the PatientMedicationStatement DMO Object **AssertionDateTime** field.
* The MedicationStatement DLO field **CareObservationId** maps to the PatientMedicationStatement DMO Object **CareObservationId** field.
* The MedicationStatement DLO field **ClinicalEncounterId** maps to the PatientMedicationStatement DMO Object **ClinicalEncounterId** field.
* The MedicationStatement DLO field **DataSourceObject** maps to the PatientMedicationStatement DMO Object **DataSourceObjectId** field.
* The MedicationStatement DLO field **DataSource** maps to the PatientMedicationStatement DMO Object **DataSourceId** field.
* The MedicationStatement DLO field **EndDateTime** maps to the PatientMedicationStatement DMO Object **EndDateTime** field.
* The MedicationStatement DLO field **Id** maps to the PatientMedicationStatement DMO Object **Id** field.
* The MedicationStatement DLO field **MedicationCodeId** maps to the PatientMedicationStatement DMO Object **MedicationCodeId** field.
* The MedicationStatement DLO field **MedicationId** maps to the PatientMedicationStatement DMO Object **MedicationId** field.
* The MedicationStatement DLO field **MedicationReasonCodeId** maps to the PatientMedicationStatement DMO Object **MedicationReasonCodeId** field.
* The MedicationStatement DLO field **MedicationReasonIDObject** maps to the PatientMedicationStatement DMO Object **MedicationReasonObject** field.
* The MedicationStatement DLO field **MedicationReasonId** maps to the PatientMedicationStatement DMO Object **MedicationReasonId** field.
* The MedicationStatement DLO field **MedicationRequestId** maps to the PatientMedicationStatement DMO Object **PreviousPatientMedicationRequestId** field.
* The MedicationStatement DLO field **Name** maps to the PatientMedicationStatement DMO Object **NameInterfaceField** field.
* The MedicationStatement DLO field **ParentMedicationStatementId** maps to the PatientMedicationStatement DMO Object **ParentPatientMedicationStatementId** field.
* The MedicationStatement DLO field **PatientId** maps to the PatientMedicationStatement DMO Object **PatientId** field.
* The MedicationStatement DLO field **ProcedureId** maps to the PatientMedicationStatement DMO Object **PatientMedicationProcedureId** field.
* The MedicationStatement DLO field **StartDateTime** maps to the PatientMedicationStatement DMO Object **StartDateTime** field.
* The MedicationStatement DLO field **StatementSourceIDObject** maps to the PatientMedicationStatement DMO Object **StatementSourceObject** field.
* The MedicationStatement DLO field **StatementSourceId** maps to the PatientMedicationStatement DMO Object **StatementSourceId** field.
* The MedicationStatement DLO field **Status** maps to the PatientMedicationStatement DMO Object **Status** field.
* The MedicationStatement DLO field **StatusReasonCodeId** maps to the PatientMedicationStatement DMO Object **StatusReasonCodeId** field.
