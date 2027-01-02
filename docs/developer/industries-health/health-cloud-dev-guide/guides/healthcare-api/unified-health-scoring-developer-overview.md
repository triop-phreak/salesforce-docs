---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be99b2be292a72a6324b8bea4df054ba16e6a6722b25d3799dace7a8a622919d
title: Unified Health Scoring
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/unified-health-scoring-developer-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/unified-health-scoring-developer-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1864e736e52907fb6f42a4ebba877a8335bb61858cd7255216f2e420e2fef8b6
products:
  - Health
---

# Unified Health Scoring

The Unified Health Scoring data model provides three objects, three tooling APIs, and a metadata type with two subtypes. Use these objects to implement the feature in your Health Cloud org.

|Required Editions|
|-----------------|
|Available in: **Enterprise** and **Unlimited** Editions with Health Cloud|

The Unified Health Scoring data model can be further divided into two sub-data models—The Score data model and the Actions data model.

**Score Data Model**

The Score data model stores and processes information used for the Score List for Unified Health Scoring and Score Details for Unified Health Scoring components.

![An ERD for the Score data model in Unified Health Scoring.](https://developer.salesforce.com/media/health-cloud-dev-guide/hc_uhs_dm_score.png)

Records are pulled into Data Cloud from Health Cloud using data streams, and these records are stored in Custom Data Model Objects in Data Cloud. This information is then processed into scores using Calculated Insights, and the Score Synchronization pulls those scores from Data Cloud and inserts them into the `HealthScore` object in Health Cloud.

**Actions Data Model**

The Actions data model supports displaying contextual prompts for users to act on in the Dynamic Actions for Unified Health Scoring component. Add a custom lookup on Account, Contact, or Lead that references `ActionVisibility`, and then add custom fields on `ActionVisibility` as required. Use a data processing solution of your choice to populate data in `ActionVisibility` and link those records to accounts, contacts, or leads using custom triggers. Once that’s set up, you can configure the Dynamic Action for Unified Health Scoring component to display actions based on the information you have access to via `ActionVisibility`. Actions triggered from this object are logged in `HealthScoreActionLog`.

![An ERD for the ACtions data model in Unified Health Scoring.](https://developer.salesforce.com/media/health-cloud-dev-guide/hc_uhs_dm_actions.png)

-   **[ActionVisibility](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-actionvisibility.md)**  


    This object serves as a junction to connect Account or Contact to other objects so that information in those other object can be used to define visibility rules for actions in the Dynamic Actions for Unified Health Scoring component. This object is available in API version 55.0 and later.

-   **[HealthScore](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-healthscore.md)**  


    Represents a subject’s score for a specific score category. This object is available in API version 55.0 and later.

-   **[HealthScoreActionLog](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-healthscoreactionlog.md)**  


    Represents the log of actions triggered from the Dynamic Actions for Unified Health Scoring component in the Unified Health Scoring feature. This object is available in API version 55.0 and later.


