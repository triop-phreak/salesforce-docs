---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 344793ab861b8c73fa0f705ef3c2467cd4765f8da93c3007501476d5b54ecd11
title: ConnectApi.TextClassificationsInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_text_classification_representation.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_text_classification_representation.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28b6432a12f6a2916a49670a3be796dfccbd7ed659c8874760663cf2aa43b76a
description: Text classification information associating classifiers and text to be classified.
---
# ConnectApi.TextClassificationsInputRepresentation

Text classification information associating classifiers and text to be classified.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| classifiers | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String\> | List of classifiers according to which text has to be classified. | Required | 59.0 |
| textList | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String\> | List of text to be classified. | Required | 59.0 |