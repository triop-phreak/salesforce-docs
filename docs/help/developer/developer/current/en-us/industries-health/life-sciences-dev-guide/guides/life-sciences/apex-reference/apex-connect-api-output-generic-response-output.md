---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c41cd47591ab8a86c387248a790bfd75c71ab176088d509c6818f31c5e478a2
title: ConnectApi.GenericResponseOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/apex-reference/apex-connect-api-output-generic-response-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-output-generic-response-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81669fde0b0c9a421c0d8365c91ea588152f3ab49c52023d37c66fa7e8a9e6ec
products:
  - Life Sciences
---

# ConnectApi.GenericResponseOutputRepresentation

Output representation for a generic response from a Connect API call.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`isSuccess`|[Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)|Indicates if the API call was successful.|65.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`String`>|List of errors encountered during the API call.|65.0|
|`jobId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the asynchronous processing job, if applicable.|65.0|
|`message`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Message describing the result of the API call.|65.0|

