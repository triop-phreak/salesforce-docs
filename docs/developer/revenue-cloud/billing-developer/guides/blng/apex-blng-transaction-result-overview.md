---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da7ec3830db209b60f21b9883c79e7660bd49d7329afc87c4938da9a9fdb6b43
title: Mapping Gateway Responses to Payment Transactions with TransactionResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-transaction-result-overview.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-transaction-result-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e942338ba0dac96579fb1be777f2db3779fd96882093ba656f9bb4785e37c3f
products:
  - Salesforce Billing
---

# Mapping Gateway Responses to Payment Transactions with TransactionResult

The `TransactionResult` class contains a list of information that the payment gateway sends in response to a transaction request. For charge transactions, your payment gateway package evaluates this information and maps it to a Payment Transaction record in Salesforce Billing.

For complete reference information on the `TransactionResult` class’s methods and parameters, review [TransactionResult Class](https://developer.salesforce.com/docs/revenue/billing-developer/guide/transactionresult/apex-class-blng-transactionresult.md).

`TransactionResult` methods map their output to specific fields on the payment transaction object.

**note:** The payment gateway package doesn’t create a payment transaction for tokenization and refund transactions.

|Field Label|API Name|TransactionResult Method|
|-----------|--------|------------------------|
|Card Code Response|blng__CardCodeResponse__c|`setCardCodeResponse()`|
|Gateway Status|blng__GatewayStatus__c|`setGatewayStatus()`|
|Request-Type of Payment|blng__RequestTypeOfPayment__c|Internal|
|Response|blng__Response__c|Internal|
|Response Code|blng__ResponseCode__c|`setResponseCode()`|
|Response Gateway ID|blng__GatewayID__c|`setGatewayId()`|
|Response Message|blng__ResponseMessage__c|`setResponseMessage()`|
|Response Status|blng__ResponseStatus__c|Internal|
|Status|blng__Status__c|Internal|
|Type|blng__Type__c|Charge, Refund, Void|

