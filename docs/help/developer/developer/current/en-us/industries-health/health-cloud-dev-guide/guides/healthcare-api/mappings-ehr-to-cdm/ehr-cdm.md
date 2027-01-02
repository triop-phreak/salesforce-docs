---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 594c65572091ac7152d3d21318e4bff2e6d9dff21644dae2ae01a1e9b220f331
title: Mapping the EHR Data Model to the Clinical Data Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be6f7b1679519a59f6b1a1448063a93a40453dff9d3bb3dd58e862a7f5def2b0
products:
  - Health
---

# Mapping the EHR Data Model to the Clinical Data Model

Certain objects in the EHR data model are succeeded by objects in the Clinical data model. Here 's how those objects in the EHR data model map to objects and fields in the Clinical data model.

-   **[EhrAllergyIntolerance__c to AllergeyIntolerance](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrallergyintolerance__c.md)**  


    Fields in EhrAllergyIntolerance__c map to AllergyIntolerance and PatientHealthReaction in the Clinical data model.

-   **[EhrCondition__c to HealthCondition](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrcondition__c.md)**  


    Fields in EhrCondtion__c map to HealthCondition in the Clinical data model. Certain fields are mapped to HealthConditionDetail and other child objects.

-   **[EhrDevice__c to CareRegisteredDevice and Asset](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrdevice.md)**  


    Fields in EhrDevice__c map to CareRegisteredDevice and Asset in the Clinical data model.

-   **[EhrDosageInstruction__c to PatientMedicationDosage](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrdosageinstruction.md)**  


    Fields in EhrDosageInstruction__c map to PatientMedicationDosage in the Clinical data model.

-   **[EhrEncounter__c to ClinicalEncounter](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrencounter.md)**  


    Fields in EhrEncounter__c map to ClinicalEncounter and its child objects in the Clinical data model.

-   **[EhrEncounterParticipant​\_\_c to ClinicalEncounterProvider](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrencounterparticipant__c.md)**  


    Fields in EhrEncounterParticipant​\_\_c map to ClinicalEncounterProvider and its child objects in the Clinical data model.

-   **[EhrImmunization​\_\_c to PatientImmunization](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrimmunization__c.md)**  


    Fields in EhrImmunization​\_\_c map to PatientImmunization in the Clinical data model.

-   **[EhrVaccinationProtocol__c to Patient Immunization](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrvaccinationprotocol__c.md)**  


    Fields in EhrVaccinationProtocol__c map to PatientImmunization in the Clinical data model.

-   **[EhrImmunizationReaction​\_\_c to PatientHealthReaction](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrimmunizationreaction__c.md)**  


    Fields in EhrImmunizationReaction​\_\_c map to PatientHealthReaction in the Clinical data model.

-   **[EhrMedicationPrescription__c to Medication​​Request](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrmedicationprescription__c.md)**  


    Fields in EhrMedicationPrescription__c map to MedicationRequest in the Clinical data model.

-   **[EhrMedicationStatement​\_\_c to Medication​Statement](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrmedicationstatement__c.md)**  


    Fields in EhrMedicationStatement​\_\_c map to Medication​Statement in the Clinical data model.

-   **[EhrObservation__c to CareObservation](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrobservation__c.md)**  


    Fields in EhrObservation__c map to CareObservation in the Clinical data model.

-   **[EhrRelatedObservation​\_\_c to CareOberservationComponent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrrelatedobservation__c.md)**  


    Fields in EhrRelatedObservation​\_\_c map to CareOberservationComponent in the Clinical data model.

-   **[EhrPatient__c to Person Account](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrpatient__c.md)**  


    Fields in EhrPatient__c map to Account and Contact in the Clinical data model.

-   **[EhrPatientCareProvider__c to Contact​Contact​Relation__c​](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrpatientcareprovider__c.md)**  


    Fields in EhrPatientCareProvider__c map to Contact​Contact​Relation__c​ in the Clinical data model.

-   **[EhrPatientContact__c to Contact​Contact​Relation__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrpatientcontact__c.md)**  


    Fields in EhrPatientContact__c map to Account and Contact (Person Accounts) through Contact​Contact​Relation__c​ in the Clinical data model. EhrRelatedPerson__c is also mapped this way.

-   **[EhrPractitioner__c to PersonAccount and HealthcareProvider and PersonAccount](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrpractitioner__c.md)**  


    Fields in EhrPractitioner__c map to Person Accounts and HealthcareProvider in the Clinical data model.

-   **[EhrPractitionerQualification__c to BoardCertification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrpractitionerqualification__c.md)**  


    Fields in EhrPractitionerQualification__c map to Board​Certification​ in the Clinical data model.

-   **[EhrPractitionerRole__c to HealthcarePractitionerFacility](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrpractitionerrole__c.md)**  


    Fields in EhrPractitionerRole__c map to HealthcarePractitionerFacility and CareProviderFacilitySpecialty in the Clinical data model.

-   **[EhrProcedure__c to PatientMedicalProcedure](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrprocedure__c.md)**  


    Fields in EhrProcedure​\_\_c map to PatientMedicalProcedure and its child object in the Clinical data model.

-   **[EhrProcedurePerformer__c to CarePerformer](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-procedure-performer__c.md)**  


    Fields in EhrProcedurePerformer__c map to CarePerformer in the Clinical data model. CarePerformer references PatientMedicalProcedure as its parent.

-   **[EhrProcedureRequest__c to ClinicalServiceRequest](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-procedure-request__c.md)**  


    Fields in EhrProcedureRequest__c map to ClinicalServiceRequest and its child object in the Clinical data model.


