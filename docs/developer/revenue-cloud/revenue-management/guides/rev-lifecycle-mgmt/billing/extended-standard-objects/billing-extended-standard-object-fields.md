---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30ca5016621837d552a8f0c23469d3dd43acdf29886c6ba82f638445cb26a8cb
title: Billing Fields on Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/extended-standard-objects/billing-extended-standard-object-fields.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-extended-standard-object-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c22be2a5209c89ddf0666c3f520617dd48b0a925a03401e75cf230cfcdf5904
products:
  - Revenue Cloud
---

# Billing Fields on Standard Objects

Billing adds standard fields to some standard Salesforce objects of other features to represent information specific to Billing. These fields are available only in orgs where Billing is enabled.

-   **[Billing Fields on AccountBillingAccount](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billling-sforce-api-objects-accountbillingaccount.md)**  


    Standard fields extend the AccountBillingAccount object for use in Billing to represent information about default billing accounts. This object is available in API version 63.0 and later.

-   **[Billing Fields on AssetActionSource](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-assetactionsource.md)**  


    Standard fields extend the AssetActionSource object for use in Billing to represent information about the billing term.

-   **[Billing Fields on BillingAccount](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billling-sforce-api-objects-billingaccount.md)**  


    Standard fields extend the BillingAccount object for use in Billing to represent information about the billing suspension date and the billing resumption date. This object is available in API version 63.0 and later.

-   **[Billing Fields on CollectionPlan](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-collectionplan.md)**  


    Standard fields extend the CollectionPlan object for use in Billing to represent information about the total invoice balance. This object is available in API version 64.0 and later.

-   **[Billing Fields on CollectionPlanItem](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-collectionplanitem.md)**  


    Standard fields extend the CollectionPlanItem object for use in Billing to represent information about the invoice balance. This object is available in API version 64.0 and later.

-   **[Billing Fields on ExpressionSet](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-expressionset.md)**  


    Standard fields extend the ExpressionSet object for use in Billing. These fields represent information about an expression set that performs a series of calculations by using lookups and user-defined variables and constants to calculate taxes. This object is available in API version 66.0 and later.

-   **[Billing Fields on Dispute](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-dispute.md)**  


    Represents the details of a billing dispute that involves one invoice and one or more disputed invoice lines. The details include the disputed amount, the approved amount, and the dispute type, subtype and status. This object is available in API version 66.0 and later.

-   **[Billing Fields on DisputeItem](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-disputeitem.md)**  


    Represents a specific invoice line or charge that’s being disputed. The details include the total transaction amount, transaction date, disputed amount, reason, and status of the dispute. This object is available in API version 66.0 and later.

-   **[Billing Fields on OrderItem](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-orderitem.md)**  


    Standard fields extend the OrderItem object for use in Billing to represent information about the billing term.

-   **[Billing Fields on Payment](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-payment.md)**  


    Standard fields extend the Payment object for use in Billing to represent information about corporate currency, transaction amounts in corporate currency, and accounting periods for legal entities. This object is available in API version 64.0 and later.

-   **[Billing Fields on PaymentLineInvoice](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-paymentlineinvoice.md)**  


    Standard fields extend the PaymentLineInvoice object for use in Billing to represent information about legal entities and legal entity accounting periods. This object is available in API version 64.0 and later.

-   **[Billing Fields on QuoteLineItem](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-quotelineitem.md)**  


    Standard fields extend the QuoteLineItem object for use in Billing to represent information about the billing term.

-   **[Billing Fields on Refund](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-refund.md)**  


    Standard fields extend the Refund object for use in Billing to represent information about corporate currency, transaction amounts in corporate currency, and accounting periods for legal entities. This object is available in API version 64.0 and later.

-   **[Billing Fields on RefundLinePayment](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-refund-line-payment.md)**  


    Standard fields extend the Refund Line Payment object for use in Billing to represent information about accounting periods for legal entities. This object is available in API version 64.0 and later.

-   **[Billing Fields on TaxRate](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-taxrate.md)**  


    Standard fields extend the TaxRate object for use in Billing. These fields represent information about the tax rate for a transaction that's determined by the applicable tax code and country. This object is available in API version 66.0 and later.

-   **[Billing Fields on TransactionJournal](https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-transactionjournal.md)**  


    Standard fields extend the TransactionJournal object for use in Billing to represent information about the general ledger accounts for billing transactions. This object is available in API version 63.0 and later.


