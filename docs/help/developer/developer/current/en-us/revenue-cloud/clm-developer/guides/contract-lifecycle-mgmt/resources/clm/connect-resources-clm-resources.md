---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 214ae7a0721c560241578b5e8fbd9d614bcb58aa393908a047c9dc3b2978368b
title: CLM Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clm/connect-resources-clm-resources.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-clm-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c12a7d49d3b698e60454a9cf58f40ba205b4ac8667a63e296fae201fee30a2c
products:
  - Salesforce Contracts
---

# CLM Resources

Manage Salesforce Contracts CLM resources. Check in and check out a contract document. Get and delete content document details. Execute actions for a contract based on the status. Update and create contracts. Get and create contract document versions. Get the status of document generation process. Get the list of configured templates for a usage type. Get a list of actions possible for a particular contract. Lock and unlock an active contract document version. Change a template in a contract document version.

Available resources are:

|Resource|Description|
|--------|-----------|
|[`/connect/clm/contract-document-version/$CONTRACT_DOCUMENT_VERSION_ID/​checkIn`](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-checkin-doc-version.md)|Check in a contract document version using contract document version ID.|
|[`/connect/clm/contract-document-version/$CONTRACT_DOCUMENT_VERSION_ID/​checkout`](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-checkout-doc-version.md)|Check out a contract document version for modification.|
|[`/connect/clm/contract-document-version/$CONTRACT_DOCUMENT_VERSION_ID/​content-documents`](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-content-document-details.md)|Get content document details associated with a contract document version.|
|[`/connect/clm/contract/$CONTRACT_ID`](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-contract-actions.md)|Execute possible actions for a contract based on the status. Actions can trigger work flows and change the status for a contract.|
|[`/connect/clm/contract`](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-contracts.md)|Update and create contracts using the object ID.|
|[`/connect/clm/contract/$CONTRACT_ID/​contract-document-version`](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-details-doc-version.md)|Get and create contract document versions.|
|[`/connect/clm/document-generation-process/status`](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-doc-generation-process.md)|Get the status of document generation process for a given contract document version ID.|
|[`/connect/clm/document-template`](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-doc-template.md)|Get the list of configured templates for a usage type.|
|[`/connect/clm/contract/$CONTRACT_ID/contract-actions`](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-list-of-contract-actions.md)|Get the list of actions possible for a particular contract.|
|[`/connect/clm/contract-document-version/$CONTRACT_DOCUMENT_VERSION_ID/​lock`](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-lock-doc-version.md)|Lock an active contract document version for modification.|
|[`/connect/clm/contract-document-version/$CONTRACT_DOCUMENT_VERSION_ID/​unlock`](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-unlock-doc-version.md)|Unlock latest contract document version.|
|[`/connect/clm/contract-document-version/$CONTRACT_DOCUMENT_VERSION_ID`](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-template-doc-version.md)|Change the template in a contract document version.|

-   **[Check In Contract Document Version](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-checkin-doc-version.md)**  


    Check in a contract document version using contract document version ID.

-   **[Check Out Contract Document Version](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-checkout-doc-version.md)**  


    Check out a contract document version for modification.

-   **[Content Document Details (GET, DELETE, PATCH)](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-content-document-details.md)**  


    Get content document details associated with a contract document version. Delete content document details associated with a contract document version. Update the content document details associated with a contract document version.

-   **[Contracts (PATCH, POST)](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-contracts.md)**  


    Update and create contracts using the object ID.

-   **[Contract Actions](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-contract-actions.md)**  


    Execute possible actions for a contract based on the status. Actions can trigger work flows and change the status for a contract.

-   **[Contract Document Risk Analysis](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-contract-risk-analysis.md)**  


    Start an asynchronous risk analysis for a contract document version, or get the status and results of the most recent risk analysis run.

-   **[Contract Document Version Template](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-template-doc-version.md)**  


    Change the template in a contract document version.

-   **[Details of Contract Document Versions](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-details-doc-version.md)**  


    Get and create contract document versions.

-   **[Document Generation Process](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-doc-generation-process.md)**  


    Get the status of document generation process for a given contract document version ID.

-   **[Document Template](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-doc-template.md)**  


    Get the list of configured templates for a usage type.

-   **[List of Contract Actions](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-list-of-contract-actions.md)**  


    Get the list of actions possible for a particular contract.

-   **[Lock Document Version](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-lock-doc-version.md)**  


    Lock an active contract document version for modification.

-   **[Unlock Document Version](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-unlock-doc-version.md)**  


    Unlock latest contract document version.


