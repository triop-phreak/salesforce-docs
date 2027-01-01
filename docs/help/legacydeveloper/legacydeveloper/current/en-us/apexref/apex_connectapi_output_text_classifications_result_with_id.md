---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 85bbbfb6a4fd4a6315dda4eefe918aad0ff8c32b475b9cd14ff6a28dbfc8e4f3
title: ConnectApi.TextClassificationsResultWithIdOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_text_classifications_result_with_id.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_text_classifications_result_with_id.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7875dd67350aba17dcb7697bfc401eefce81c9bd9805c59dbb945c48778f225a
description: Classified text with status and text classification request IDs.
---
# ConnectApi.TextClassificationsResultWithIdOutputRepresentation

Classified text with status and text classification request IDs.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| id | String | Request ID for text classifications. | **59.0** |
| result | [ConnectApi.TextClassificationsResultOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_text_classifications_results.htm "Text classifications result.") | Result for text classifications. | **59.0** |
| status | String | Request status for text classification. | **59.0** |