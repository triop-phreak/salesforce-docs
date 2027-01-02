---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96d56aedf7d4b389c6fbe80bcb6ddb7efdc3cb5a72536ca630489d36b5f4f577
title: Create and Synchronize Rule-Based Hierarchies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/fsc-flexible-hierarchy-rule-based-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-flexible-hierarchy-rule-based-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c3d8e2900b6bc82043c42b924084c993ae7d2665e3a836ac5751eee81c340b6
products:
  - Financial Services
---

# Create and Synchronize Rule-Based Hierarchies

Use these resources to get the root records that match a relationship graph definition, create or update flexible hierarchies asynchronously by applying the rules of a relationship graph definition, and check whether rule-based hierarchies are synchronized with their source data.

-   **[Flexible Hierarchy Root Records (GET)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-root-records.md)**  


    Get the records that match the root filter defined in a relationship graph definition. Use this API to preview the records that are eligible for rule-based hierarchy creation before starting a hierarchy generation job.

-   **[Flexible Hierarchy Apply Rules (POST)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-apply-rules.md)**  


    Create new flexible hierarchies or update existing hierarchies asynchronously by applying the rules defined in a relationship graph definition. Use the `operationMode` parameter to create hierarchies for matching root records or to re-apply the rules so that existing hierarchies stay in sync with the source data. This API runs asynchronously and returns an ID to track the request.

-   **[Flexible Hierarchy Check Synchronization (POST)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-check-sync.md)**  


    Evaluate whether one or more rule-based flexible hierarchies are synchronized with their source data. This API runs asynchronously and returns a request ID that you can use to track the evaluation through the job run and job run item resources.
