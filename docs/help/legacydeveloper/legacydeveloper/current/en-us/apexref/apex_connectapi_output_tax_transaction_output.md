---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 63b47ffe37254eebf157e3f35d6f96fe06eb21db633edd975968dd88c70420be
title: ConnectApi.TaxTransactionResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_tax_transaction_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_tax_transaction_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81405a9a57f4122c21eaf28bef642e97d00b9822cba0c964bb26084159f32f66
description: Tax transaction output representation
---
# ConnectApi.TaxTransactionResponse

Tax transaction output representation

This class is abstract.

Superclass of [ConnectApi.CalculateTaxResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_calculate_tax_output.htm "Shows the results of a tax calculation request.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| addresses | [ConnectApi.​TaxAddresses​Response](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_addresses_output.htm "The Ship From, Ship To, and Sold To addresses used during tax calculation.") | The Ship From, Ship To, and Sold To addresses used during tax calculation. | 55.0 |
| amountDetails | [ConnectApi.​TaxAmount​DetailsResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_tax_amount_details_output.htm "Information about tax amount values on the line item.") | Information about tax amount values on the line item. | 55.0 |
| currencyIsoCode | String | Three-letter ISO 4217 currency code associated with the payment group record. | 55.0 |
| description | String | Information about whether the tax transaction failed or was successful. | 55.0 |
| documentCode | String | Document code. | 55.0 |
| effectiveDate | Datetime | The date that tax is applied to the taxed entity. | 55.0 |
| lineItems | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​LineItem​Response](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_line_item_output.htm "Response class that stores information about a list of one or more line items on which the tax engine has calculated tax.")\> | A list of line items on which tax was calculated. | 55.0 |
| referenceDocumentCode | String | The original document code. Used in case of subsequent transactions such as credit tax. | 55.0 |
| referenceEntityId | String | ID of the reference entity used during tax calculation. | 55.0 |
| taxTransactionId | String | ID of the tax transaction. | 55.0 |
| transactionDate | Datetime | The date that the tax transaction occurred. | 55.0 |