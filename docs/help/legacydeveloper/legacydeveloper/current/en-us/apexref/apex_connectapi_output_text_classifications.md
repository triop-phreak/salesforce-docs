---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 563d65a3f2ebb0aa8b361c716fbe7a5f5fa4f71a0cb13eb0fae3b2ab816a909a
title: ConnectApi.TextClassificationsOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_text_classifications.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_text_classifications.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e755d4d7670c91ca2793562deb77a9ba384fdb42b362871563e405ef062da5ae
description: HTTP headers containing URLs associating text strings and classifications.
---
# ConnectApi.TextClassificationsOutputRepresentation

HTTP headers containing URLs associating text strings and classifications.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| httpHeaders | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.HttpHeaderOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_http_header.htm "HTTP header with information about a text classification")\> | HTTP headers for text classifications output. Each header provides a URL you can use to get the result of the classification. The URL takes a list of text strings and classifiers that each text string can be classified in. | **59.0** |