---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b2284e7b4196c4c05c6a6c0684c627e70aa6649f40af477f22c388754e6ac9a5
title: ConnectApi.LineItemResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_line_item_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_line_item_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c23faa87ebbcab8fd611275aba3806af88e7a27efb038184275828b7f2ae6235
description: Response class that stores information about a list of one or more line items on which the tax engine has calculated tax.
---
# ConnectApi.LineItemResponse

Response class that stores information about a list of one or more line items on which the tax engine has calculated tax.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| addresses | [ConnectApi.​TaxAddresses​Response](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_addresses_output.htm "The Ship From, Ship To, and Sold To addresses used during tax calculation.") | The Ship From, Ship To, and Sold To addresses used during tax calculation. | 55.0 |
| amountDetails | [ConnectApi.​TaxAmount​DetailsResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_tax_amount_details_output.htm "Information about tax amount values on the line item.") | Information about tax amount values on the line item. | 55.0 |
| effectiveDate | Datetime | The date that the tax calculation takes effect. | 55.0 |
| lineNumber | String | System-generated number used to identify the tax line. | 55.0 |
| productCode | String | Product code for the product related to the taxed line item. | 55.0 |
| quantity | Double | Quantity of the taxed line item. | 55.0 |
| taxCode | String | Tax code for the taxed line item. | 55.0 |
| taxes | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​TaxDetails​Response](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_tax_details_output.htm "Tax details for each line item in a tax line item output.")\> | Tax details for each line item in a tax line item output. | 55.0 |