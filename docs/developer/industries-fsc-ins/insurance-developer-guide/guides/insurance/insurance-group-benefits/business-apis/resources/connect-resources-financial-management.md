---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87e44a0d0568c25fed2d06535659bd89cd6caa61e4c8ee097085c6eb9856710f
title: Financial Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-financial-management.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-financial-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 877f413492fe1847111cba9c792d57bec8de22401d7d7b4703fbc506d30e19e7
products:
  - Insurance
---

# Financial Management

Rate quotes and members, compare census prices, and generate contract transactions.

-   **[Generate Insurance Contract Transactions (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-generate-contract-transactions.md)**  


    Generate contract-level transaction details for a group benefits contract over a specified date range. The API groups existing policy transactions into InsuranceContractTrxn (header) and InsuranceContractTrxnDetail (line item) records. This API runs asynchronously and returns a job ID to track the job status.

-   **[Group Census Cost Impact before Policy Operation (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-group-census-price-comparisons.md)**  


    Compare the previous and the current cost for a group census for one member and its associated dependents, or the summary for the entire census, to view the impact of enrollment, adjustment, or renewal before it's finalized. The comparison can cover a single product category or all product categories. You can also compare plan attributes by using this API. By default, the API returns the price comparison details. Set `fetchAttributes` to `true` to retrieve plan attribute differences instead of price comparison details.

-   **[Insurance Group Rating (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-group-rating.md)**  


    Rate a group benefits quote to calculate premiums for all quote line items. Rate specific root plans to calculate premiums for their associated quote line items.

-   **[Insurance Member Rating (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-individual-members-rating.md)**  


    Calculate pricing along with employee and employer contribution for individual members of a group census based on plan and coverages within the plan.


