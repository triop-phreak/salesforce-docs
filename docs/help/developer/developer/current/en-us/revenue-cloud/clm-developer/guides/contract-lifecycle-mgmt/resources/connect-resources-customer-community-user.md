---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 374708403497a0f6ecd7562ecc5216d647c4e67eb842f3a9d6f096d50e2dfecb
title: Customer Community Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/connect-resources-customer-community-user.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-customer-community-user.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d87594be7f0c3e7da68969523447fb94a7717bcb34e2ae856821729069c146d3
products:
  - Salesforce Contracts
---

# Customer Community Resources

Manage document control for Customer Community (CC) users by using Salesforce's Contract Lifecycle Management (CLM). Using CLM, CC users can securely access the most recent contract document versions. Use the Contract Document Version resource to streamline document sharing for external reviews and digital signing, ensuring access is granted only for the latest and relevant contract versions in compliance with the user's account and contract status.

Available resources are:

|Resource|Description|
|--------|-----------|
|[`/connect/clm/cc/contract/${contractId}/contract-document-version` (GET)](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-cc-user-contract-doc-version.md)|Get latest details of a contract document version based on a contract ID.|
|[`/connect/clm/cc/documentRecipient?contractDocumentVersion=${contractDocumentVersionId}` (GET)](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-document-recipient.md)|Fetch recipient status for contract document versions to monitor e-signature progress and identify decline reasons.|

-   **[Contract Document Version for Customer Community User (GET)](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-cc-user-contract-doc-version.md)**  


    Get latest details of a contract document version based on a contract ID.

-   **[Document Recipient (GET)](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-document-recipient.md)**  


    Fetch recipient status for contract document versions to monitor e-signature progress and identify decline reasons.


