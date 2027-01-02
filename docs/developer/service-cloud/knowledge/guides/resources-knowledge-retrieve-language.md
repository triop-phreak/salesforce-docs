---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7e6588f8d04d4b0d5b680b3f5f4c06e187a3e5fdac88855cff34a1174a640ab
title: Get Knowledge Language Settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/knowledge/guides/resources-knowledge-retrieve-language.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-knowledge-dev-guide/guide/resources-knowledge-retrieve-language.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 974f8367b7586ed5e5f3951d26a234d3bb0d3b8b4cff884948d66bad14f643b7
products:
  - Knowledge
---

# Get Knowledge Language Settings

Gets the existing Knowledge language settings, including the default knowledge language and a list of supported Knowledge language information. This resource can be used in API version 31.0 and later.

Salesforce Knowledge must be enabled in your organization. It gets the Knowledge language settings, including the default knowledge language and a list of supported Knowledge language information.

## URI

`/services/data/v{XX.X}/knowledgeManagement/settings`

## Formats

JSON, XML

## HTTP Methods

GET

## Authentication

`Authorization: Bearer {token}`

## Request Body

None required

## Request Parameters

None

## Example Request

```nolang
curl https://MYDOMAINNAME.my.salesforce.com/services/data/v66.0/knowledgeManagement/settings -H "Authorization: Bearer token"
```

## Example Response Body

```nolang
{
    "defaultLanguage" : "en_US",
    "knowledgeEnabled" : true,
    "languages" : [ {
    "active" : true,
    "name" : "en_US"
    }, {
    "active" : true,
    "name" : "it"
    }, {
    "active" : true,
    "name" : "zh_CN"
    }, {
    "active" : true,
    "name" : "fr"
    } ]
}
```
