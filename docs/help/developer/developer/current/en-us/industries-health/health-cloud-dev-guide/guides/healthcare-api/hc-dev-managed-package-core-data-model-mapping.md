---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc98fa801856a8f1f487391e92721b01749ed9e3ab56a8ab48b1fb7107dd3a7e
title: Health Cloud Managed Package to Platform Data Model Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-managed-package-core-data-model-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-managed-package-core-data-model-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 367d328853e13f7c22ec4b421810adfc1047a15c7f816aeff0c62779b7ebbeba
products:
  - Health
---

# Health Cloud Managed Package to Platform Data Model Mapping

The Health Cloud managed package offers a set of objects to store and access specialized health information. Certain objects in the managed packaged are superseded by objects on the core Salesforce platform, making it easy for customers who migrate from the package to the platform.

Starting with the Summer ’24 release, Health Cloud doesn’t require customers to install the Health Cloud managed package as all relevant features have counterparts in the core Salesforce platform. Therefore, new customers onboarding into Health Cloud starting with the Summer ’24 release no longer have access to the Health Cloud managed package. Customers who onboarded before the Summer ’24 release can continue to use the managed package, but we recommend evaluating the relevant features in the core Salesforce platform.

As a customer who is moving from the package to the platform, you can use this information to understand how the objects in the package map to objects and fields in the platform.

-   Managed package objects in the Electronic Health Record (EHR) data model are superseded by objects in the FHIR R4-aligned clinical data model of the core Salesforce platform. See [Electronic Health Record (EHR) and Clinical Data Model Mapping](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/ehr_cdm.htm).
-   Other managed package objects are superseded by standard platform objects, Health Cloud objects, or feature-specific objects.

The object and field mapping between the managed package and the platform helps you streamline your metadata and data migration process.

-   **[Field Mapping for Account](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-account.md)**  


    Fields in the Account object on the Health Cloud managed package map to the CarePlan, CareProgramEnrollee, CareBarrier, CoverageBenefitItemLimit, CareTaxonomy, and Identifier objects in the platform. When you plan to migrate data from the Activity object to the platform data model, refer to the field mapping.

-   **[Field Mapping for Activity](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-activity.md)**  


    Fields in the Activity object on the Health Cloud managed package map to the fields in the Task object in the platform. When you plan to migrate data from the Activity object to the platform data model, refer to the field mapping.

-   **[Field Mapping for CampaignMember](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-campaignmember.md)**  


    Fields in the CampaignMember object on the Health Cloud managed package aren't mapped to any specific fields on the platform.

-   **[Field Mapping for CarePlanGoal](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-careplangoal.md)**  


    Fields in the CarePlanGoal object on the Health Cloud managed package map to the fields in the GoalAssignment object in the platform. When you plan to migrate data from the CarePlanGoal object to the platform data model, refer to the field mapping.

-   **[Field Mapping for CarePlanTemplateTask](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-careplantemplatetask.md)**  


    Fields in the CarePlanTemplateTask object on the Health Cloud managed package map to the fields in the ActionPlanTemplate and ActionPlanTemplateAssignment objects in the platform. When you plan to migrate data from the CarePlanTemplateTask object to the platform data model, refer to the field mapping.

-   **[Field Mapping for CarePlanProblem](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-careplanproblem.md)**  


    Fields in the CarePlanProblem object on the Health Cloud managed package map to the fields in the HealthCondition, CarePlanDetail, and CareBarrier objects in the platform. When you plan to migrate data from the CarePlanProblem object to the platform data model, refer to the field mapping.

-   **[Field Mapping for CarePlanTemplate](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-careplantemplate.md)**  


    Fields in the CarePlanTemplate object on the Health Cloud managed package map to the fields in the CarePlanTemplate object in the platform. When you plan to migrate data from the CarePlanTemplate object to the platform data model, refer to the field mapping.

-   **[Field Mapping for CarePlanTemplateGoal](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-careplantemplategoal.md)**  


    Fields in the CarePlanTemplateGoal object on the Health Cloud managed package map to the fields in the CarePlanTemplateGoal object in the platform. When you plan to migrate data from the CarePlanTemplateGoal object to the platform data model, refer to the field mapping.

-   **[Field Mapping for CarePlanTemplateProblem](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-careplantemplateproblem.md)**  


    Fields in the CarePlanTemplateProblem object on the Health Cloud managed package map to the fields in the CarePlanTemplateProblem object in the platform. When you plan to migrate data from the CarePlanTemplateProblem object to the platform data model, refer to the field mapping.

-   **[Field Mapping for CareProgram](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-careprogram.md)**  


    Fields in the CareProgram object on the Health Cloud managed package aren't mapped to any specific fields on the platform.

-   **[Field Mapping for Case](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-case.md)**  


    Fields in the Case object on the Health Cloud managed package aren't mapped to any specific fields on the platform.

-   **[Field Mapping for CareProgramPlanTemplate](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-careprogramplantemplate.md)**  


    Fields in the CareProgramPlanTemplate object on the Health Cloud managed package aren't mapped to any specific fields on the platform.

-   **[Field Mapping for ConditionToHCCCodeMapping](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-conditiontohcccodemapping.md)**  


    Fields in the ConditionToHCCCodeMapping object on the Health Cloud managed package map to the fields in the HierCondHlthCodeMapping object in the platform. When you plan to migrate data from the ConditionToHCCCodeMapping object to the platform data model, refer to the field mapping.

-   **[Field Mapping for Contact](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-contact.md)**  


    Fields in the Contact object on the Health Cloud managed package map to the fields in the Contact object in the platform. When you plan to migrate data from the Contact object to the platform data model, refer to the field mapping.

-   **[Field Mapping for EHRCarePlan](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-ehrcareplan.md)**  


    Fields in the EHRCarePlan object on the Health Cloud managed package map to the fields in the CarePlan object in the platform. When you plan to migrate data from the EHRCarePlan object to the platform data model, refer to the field mapping.

-   **[Field Mapping for EHRCarePlanActivity](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-ehrcareplanactivity.md)**  


    Fields in the EHRCarePlanActivity object on the Health Cloud managed package map to the fields in the CarePlanActivity object in the platform. When you plan to migrate data from the EHRCarePlanActivity object to the platform data model, refer to the field mapping.

-   **[Field Mapping for EHRCarePlanGoal](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-ehrcareplangoal.md)**  


    Fields in the EHRCarePlanGoal object on the Health Cloud managed package map to the fields in the GoalAssignment object in the platform. When you plan to migrate data from the EHRCarePlanGoal object to the platform data model, refer to the field mapping.

-   **[Field Mapping for EhrConditionRelatedItem](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-ehrconditionrelateditem.md)**  


    Fields in the EhrConditionRelatedItem object on the Health Cloud managed package map to the fields in the HealthCondition, PatientImmunization, Identifier, and MedicationStatement objects in the platform. When you plan to migrate data from the EhrConditionRelatedItem object to the platform data model, refer to the field mapping.

-   **[Field Mapping for EhrEncounterAccomodation](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-ehrencounteraccomodation.md)**  


    Fields in the EhrEncounterAccomodation object on the Health Cloud managed package map to the fields in the ClinicalEncounterFacility and Identifier objects in the platform. When you plan to migrate data from the EhrEncounterAccomodation object to the platform data model, refer to the field mapping.

-   **[Field Mapping for Program](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-program.md)**  


    Fields in the Program object on the Health Cloud managed package map to the fields in the CareProgram object in the platform. When you plan to migrate data from the Program object to the platform data model, refer to the field mapping.

-   **[Field Mapping for ProgramPatientAffiliation](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-programpatientaffiliation.md)**  


    Fields in the ProgramPatientAffiliation object on the Health Cloud managed package map to the fields in the CareProgramEnrollee object in the platform. When you plan to migrate data from the ProgramPatientAffiliation object to the platform data model, refer to the field mapping.

-   **[Field Mapping for ProgramPatientSummary](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-programpatientsummary.md)**  


    Fields in the ProgramPatientSummary object on the Health Cloud managed package map to the fields in the HealthScore and CareProgramEnrollee objects in the platform. When you plan to migrate data from the ProgramPatientSummary object to the platform data model, refer to the field mapping.

-   **[Field Mapping for Provider](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-provider.md)**  


    Fields in the Provider object on the Health Cloud managed package map to the fields in the HealthcareProvider object in the platform. When you plan to migrate data from the Provider object to the platform data model, refer to the field mapping.

-   **[Field Mapping for RiskScoreAgeBandContinuedEnrollee](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-riskscagebandcondenrollee.md)**  


    Fields in the RiskScoreAgeBandContinuedEnrollee object on the Health Cloud managed package map to the fields in the AgeBandHlthRskAdjFctr object in the platform. When you plan to migrate data from the RiskScoreAgeBandContinuedEnrollee object to the platform data model, refer to the field mapping.

-   **[Field Mapping for RiskScoreAgeBandNewEnrollee](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-riskscragebdnewenrollee.md)**  


    Fields in the RiskScoreAgeBandNewEnrollee object on the Health Cloud managed package map to the fields in the AgeBandHlthRskAdjFctr object in the platform. When you plan to migrate data from the RiskScoreAgeBandNewEnrollee object to the platform data model, refer to the field mapping.

-   **[Field Mapping for RiskScoreHCCCode](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-riskscorehcccode.md)**  


    Fields in the RiskScoreHCCCode object on the Health Cloud managed package map to the fields in the HierCondHlthRskAdjFctr object in the platform. When you plan to migrate data from the RiskScoreHCCCode object to the platform data model, refer to the field mapping.

-   **[Field Mapping for RiskScoreMedicaidInteractions](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-riskscoremediinteractions.md)**  


    Fields in the RiskScoreMedicaidInteractions object on the Health Cloud managed package map to the fields in the PgmBasedHlthRskAdjFctr object in the platform. When you plan to migrate data from the RiskScoreMedicaidInteractions object to the platform data model, refer to the field mapping.

-   **[Field Mapping for RiskScoreInteraction](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-riskscoreinteraction.md)**  


    Fields in the RiskScoreInteraction object on the Health Cloud managed package map to the fields in the CondIntrctnHlthRskAdjFctr object in the platform. When you plan to migrate data from the RiskScoreInteraction object to the platform data model, refer to the field mapping.

-   **[Other Managed Package Objects](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-mapping-workaround-objects.md)**  


    The Health Cloud managed package has certain objects which don't have a direct counterpart in the core Saleforce platform. However, the functionality of some of these objects are either not required in the platform or can be achieved with the help of certain platform features.


