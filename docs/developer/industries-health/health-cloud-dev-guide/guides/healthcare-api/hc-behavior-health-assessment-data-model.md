---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9ad35f14f8ecc644895f6a903af8ae25a2dcbb33bf775bade5f63194c55fa9f
title: Health Assessments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-behavior-health-assessment-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-behavior-health-assessment-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b247df0dc535723f15dc0b579f6da94cec64109628747789fabe099cb7f483fb
products:
  - Health
---

# Health Assessments

Health Cloud Assessments use the power of Discovery Framework and OmniStudio to build more complex questionnaire paths.

|Required Editions|
|-----------------|
|Available in: **Enterprise** and **Unlimited** editions with Health Cloud|

The health assessments data model represents the system to create an assessment envelope and assessment envelope item to provide patients access to the assigned assessments. The Assessment standard objects are visible to users with the Health Cloud and the Health Cloud Platform permission set licenses and the Health Cloud Permission Set License permission set. Available in API version 57.0 and later.

-   **[AssessmentEnvelope](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-assessmentenvelope.md)**  


    Represents information about an envelope that contains the assessments related to a user. For example, you can create an envelope that contains assessments for a patient or a caregiver related to depression or anxiety. This object is available in API version 58.0 and later.

-   **[AssessmentEnvelopeItem](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-assessmentenvelopeitem.md)**  


    Represents information about an item in an envelope that contains the assessments related to a user. For example, you can create an item that contains an assessment for depression or anxiety. This object is available in API version 58.0 and later.


