---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6b698db3de47708ab04b37bc1e881f35f0bb09d36136ac09a1cc3a6b7488d34
title: Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/psi-apis-resources.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/psi-apis-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fb2318215a499c7bd044902be2c520e86e231b1707598b678fda86356343a53
products:
  - Public Sector
---

# Resources

Here’s a list of Public Sector API resources.

-   **[Action Plan Templates (GET, POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-action-plan-template.md)**  


    API to create and get Action Plan Template items. An Action Plan Template has a default set of parameters required to create an Action Plan.

-   **[Benefit Disbursements (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-benefit-disbursement.md)**  


    Create benefit disbursements for a benefit session to disburse benefits to participants enrolled in the benefit session.

-   **[Benefit Sessions of a Care Plan (GET)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-get-benefirassignments-careplan.md)**  


    Get the details of benefit sessions enrolled by participants in a care plan.

-   **[Cancel File Upload](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-cancel-file-upload.md)**  


    This API sends a request to cancel the file upload process.

-   **[Care Plans (GET, PATCH)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-get-careplans-details.md)**  


    Retrieve the care plan details. Fetches benefit assignments and goal assignments associated with the given care plan. Update a care plan record.

-   **[Care Plans (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-create-careplans-records.md)**  


    Create care plan records. Associate benefit assignments and goal assignments when creating a care plan.

-   **[Care Plan Definitions (GET)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-get-care-plan-definitions.md)**  


    Retrieve details about a specified definition record that is related to goal definition and the benefits of a care plan.

-   **[Care Plan Templates (GET)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-get-careplan-template-child-records.md)**  


    Retrieve the care plan template details. Fetches the care plan template benefits and care plan template goals associated with the given care plan template.

-   **[Care Plan Templates (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-create-careplan-template-child-records.md)**  


    Create care plan template records. Associate the benefits and goals with the care plan template.

-   **[Claims (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-claims.md)**  


    Create multiple claims, each with claim items and supporting documents, in a single request.

-   **[Claims Submit (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-claims-submit.md)**  


    Use this resource to generate payment requests and payment request lines from claims.

-   **[Complete File Upload](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-complete-file-upload.md)**  


    This API sends a request to upload the files.

-   **[External Storage Search Status (GET)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-content-hub-external-search-status.md)**  


    Check whether external storage search is configured and available for the current org before you run a search.

-   **[Initiate File Upload](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-initiate-file-upload.md)**  


    This API sends a request to initiate a multi-part upload. It returns a response with an upload ID, which is a unique identifier for the multi-part upload. This identifier is optional for single part upload.

-   **[Integrated Application Benefit Amount Calculations (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-integrated-application-benefit-amount-calculations.md)**  


    Returns benefit amounts computed by the expression set for the selected benefits.

-   **[Integrated Application Data (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-integrated-application-data.md)**  


    Manages application data by creating, updating, or deleting records using the Context Service as the persistence strategy.

-   **[Integrated Application Eligible Benefits (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-integrated-application-eligible-benefits.md)**  


    Returns available benefits along with eligibility evaluation outcomes.

-   **[Intelligent Application Processing Extract (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-intelligent-application-processing-extract.md)**  


    Extract data from an uploaded file and create a DCI record.

-   **[Intelligent Application Processing Merge Extractions (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-intelligent-application-processing-merge-extractions.md)**  


    Merge extracted data from multiple documents.

-   **[Recompute Regulatory Transaction Fee (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-rtf-recompute-refund.md)**  


    Recompute, dispute, or cancel Regulatory Transaction Fees (RTFs). Adjustments can be positive or negative. The API creates a new RTF against the original RTF and a corresponding invoice for the adjusted amount. The original RTF is always set as the parent of the new RTF record.

-   **[Search External Storage (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-content-hub-external-search.md)**  


    Search content stored in external storage providers, such as Amazon Bedrock or Kendra, through the Lambda middleware, and return matching documents with pagination.

-   **[Tax Constituent Activity (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-tax-constituent-activity.md)**  


    Returns activity for the logged-in taxpayer for a single tax year. The response includes only the views and sub-views the request selects: filings, documents, payments, refunds, and assessments.

-   **[Tax Revenue Profile (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-tax-revenue-profile.md)**  


    Returns the logged-in taxpayer's display name and available filing years. This POST has no request body.


