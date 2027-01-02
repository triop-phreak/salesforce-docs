---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b464f13cd604a6e4d98a0a0a6ad57543a46171f4bd962404c7bb0d9e39bd8126
title: Public Sector Standard Invocable Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/psc-standard-invocable-action-api-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/psc-standard-invocable-action-api-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96077dbc202759a9dd3a02801597962cb72662d72dc3d0c897fb2c97e8e1b8ef
products:
  - Public Sector
---

# Public Sector Standard Invocable Actions

Use invocable actions to retrieve a taxpayer profile and tax-year activity, create benefit disbursements, generate payment instructions, run record aggregation batch jobs, search file content stored in Amazon S3, and enqueue recruitment postings to generate candidate leads.

-   **[Benefit Disbursement Action](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-benefit-disbursement.md)**  


    Create a benefit disbursement for an eligible benefit assignment. For example, create a benefit disbursement request to offer monetary benefits through direct cash assistance or subsidies.

-   **[Bulk Enqueue Postings to Generate Leads Action](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-bulk-enqueue-postings-to-generate-leads.md)**  


    Enqueues recruitment posting IDs so that candidate leads are generated asynchronously.

-   **[Generate Payment Instructions Action](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-generate-payment.md)**  


    Generates payment instructions, based on source record IDs. Supports claims, payment requests, and benefit disbursements as source records.

-   **[Run Record Aggregation Batch Processing Definition Action](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-run-record-aggregation-batch-processing-definition.md)**  


    Runs a Data Processing Engine definition to process an asynchronous batch job that creates or updates record aggregation results.

-   **[Search Content on External Storage Action](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-search-content-on-external-storage.md)**  


    Searches content stored in files, including images, audio recordings, video footage, and PDF documents that are stored in external storage systems, and returns matching files with specific citations.

-   **[Get Taxpayer Profile Action](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-get-taxpayer-profile.md)**  


    Returns the logged-in taxpayer's display name and the tax years that have filings.

-   **[Get Taxpayer Profile Action](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-get-taxpayer-activity.md)**  


    Returns the logged-in taxpayer's display name and the tax years that have filings.


**See Also**  


-   [*Actions Developer Guide*: Introducing Actions](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_intro.htm)

-   [*REST API Developer Guide*: Invocable Actions Standard](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_actions_invocable_standard.htm)

