---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33d5f0e9d4a2e206015c16f2cd681d15d67cc1f86229652b30b240becde6db6e
title: IndividualApplication DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-individualapplication_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-individualapplication_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60f9e39964fd76f76275655a970f37470b7ac8537e5180475274604073b8b862
products:
  - Data 360
---
# IndividualApplication DLO Mappings

The IndividualApplication object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for IndividualApplication](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/IndividualApplication_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the EducationApplication DMO Object
The IndividualApplication DLO is mapped to the [EducationApplication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-educationapplicationdmo-dmo.md).


![Mapping diagram for IndividualApplication DLO to EducationApplication DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/IndividualApplication_to_EducationApplicationDmo_def_v3.svg '{"class": "image-lg"}')
* The IndividualApplication DLO field **AcademicTerm** maps to the EducationApplication DMO Object **AcademicTermId** field.
* The IndividualApplication DLO field **AmountPaid** maps to the EducationApplication DMO Object **AmountPaidAmount** field.
* The IndividualApplication DLO field **ApplicantEmail** maps to the EducationApplication DMO Object **ApplicantEmailText** field.
* The IndividualApplication DLO field **ApplicantPhone** maps to the EducationApplication DMO Object **ApplicantPhoneText** field.
* The IndividualApplication DLO field **Name** maps to the EducationApplication DMO Object **NameInterfaceField** field.
* The IndividualApplication DLO field **ContactId** maps to the EducationApplication DMO Object **ContactId** field.
* The IndividualApplication DLO field **DataSource** maps to the EducationApplication DMO Object **DataSourceId** field.
* The IndividualApplication DLO field **DataSourceObject** maps to the EducationApplication DMO Object **DataSourceObjectId** field.
* The IndividualApplication DLO field **Decision_Release_Date_Transformed** maps to the EducationApplication DMO Object **DecisionReleaseDate** field.
* The IndividualApplication DLO field **Due_Date_Transformed** maps to the EducationApplication DMO Object **DueDate** field.
* The IndividualApplication DLO field **Id** maps to the EducationApplication DMO Object **ApplicationId** field.
* The IndividualApplication DLO field **Id** maps to the EducationApplication DMO Object **Id** field.
* The IndividualApplication DLO field **LearningProgram** maps to the EducationApplication DMO Object **LearningProgramId** field.
* The IndividualApplication DLO field **OpportunityId** maps to the EducationApplication DMO Object **OpportunityId** field.
* The IndividualApplication DLO field **PaymentDate** maps to the EducationApplication DMO Object **PaymentDateTime** field.
* The IndividualApplication DLO field **ProgramTermApplnTimelineId** maps to the EducationApplication DMO Object **ProgramTermApplnTimelineId** field.
* The IndividualApplication DLO field **SubmittedByContactId** maps to the EducationApplication DMO Object **SubmittedByContactId** field.

## Mappings to the Application DMO Object
The IndividualApplication DLO is mapped to the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-applicationdmo-dmo.md).


![Mapping diagram for IndividualApplication DLO to Application DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/IndividualApplication_to_ApplicationDmo_def_v3.svg '{"class": "image-lg"}')
* The IndividualApplication DLO field **AccountId** maps to the Application DMO Object **AccountId** field.
* The IndividualApplication DLO field **AmountPaid** maps to the Application DMO Object **AmountPaid** field.
* The IndividualApplication DLO field **ApplicationCategory** maps to the Application DMO Object **ApplicationTier** field.
* The IndividualApplication DLO field **ApplicationName** maps to the Application DMO Object **ApplicationName** field.
* The IndividualApplication DLO field **ApplicationReferenceNumber** maps to the Application DMO Object **ApplicationReferenceNumber** field.
* The IndividualApplication DLO field **AppliedDate** maps to the Application DMO Object **AppliedDateTime** field.
* The IndividualApplication DLO field **ApprovedDate** maps to the Application DMO Object **ApprovedDateTime** field.
* The IndividualApplication DLO field **Category** maps to the Application DMO Object **ApplicationCategory** field.
* The IndividualApplication DLO field **ContactId** maps to the Application DMO Object **AccountContactId** field.
* The IndividualApplication DLO field **DataSource** maps to the Application DMO Object **DataSourceId** field.
* The IndividualApplication DLO field **DataSourceObject** maps to the Application DMO Object **DataSourceObjectId** field.
* The IndividualApplication DLO field **Description** maps to the Application DMO Object **Description** field.
* The IndividualApplication DLO field **Id** maps to the Application DMO Object **EducationApplicationId** field.
* The IndividualApplication DLO field **Id** maps to the Application DMO Object **Id** field.
* The IndividualApplication DLO field **Is_Owner_Editable_Transformed** maps to the Application DMO Object **IsOwnerEditable** field.
* The IndividualApplication DLO field **Is_Submitted_Transformed** maps to the Application DMO Object **IsSubmitted** field.
* The IndividualApplication DLO field **Name** maps to the Application DMO Object **NameInterfaceField** field.
* The IndividualApplication DLO field **PaymentDate** maps to the Application DMO Object **PaymentDate** field.
* The IndividualApplication DLO field **RequirementsCompleteDate** maps to the Application DMO Object **RequirementsCompleteDateTime** field.
* The IndividualApplication DLO field **Status** maps to the Application DMO Object **ApplicationStatus** field.
* The IndividualApplication DLO field **SubmittedByContactId** maps to the Application DMO Object **SubmittedBy** field.
* The IndividualApplication DLO field **WasReturned** maps to the Application DMO Object **WasReturned** field.
* The IndividualApplication DLO field **OwnerId** maps to the Application DMO Object **OwnerId** field.
* The IndividualApplication DLO field **AppliedDate** maps to the Application DMO Object **SubmissionDateTime** field.

## Mappings to the BenefitApplication DMO Object
The IndividualApplication DLO is mapped to the [BenefitApplication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-benefitapplicationdmo-dmo.md).


![Mapping diagram for IndividualApplication DLO to BenefitApplication DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/IndividualApplication_to_BenefitApplicationDmo_def_v3.svg '{"class": "image-lg"}')
* The IndividualApplication DLO field **BenefitAssignmentId** maps to the BenefitApplication DMO Object **BenefitAssignmentId** field.
* The IndividualApplication DLO field **BenefitId** maps to the BenefitApplication DMO Object **BenefitId** field.
* The IndividualApplication DLO field **DataSource** maps to the BenefitApplication DMO Object **DataSourceId** field.
* The IndividualApplication DLO field **DataSourceObject** maps to the BenefitApplication DMO Object **DataSourceObjectId** field.
* The IndividualApplication DLO field **Id** maps to the BenefitApplication DMO Object **ApplicationId** field.
* The IndividualApplication DLO field **Id** maps to the BenefitApplication DMO Object **Id** field.
* The IndividualApplication DLO field **BusinessTypeId** maps to the BenefitApplication DMO Object **BusinessTypeId** field.
* The IndividualApplication DLO field **LicenseTypeId** maps to the BenefitApplication DMO Object **LicenseTypeId** field.
