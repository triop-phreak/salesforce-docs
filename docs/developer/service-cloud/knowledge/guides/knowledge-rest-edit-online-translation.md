---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab7acd411bbd4507e8a7d2fc18b37d71ff691a4a6c87ff38d330ee3aa5e99cb2
title: Unpublish the Online Version of a Translated Article
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/knowledge/guides/knowledge-rest-edit-online-translation.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-knowledge-dev-guide/guide/knowledge-rest-edit-online-translation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e29af16f33b22e7aa79a918ae30e3685866a6a0fc9d083a1a79cc8e6b31120f1
products:
  - Knowledge
---

# Unpublish the Online Version of a Translated Article

Unpublishes the online version of a translated article.

The publishing actions are defined by the field change you request on the resource. To edit and remove a translation from online state, use `"publishStatus":"draft"`.

## URI

```nolang
/services/data/v25.0/knowledgeManagement/articleVersions/translations/<translationVersionID>
```

## Formats

JSON, XML

## HTTP Method

PATCH

## Authentication

`Authorization: OAuth {accesstoken}`

## Parameters

| Parameter     | Description                                  |
| ------------- | -------------------------------------------- |
| publishStatus | Publishing status of the article. Use draft. |

## Input

```nolang
{
    "publishStatus":"draft"
    }
```
