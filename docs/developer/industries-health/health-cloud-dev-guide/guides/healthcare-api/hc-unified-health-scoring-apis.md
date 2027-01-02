---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13069964772f64f45a924c37df76084da8a4263cbab818e4ebeb73bd6b21f40e
title: Unified Health Scoring
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-unified-health-scoring-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-unified-health-scoring-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23401d1617017b87111a99562122768dd6b45edc7994d626be5d2e87942dbfd5
products:
  - Health
---

# Unified Health Scoring

Unified Health Scoring (UHS) assists payers and providers by giving them a holistic view into their patients’ health profiles.

This view helps them identify the trends in a patient’s health, and use that information to better strategize their care for better outcomes and engagement.

## Available Resources

|Resource|Description|
|--------|-----------|
|[`/connect/health/scores/synchronization`](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/resources/health-scores/connect-resources-trigger-scores-sync.md)|Synchronize the calculated score from the Customer Data Platform for a given score category.|
|[`/connect/health/scores/synchronization/status/${scoreCategory}`](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/resources/health-scores/connect-resources-get-sync-status.md)|Fetch the synchronization status for a given score category.|

-   **[Synchronization](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/resources/health-scores/connect-resources-trigger-scores-sync.md)**  


    Synchronize the calculated score from the Data Cloud for a given score category. The fetched scores are stored in the HealthScore object.

-   **[Synchronization Status](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/resources/health-scores/connect-resources-get-sync-status.md)**  


    Fetch the synchronization status for a given score category.


