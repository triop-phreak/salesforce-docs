---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8178f43b4f9278752a144dbab854fbbd9ae6567e736991a1f95b1122fc0c1c5f
title: IssueCreditMemo Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-issuecreditmemo/apex-namespace-issuecreditmemo.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-namespace-issuecreditmemo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f822dafb1715d83bd0aad4ade5f937a768024d3b083fb03e7129728775ee9dc5
products:
  - Revenue Cloud
---

# IssueCreditMemo Namespace

Issue credit memos from disputed invoices. Use this namespace to create and apply credit memos against invoices or invoice lines based on dispute adjustments.

You can access this namespace if Dispute Management is enabled in Billing.

The `IssueCreditMemo` namespace includes these classes.

-   **[CreditLineRequestInputRepresentations Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-issuecreditmemo/creditlinerequestinputrepresentations/apex-class-issuecreditmemo-creditlinerequestinputrepresentations.md#creditlinerequestinputrepresentations-class)**  


    Represents a single line-level credit request. Specifies the invoice line to credit, the amount to apply, and an optional description.

-   **[CreditRequestInputRepresentations Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-issuecreditmemo/creditrequestinputrepresentations/apex-class-issuecreditmemo-creditrequestinputrepresentations.md#creditrequestinputrepresentations-class)**  


    Represents a credit request for an invoice. Contains invoice and dispute identifiers, total credit amount, category, and line-level credit details for issuing a credit memo.

-   **[CreditResponseOutputRepresentations Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-issuecreditmemo/creditresponseoutputrepresentations/apex-class-issuecreditmemo-creditresponseoutputrepresentations.md#creditresponseoutputrepresentations-class)**  


    Represents the result of a credit memo operation. Indicates success or failure and any additional information or message.


