---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddf2c7fc5c283e4554094fbcaec8943b1a0fcb443a5424817a08524fb08601ed
title: Contract Lifecycle Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-contract-lifecycle-management.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-contract-lifecycle-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 275eb13fbca74eb9a8d3d791fb2bb6f6231de2ccc22039b0d1df0abf68a97973
products:
  - Insurance
---

# Contract Lifecycle Management

Issue, endorse, and renew group benefits contracts.

-   **[Endorse Contract (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-endorse-contract.md)**  


    Create an endorsed contract version from a quote for mid-term adjustments. This API shortens the existing contract, creates a new version of the contract and contract group plan records along with their associated attributes based on the finalized endorsement quote, and links both versions.

-   **[Issue Contract From Quote (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-issue-contract.md)**  


    Create a contract from a quote synchronously, along with contract group plans and attributes, based on the quote configuration for new business.

-   **[Issue Contract From Quote Asynchronous (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-create-contract-from-quote.md)**  


    Create a group benefits contract from a quote. This API supports asynchronous operation for long-running conversions.

-   **[Renew Contract (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-renew-contract.md)**  


    Create a renewed insurance contract from a renewal quote, carrying forward the applicable contract details and line items for the next coverage term.


