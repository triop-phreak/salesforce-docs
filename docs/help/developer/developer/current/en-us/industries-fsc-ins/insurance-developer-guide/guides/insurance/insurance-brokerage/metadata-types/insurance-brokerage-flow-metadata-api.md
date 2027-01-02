---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9572221503f2ebb5a10d06f68a8afecd399e1ee4c7655b28f43fbcd701cdd782
title: Flow for Insurance Brokerage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/metadata-types/insurance-brokerage-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-brokerage-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6b7ecbbdbf082a825ce6e8eb7f92af00d0d3e545e38361dace952499491bb6e
products:
  - Insurance
---

# Flow for Insurance Brokerage

Represents the metadata associated with a flow. Use Flow to create an application that takes users through a series of pages to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Insurance Brokerage exposes additional actionType values for the FlowActionCall Metadata type.

### actionType

-   **Field Type**: InvocableActionType (enumeration of type string)
-   **Description**: Required.

    The action type. Additional valid values only for Insurance Brokerage include:

    -   `computeProducerSplits`—Compute the producer splits for the producers associated with an Insurance Policy, for a Commission Statement Line Item.
    -   `createProducerCommissions`—Create records for the commissions that producers receive for the insurance policy associated with the specified commission statement line item, and update the commission statement line item record status.
    -   `findInsurancePolicy`—Get the insurance policy associated with a commission statement line item that matches the specified criteria, and update the status of the commission statement line item record.

