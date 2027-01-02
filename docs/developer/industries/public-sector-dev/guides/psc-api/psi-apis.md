---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14dba5a5fa2d4e9e3c8f267a23db71d31cc837ecef251cd613346986a1ae14c8
title: Public Sector APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/psi-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/psi-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 595a0c298c041eefa7c3eca22ef60ef24f55e6ce2eac11332260d0bfd2197971
products:
  - Public Sector
---

# Public Sector APIs

Use the Public Sector APIs to manage care plans, tax and revenue, claims, and integrated benefit application.

## Special Access Rules

To use care plans, users need the Care Plans Access and Benefit Management Access permission sets. To use tax and revenue features, users need the Tax and Revenue Management permission sets.

## Available Resources

|Resource|Description|
|--------|-----------|
|[`/connect/careplan/care-plans`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-create-careplans-records.md)|Use the POST request to create care plan records.|
|[`/connect/careplan/care-plans/${carePlanId}`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-get-careplans-details.md)|Use the PATCH request to update a care plan record.|
|[`/connect/careplan/care-plans/${carePlanId}`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-get-careplans-details.md)|Use the GET request to retrieve the care plan details.|
|[`/connect/careplan/careplan-templates/​${carePlanTemplateId}/actions/${actionType}`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-create-careplan-template-child-records.md)|Use the POST request to create care plan template records.|
|[`/connect/careplan/careplan-templates/​${carePlanTemplateId}`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-get-careplan-template-child-records.md)|Use the GET request to retrieve the care plan template details.|
|[`/connect/careplan/definitions/${definitionId}`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-get-care-plan-definitions.md)|Use the GET request to retrieve details about a specified definition record that is related to goal definition and the benefits of a care plan.|
|[`/connect/contenthub-externalsearch/search`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-content-hub-external-search.md)|Use the POST request to search content stored in external storage providers and return matching documents with pagination.|
|[`/connect/contenthub-externalsearch/status`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-content-hub-external-search-status.md)|Use the GET request to check whether external storage search is configured and available for the current org.|
|[`/connect/intelligent-application-processing/extract`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-intelligent-application-processing-extract.md)|Use the POST request to extract data from an uploaded file and create a DCI record.|
|[`/connect/intelligent-application-processing/merge-extractions`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-intelligent-application-processing-merge-extractions.md)|Use the POST request to merge extracted data from multiple documents.|
|[`/connect/integrated-application/application-data`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-integrated-application-data.md)|Use the POST request to create, update, or delete application data records.|
|[`/connect/integrated-application/benefit-amount-calculations`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-integrated-application-benefit-amount-calculations.md)|Use the POST request to return benefit amounts computed by the expression set for the selected benefits.|
|[`/connect/integrated-application/eligible-benefits`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-integrated-application-eligible-benefits.md)|Use the POST request to return available benefits along with eligibility evaluation outcomes.|
|[`/connect/outbound-payments/claims`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-claims.md)|Use the POST request to create multiple claims, each with claim items and supporting documents, in a single request.|
|[`/connect/public-sector/tax-revenue/tax-account/profile`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-tax-revenue-profile.md)|Use the POST request to return a taxpayer's profile including name and available filing years. The request body is empty. The logged-in user determines the taxpayer.|
|[`/connect/public-sector/tax-revenue/tax-account/activities`](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-tax-constituent-activity.md)|Use the POST request to return a representation of a taxpayer's activity for a single tax year, scoped by requested views. The logged-in user determines the taxpayer. Only selected views and sub-views are returned.|

-   **[REST Reference](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/psi-apis-rest-references.md)**  


    You can access Public Sector APIs using REST endpoints. These REST APIs follow similar conventions as Connect REST APIs.


