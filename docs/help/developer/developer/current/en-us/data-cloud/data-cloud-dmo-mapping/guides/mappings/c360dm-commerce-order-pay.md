---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 697581994f167e132e7fa440742969336e9fb5dfbff78d1efe170540973e2319
title: "Commerce: Order Payment Summary Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-order-pay.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-order-pay.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a9dfe602679238d6503820dc8135b72daa16bab735ef813bef18519f576307d
products:
  - Data 360
---
# Commerce: Order Payment Summary Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Order Payment Summary data is about one or more payments that have the same payment method applied to a single sales order.

## DLO to DMO Mapping

These data mappings relate to the OrderPaymentSummary object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field                   | DLO Field Data Type | DMO                      | DMO Field Name                |
| --------------------------- | ------------------- | ------------------------ | ----------------------------- |
| Id                          | ID                  | SalesOrderPaymentSummary | id                            |
| OrderSummaryId              | reference           | SalesOrderPaymentSummary | SalesOrderId                  |
| CurrencyIsoCode             | picklist            | SalesOrderPaymentSummary | PaymentAmountCurrency         |
| Method                      | string              | SalesOrderPaymentSummary | Name                          |
| PaymentMethodId             | reference           | SalesOrderPaymentSummary | PaymentMethodId               |
| SystemModstamp              | dateTime            | SalesOrderPaymentSummary | SystemModstamp                |
| AuthorizationReversalAmount | currency            | SalesOrderPaymentSummary | AuthorizationReversalAmount   |
| AuthorizationAmount         | currency            | SalesOrderPaymentSummary | AuthorizationAmount           |
| CapturedAmount              | currency            | SalesOrderPaymentSummary | CapturedAmount                |
| BalanceAmount               | currency            | SalesOrderPaymentSummary | AvailableToApplyBalanceAmount |
