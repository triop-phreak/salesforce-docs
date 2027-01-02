---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8632fa5093c1adcd9891fc84d7780988fa09518cdfb52d8bb5f96b2ba8bf2ab
title: ConnectApi.TextClassificationsInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-text-classification-representation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-text-classification-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45c9f9a79933612e9bb533d4cd830940c56016f0addc88e1a6d713ae3a650950
products:
  - Salesforce Platform
---

# ConnectApi.TextClassificationsInputRepresentation

Text classification information associating classifiers and text to be classified.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|classifiers|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`String`>|List of classifiers according to which text has to be classified.|Required|59.0|
|textList|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`String`>|List of text to be classified.|Required|59.0|

