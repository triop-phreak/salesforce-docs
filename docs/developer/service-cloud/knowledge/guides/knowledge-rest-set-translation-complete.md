---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2c2e1d8ea0d84416ba631527cb99929a64a937a8c45d2b699bc4ad0cff984af
title: Set a Translated Article Version to Complete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/knowledge/guides/knowledge-rest-set-translation-complete.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-knowledge-dev-guide/guide/knowledge-rest-set-translation-complete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4adf54f2eb9c4aa372f6f913a10c9b5e6bbf91d9241d82a3b4a4e3ecd1e90bf2
products:
  - Knowledge
---

# Set a Translated Article Version to Complete

Sets a translated article version to complete.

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

| Parameter | Description                                                |
| --------- | ---------------------------------------------------------- |
| complete  | Set this value to true for translations that are complete. |

## Input

```nolang
{
    "complete":"true"
    }
```

## Output

HTTP status code 204 is returned when an existing record is updated.
