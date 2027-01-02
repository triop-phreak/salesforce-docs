---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 081e95a228671f8933e4e1bc008df9cee02fc955207ea8ff6994d829bf9da410
title: Context Definition Id (GET, PATCH, DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-context-definition-id.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-definition-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f96c15375e126818a4dc266ff588fa10ca52fce0fe8056f5ddb58653896a534
products:
  - Industry Solutions
---

# Context Definition Id (GET, PATCH, DELETE)

Query, update, and delete a context definition using an ID.

## Resource



```nolang
/connect/context-definitions/{contextDefinitionId}
```

The {contextDefinitionId} parameter is the ID of the context definition.

## Example for GET



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for PATCH



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}
```

## Example for DELETE



```nolang
https://{yourInstance}.salesforce.com/services/data/v59.0/connect/context-definitions/{contextDefinitionId}
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

GET, PATCH, DELETE

## Response Body for GET

[Context Definition Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-definition.md)

## Request Body for PATCH

### JSON Example



```nolang
{
"definition": "Example Defintion patch",
"description": "Example Description patch"
}
```

## Response Body for PATCH

[Context Definition Information](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-definition-info.md)
