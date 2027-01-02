---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf514246825c64590e2f32e88268592482696926840474d7c6a34c905b249731
title: Flow for Insurance Quoting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/metadata-types/insurance-quoting-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-quoting-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 428efb7e94e22e234bc0efccf4f54d349fb672f1396c1fde5831c40255713d76
products:
  - Insurance
---

# Flow for Insurance Quoting

Represents the metadata associated with a flow. Use Flow to create an application that takes users through a series of pages to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Insurance Quoting exposes additional actionType values for the FlowActionCall Metadata type.

### actionType

-   **Field Type**: InvocableActionType (enumeration of type string)
-   **Description**: Required.

    The action type. Additional valid values only for Insurance Quoting include:

    -   `addEligibleInsuranceClauses`—Add eligible insurance clauses to a quote or context. You must specify either a quote ID or a context ID, and either an instance key or a quote line item ID along with insurance product clause details.
    -   `createInsuranceQuote`—Create an Insurance quote by using a context ID or a set of user inputs that represent quote details.
    -   `createInsuranceRating`—Create a runtime context that contains the details to create a quote.
    -   `generateInsuranceClauses`—Generate insurance clauses based on the specified quote and context information. You must specify either quote ID or context ID to generate insurance clauses.
    -   `getEligibleInsuranceClauses`—Get eligible insurance clauses based on quote ID and context ID. You must specify either a quote ID or a context ID, and either an instance key or a quote line item ID to get the eligible insurance clauses.
    -   `getInsuranceQuoteDetails`—Get the details of an insurance quote.
    -   `getInsuranceRatingInput`—Get the rating input data for the insurance products to support the pricing calculations and coverage analysis.
    -   `repriceInsuranceProduct`—Recalculate the price of Insurance products based on user inputs.
    -   `repriceInsuranceProduct`—Recalculate the price of insurance products based on user inputs.
    -   `updateInsuranceQuote`—Update an existing insurance quote by adding, updating, or deleting nodes and optionally executing pricing and rules.

