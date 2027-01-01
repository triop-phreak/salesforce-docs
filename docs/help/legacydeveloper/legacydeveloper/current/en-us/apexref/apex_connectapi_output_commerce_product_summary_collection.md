---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ef21417684218041864765bb401fae83e405abe988aaeb8e95650d606f90c179
title: ConnectApi.CommerceProductSummaryPage
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_commerce_product_summary_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_commerce_product_summary_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f3f821af46fc56a4289f0c8dc6f7e12f19b56ebe64a29caf30403f7c50b83b7
description: Collection of product summary representations in product search results.
---
# ConnectApi.CommerceProductSummaryPage

Collection of product summary representations in product search results.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| pageSize | Integer | Number of products per page in search results. | 55.0 |
| products | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<ConnectApi.CommerceProductSummary\> | Collection of product summaries. | 55.0 |
| total | Long | Number of products in search results across all pages. | 55.0 |