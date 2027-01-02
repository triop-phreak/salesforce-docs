---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63a410c0c08f70767ba2f6fe9d41e34a58917f828d027b838ccf495dc4c05c9b
title: Explainability Message Template Details (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/business-rules-engine/connect-resources-rules-engine-message-template-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-rules-engine-message-template-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e13535a3f05948d9c585b02c820d440ddcecbfa275bbad3c40cc2c2c5acb25c8
products:
  - Industry Solutions
---

# Explainability Message Template Details (GET)

Retrieves the details of an explainability message template for a specified template ID.

## Resource



```nolang
/connect/business-rules/explainability/message-templates/${messageTemplateId}
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect
/business-rules/explainability/message-templates/8U8x00000000027CAA
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

56.0

## Requires Chatter

No

## HTTP Methods

GET

## Response Body for GET

[Message Template Details](https://developer.salesforce.com/docs/industries/responses/connect-responses-message-template-detail-output.md)
