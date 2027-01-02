---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33fc9af78b21855a7b54d9d00a5804d856776e7dec8fa61318e99beef07a76e2
title: Query Context Definition Interface By Name (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/resources/connect-resources-query-context-interface-by-name.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-query-context-interface-by-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5cc0cf98fccca6bc2a3d2e211be2255e9a58250162180df9ad45251caece393f
products:
  - Industry Solutions
---

# Query Context Definition Interface By Name (GET)

Get the details of a context definition interface by using the context definition interface name.

## Resource



```nolang
/connect/context-definition-interfaces/{contextDefinitionInterfaceName}
```

## Section

The {contextDefinitionInterfaceName} path parameter is the API name of the context definition interface.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/context-definition-interfaces/{exampleDefinitionInterface}
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

62.0

## HTTP Methods

GET

## Response Body for GET

[Context Definition Interface](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-context-definition-interface.md)
