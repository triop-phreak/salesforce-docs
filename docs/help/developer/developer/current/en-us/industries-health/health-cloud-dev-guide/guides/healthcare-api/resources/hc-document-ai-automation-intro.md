---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32eecb23a69dda84e9f37a1ef0d1f5f0fce749029df9b44e68072eaf6d5040aa
title: Document AI Automation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/hc-document-ai-automation-intro.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-document-ai-automation-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07c77829410926c8c4dbcf7b8a041758f44700e2e38d531bb4a460732a3cf7ac
products:
  - Health
---

# Document AI Automation

Leverage the generative AI capabilities of Document AI Automation to automatically extract data from PDFs, such as lab reports and disease definitions, and convert it into structured Health Cloud records. Focus on critical tasks by reducing manual data entry efforts, and ensure consistent case intake and disease data management, facilitating faster follow-up and investigation. Use these resources to leverage Document AI Automation:

-   **[Document Template Match](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resource-document-template-match.md)**  


    Automatically identifies the Document AI Automation template for a specified document.

-   **[Extract Document Data (POST)](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-extract-document-data.md)**  


    Synchronously extracts unstructured file data using an intelligent ingestion template.

-   **[Transform Extracted Data (POST)](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-transform-extracted-data.md)**  


    Transforms stringified JSON extraction outputs into organized object mapping parameters synchronously.

-   **[Post Transform Data Processing (POST)](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-post-transform-processing.md)**  


    Synchronously runs custom post-processing layout adjustments on transformed hierarchical models.

-   **[Save Transformed Records (POST)](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-save-transformed-records.md)**  


    Synchronously commits structured object tree models directly to core database layers.

-   **[Post Save Operations (POST)](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-post-save.md)**  


    Launches downstream notification alerts and validation calculations against saved objects.


