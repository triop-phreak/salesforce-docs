---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3de9504564dd13814d6a88daf61044a8ddf8448aa9a5ad790aba210a4c953a88
title: Medication Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-medication-review-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-medication-review-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2f77e03f343b9b866f5444a2f1568ba2074cb09037e65c466cf423a9252680f
products:
  - Health
---

# Medication Management

The Medication Management data model provides objects to enable providers, care coordinators, and clinicians to perform a medication reconciliation and medication therapy review of their patients’ medication regimen. The data model provides objects for managing information on medication reconciliations, medication recommendations, and comprehensive and targeted medication reviews conducted for patients.

![Diagram showing the relationship between objects in the Medication Management data model](https://developer.salesforce.com/media/health-cloud-dev-guide/healthcloud_medicationmgmt_erd.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/medication-management.html).

-   **[ActionPlanTemplateAssignment for Medication Management](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-mm-objects-actionplantemplateassignment.md)**  


    Represents the association of an action plan template with its related care plan template, goal, or problem definition.

-   **[CarePlan](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplan.md)**  


    Stores information about a care plan associated with a medication therapy review. Care plans are used to assign tasks to patients as part of medication therapy reviews. This object is available in API version 56.0 and later.

-   **[CarePlanActivity](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplanactivity.md)**  


    Represents a planned action that’s part of a care plan. For example, knowledge campaigns, physiotherapy appointments, medication regimens, etc. This object is a child object of CarePlan. This object is available in API version 56.0 and later.

-   **[CarePlanTemplate](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careplantemplate.md)**  


    Stores information about care plan template that’s used to define to-do lists for patients during medication therapy reviews. This object is available in API version 56.0 and later.

-   **[MedicationReconciliation](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-medicationreconciliation.md)**  


    Stores information about a medication reconciliation conducted for a patient This object is available in API version 54.0 and later.

-   **[MedicationTherapyReview](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-medicationtherapyreview.md)**  


    Stores information about a medication therapy review conducted for a patient. This object is available in API version 56.0 and later.

-   **[MedicationTherapyStmtReview](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-medicationtherapystmtreview.md)**  


    Represents a junction object between the Medication Therapy Review and Medication Statement objects. This object is available in API version 56.0 and later.

-   **[MedReconRecommendation](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-medreconrecommendation.md)**  


    Stores information about a medication recommendation and associates a recommendation to a medication reconciliation. This object is available in API version 54.0 and later.

-   **[MedReconStmtRecommendation](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-medreconstmtrecommendation.md)**  


    Associates a medication recommendation to a medication statement and medication reconciliation. This object is available in API version 54.0 and later.

-   **[MedTherapyStmtReviewIssue](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-medtherapystmtreviewissue.md)**  


    Represents a junction object between the Medication Therapy Statement Review and Clinical Detected Issue objects. This object is available in API version 56.0 and later.


