---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3cee0ca6a889688d592e1529894b158b499aff5b3b8f04703557054aa3a34ed
title: Set a Translated Article Version to Incomplete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/knowledge/guides/knowledge-rest-set-translation-incomplete.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-knowledge-dev-guide/guide/knowledge-rest-set-translation-incomplete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d61393ab8beeb65ac5ba115e157ea33843e5897fc8042af416cf51ad2d4a6595
products:
  - Knowledge
---

# Set a Translated Article Version to Incomplete

Sets a translated article version to incomplete.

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

| Parameter | Description                                                 |
| --------- | ----------------------------------------------------------- |
| complete  | Set this value to false to set a translation to incomplete. |

## Input

```nolang
{
    "complete":"false"
    }
```

## Output

HTTP status code 204 is returned when an existing record is updated.
