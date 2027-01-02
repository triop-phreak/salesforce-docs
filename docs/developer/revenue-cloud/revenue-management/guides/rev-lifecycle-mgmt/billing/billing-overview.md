---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b89f055e26f866cd70e9bc0120e0fe1f94f1003b9ab2e652c0e8625a06da7e2e
title: Billing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/billing-overview.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29829327bc78c2946b9124aaec40c7fa4c64e777ba27323d4812b9419562cf46
products:
  - Revenue Cloud
---

# Billing

Automate processes related to billing, credit application, and invoice generation. Generate billing schedules by using context service, and create invoices from a billing schedule.

|Required Editions|
|-----------------|
|Available in: Lightning Experience|
|Available in: **Enterprise**, **Unlimited**, and **Developer** Editions|

-   **[Billing Standard Objects](https://developer.salesforce.com/docs/revenue/revenue-management/guide/standard-objects/billing-std-objects-parent.md)**  


    The Billing data model provides objects and fields to manage billing and tax configurations, credit memos, and invoices, and accounting periods for legal entities.

-   **[Billing Fields on Standard Objects](https://developer.salesforce.com/docs/revenue/revenue-management/guide/extended-standard-objects/billing-extended-standard-object-fields.md)**  


    Billing adds standard fields to some standard Salesforce objects of other features to represent information specific to Billing. These fields are available only in orgs where Billing is enabled.

-   **[Salesforce Payments Objects in Billing](https://developer.salesforce.com/docs/revenue/revenue-management/guide/standard-objects/billing-payments-objects.md)**  


    Billing provides access to some standard Salesforce Payments objects that you can use to authorize payments, connect to an external payment gateway, group all the payment transactions that are processed for a particular transaction, and store payment methods. You can access these objects with the Revenue Cloud Billing license.

-   **[Billing Platform Events](https://developer.salesforce.com/docs/revenue/revenue-management/guide/platform-events/billing-pfrm-evnt-parent.md)**  


    Salesforce publishes standard platform events in response to an action that occurred in the org or to report errors. For example, the InvoiceProcessedEvent platform event sends notification to the customer when the billing invoice activity is complete. You can subscribe to a standard platform event by using the subscription mechanism that the event supports.

-   **[Billing Standard Invocable Actions](https://developer.salesforce.com/docs/revenue/revenue-management/guide/invocable-actions/billing-invocable-actions-parent.md)**  


    Use standard invocable actions to automate processes such as credit application, billing schedules creation, and invoice management.

-   **[Billing Business APIs](https://developer.salesforce.com/docs/revenue/revenue-management/guide/business-apis/billing-business-api-overview.md)**  


    Use the Billing Business APIs to manage credit application and to handle billing scenarios.

-   **[Billing Apex Reference](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-reference/billing-apex-reference.md)**  


    Billing provides the `ConnectApi` namespace (also called Connect in Apex) that contains classes for accessing the same capabilities that are available in the Billing Business APIs. Additionally, you can use other built-in Apex classes and interfaces grouped by namespace.

-   **[Billing Metadata API Types](https://developer.salesforce.com/docs/revenue/revenue-management/guide/metadata-types/billing-metadata-api-parent.md)**  


    Metadata API enables you to access some types and feature settings that you can customize in the user interface.


**See Also**  


-   [*Salesforce Help*: Assign Permissions to Access Billing Features](https://help.salesforce.com/s/articleView?id=ind.billing_permission_sets.htm&type=5)

