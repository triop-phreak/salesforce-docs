---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efc1accc9f96f3eb286e3c3e7ca86f574510eab04154c497e0e6d5d6f3c006b2
title: Care Management (Managed Package)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-care-management-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-care-management-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21eb2b856662e92f9535d62db3c99a5e2e649e6f0982719ee68da798376c8d8a
products:
  - Health
---

# Care Management (Managed Package)

Clinical data from electronic health records (EHR) or other clinical systems is critical to planning, executing, and managing coordinated care plans for patients. You can integrate clinical data with Salesforce using several standard APIs to map messages from EHR systems into Health Cloud objects and fields.

|Required Editions|
|-----------------|
|Available in: Lightning Experience<br/> Available in: **Enterprise** and **Unlimited** Editions with Health Cloud|

**note:** -   Starting with the Spring ’23 release, all development in Health Cloud will be built on the FHIR R4-aligned [Integrated Care Management](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-integrated-care-management.md) data model. Integrated Care Management is a care plan solution built directly on the core Salesforce platform. Unlike the older Care Plans model, there is no dependency on the Health Cloud managed package. The packaged objects in the Care Plans data model won’t be used for future development.

The Health Cloud clinical data model is similar to the FHIR® standard. This supports easier and more straightforward clinical data integration from other source systems. When devising an implementation strategy, you or your integration partner map messages from the EHR system to the correct Health Cloud object. Data is replicated into the clinical data model with read-only access. Data that originates in the EHR or other clinical systems is view-only, so the source system remains the system of record.

![EHR objects in Health Cloud package entity-relationship diagram](https://developer.salesforce.com/media/health-cloud-dev-guide/V3_Packaged_Objects_ERD.png)

-   **[CarePlanTemplate__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplantemplate__c.md)**  


    Represents the template used to create a care plan including the problems, goals, and tasks that care coordinators use to manage and mitigate a medical condition.

-   **[CarePlanTemplateGoal__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplantemplategoal__c.md)**  


    Represents a goal included in the care plan template.

-   **[CarePlanTemplateProblem__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplantemplateproblem__c.md)**  


    Represents a problem included in the care plan template.

-   **[CarePlanTemplateTask__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplantemplatetask__c.md)**  


    Represents a task that’s included in the care plan template.

-   **[AccountAccountRelation__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-accountaccountrelation__c.md)**  


    Represents a one-to-one relationship between two accounts, each with a distinct role in relation to the other.

-   **[CandidatePatient__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-candidatepatient__c.md)**  


    Represents the demographics and other administrative information about a patient who’s receiving health-related services.

-   **[CardViewDropdown__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-cardviewdropdown__c.md)**  


    Defines a tab navigation menu option on the patient card to open standard and custom pages or URLs as either primary or secondary tabs. Clicking an item in the menu opens a new tab or subtab for that patient.

-   **[CarePlanGoal__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplangoal__c.md)**  


    Represents the intended objectives of carrying out a care plan.

-   **[CarePlanProblem__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplanproblem__c.md)**  


    Represents the conditions, problems, concerns, diagnoses, and so on, that this plan manages and mitigates.

-   **[ConditionToHCCCodeMapping__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-conditiontohcccodemapping__c.md)**  


    Represents a mapping of patient conditions to Hierarchical Condition Category (HCC) codes.

-   **[ContactContactRelation__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-contactcontactrelation__c.md)**  


    Represents a relationship between two contacts, each with a distinct role in relation to the other.

-   **[CrossObjectRelationship__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-crossobjectrelationship__c.md)**  


    Represents a relationship between two objects (for example, patient Account and EhrPatient__c) used in patient list view pages.

-   **[CustomFieldSets__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-customfieldsets__c.md)**  


    Represents a custom grouping of fields.

-   **[CustomLabelConfig__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-customlabelconfig__c.md)**  


    Represents a custom label in Health Cloud.

-   **[FilterColumn__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-filtercolumn__c.md)**  


    Represents the column used by filter criteria for the patient segmentation functionality.

-   **[FilterCondition__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-filtercondition__c.md)**  


    Represents the condition used by filter criteria for the patient segmentation functionality.

-   **[FilterCriterion__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-filtercriterion__c.md)**  


    Represents the filter criteria for the patient segmentation functionality. Consists of a list of filter conditions and a list of columns that display as part of the filter view on the patient list view page.

-   **[PatientCardViewConfiguration__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-patientcardviewconfiguration.md)**  


    Represents configuration options for the patient card.

-   **[PersonLifeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-personlifeevent.md)**  


    Represents the life events of an individual, such as marriage, birth of a child, birthday, engagement.

-   **[ReciprocalRole__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-reciprocalrole__c.md)**  


    Represents an inverse role. For example, if one role is parent, the reciprocal role is child.

-   **[ProgramPatientAffiliation__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-programpatientaffiliation__c.md)**  


    Represents the program that the patient is affiliated with.

-   **[ProgramPatientSummary__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-programpatientsummary__c.md)**  


    Represents a record that contains calculated values for the relevant program that the patient is enrolled in.

-   **[Provider__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-provider__c.md)**  


    Represents a person providing healthcare.

-   **[TimelineViewConfiguration__c](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-timelineviewconfiguration__c.md)**  


    Represents an event type on the timeline view in the patient care console.


