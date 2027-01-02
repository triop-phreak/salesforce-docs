---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da50a61d899b47ceb10d012fa75b28f3426417ba4932f327c60c5667b8666bd9
title: ConnectApi.TextClassificationsOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-text-classifications.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-text-classifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81b39df5a7970e0c97c8bead891eb1b5a17e82630ae032f7b1450e9927cae420
products:
  - Salesforce Platform
---

# ConnectApi.TextClassificationsOutputRepresentation

HTTP headers containing URLs associating text strings and classifications.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`httpHeaders`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[ConnectApi.HttpHeaderOutputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-http-header.md)>|HTTP headers for text classifications output. Each header provides a URL you can use to get the result of the classification. The URL takes a list of text strings and classifiers that each text string can be classified in.|**59.0**|

