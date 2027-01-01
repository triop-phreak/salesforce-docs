---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 53cfa96b1dd45e227badf8eb16cb691a587dfbfdcf72123da7547ffff5b437b3
title: ConnectApi.CompositeCommerceVariationOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_composite_commerce_variation_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_composite_commerce_variation_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 900ce8c3da374d4c7f387689ae0ec508bad437805e10c0d148a0e45a6b61e791
description: Details of composite product variations.
---
# ConnectApi.CompositeCommerceVariationOutputRepresentation

Details of composite product variations.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.")\> | List of any errors that were returned, including the error code and error message. | 62.0 |
| productIds | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String> | IDs of the created product variations. | 62.0 |
| success | Boolean | Indicates whether the product variations were successfully created (true) or not (false). | 62.0 |