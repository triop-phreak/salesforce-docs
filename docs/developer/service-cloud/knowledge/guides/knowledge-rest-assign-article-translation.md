---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7ae375301a9b7929182624ca780e0c985e9e3af0eb942eb2b7b440881c3df68
title: Assign a Task Related to a Translation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/knowledge/guides/knowledge-rest-assign-article-translation.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-knowledge-dev-guide/guide/knowledge-rest-assign-article-translation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f0805e867b2969dfff8b9ce67a4a0418210bc98ac38ea812aab267bceb123d1
products:
  - Knowledge
---

# Assign a Task Related to a Translation

Assigns a task to a user for a translated article, including due date and instructions. The actions are defined by the field change you request on the resource.

## URI

```nolang
/services/data/v25.0/knowledgeManagement/articleVersions/translations/<translationVersionId>
```

## Formats

JSON, XML

## HTTP Method

PATCH

## Authentication

`Authorization: OAuth {accesstoken}`

## Parameters

| Parameter   | Description                                             |
| ----------- | ------------------------------------------------------- |
| assigneeId  | Assigns the primary article to a user ID or a queue ID. |
| dueDate     | Date that the task is due.                              |
| instruction | Instructions for the task.                              |

## Input

```nolang
{
    "assigneeId":"05Dxx0000dsads",
    "dueDate":"2012-04-19T07:00:00.000+0000",
    "instruction":"Please review."
    }
```

## Output

HTTP status code 204 is returned when an existing record is updated.
