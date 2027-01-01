---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: eb4e53b752a763890abd6f98c14bd5d0f6302635b1a0f5f209ef5c8cbd2dff3b
title: ConnectApi.CompositeCommerceProductOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_composite_commerce_product_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_composite_commerce_product_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78e6cab925e8e092cb6aaf0aa15c0c75993e46e5c61d199e1ac8668f62b43523
description: Details of a composite product.
---
# ConnectApi.CompositeCommerceProductOutputRepresentation

Details of a composite product.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.")\> | List of any errors that were returned, including the error code and error message. | 61.0 |
| productId | String | ID of the product record created. | 61.0 |
| success | Boolean | Indicates whether the product was successfully created (true) or not (false). | 61.0 |