---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5504e05d829375253e31f6e1fdf2825149bac5fac37b2a68af0a503e55e57d24
title: ConnectApi.CommerceQuoteWithProductDetail
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_commerce_quote_with_product_detail.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_quote_with_product_detail.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebc2f538c145e7e36b62fdfab61a2f1e8a2232c56657df5b8f222b245497b3ce
description: Representation for Quote basic details
---
# ConnectApi.CommerceQuoteWithProductDetail

Representation for Quote basic details

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| fields | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.RecordFieldRepresentation](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_connectapi_output_recordField.htm "HTML (New Window)")\> | Record field containing the quote record details. | 66.0 |
| id | String | ID of the quote. | 66.0 |
| products | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.BuyerProductSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_buyer_product_summary.htm "Representation of the buyer's product summary.")\> | Buyer's product summary details for the line item. | 66.0 |
| quoteNumber | String | Quote reference number of the quote. | 66.0 |
| status | String | Status of the quote. | 66.0 |