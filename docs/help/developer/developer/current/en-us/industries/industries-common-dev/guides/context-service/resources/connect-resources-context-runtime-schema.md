---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f645de4efda6bea9fc3b0f4425cfb49edb5be314144ce3f4317bb9ed9167f2ea
title: Context Runtime Schema (DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/resources/connect-resources-context-runtime-schema.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-runtime-schema.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e98318bf1bf9fedb804ca0f4bb46562e7e570b12df4f91a71e66478bb9a2b48c
products:
  - Industry Solutions
---

# Context Runtime Schema (DELETE)

Clear runtime schema cache for context definitions and their associated mappings.

## Resource



```nolang
/connect/context-runtime-schema/clear
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/context-runtime-schema/clear?contextDefinitionDevlName=CustomerProfile&contextMappingNames=StandardMapping,CustomMapping
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

65.0

## HTTP Methods

DELETE

## Request Parameters for DELETE

| Parameter Name              | Type     | Description                                                                                                         | Required or Optional | Available Version |
| --------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contextDefinitionDevlName` | String   | Developer name of the context definition whose runtime schema is to be cleared.                                     | Required             | 65.0              |
| `contextMappingNames`       | String[] | Comma-separated list of mapping names to clear. If not provided, the default mapping for the definition is cleared. | Optional             | 65.0              |

## Response Body for DELETE

This resource uses query parameters only and returns HTTP 204 No Content on success.
