---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 20c7d65faed820b1b53ab742c7f7f341bb153b82218c755b75709a84faf4c1ac
title: ConnectApi.TextClassificationsBulkResultsOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_text_classifications_bulk_results.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_text_classifications_bulk_results.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac471a9c6eafed6287003ba22fd81f69f128ccc0c3a8835db49d01ec9b99f759
description: Text classification to get results for multiple text classification request IDs.
---
# ConnectApi.TextClassificationsBulkResultsOutputRepresentation

Text classification to get results for multiple text classification request IDs.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| resultsList | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.TextClassificationsResultWithIdOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_text_classifications_result_with_id.htm "Classified text with status and text classification request IDs.")\> | List of results for passed request IDs. | **59.0** |