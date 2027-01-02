---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7bff76d7ed78d543d5137cd017dad12c245df73e171a0804df33e709c57c68e
title: Learnings Graph (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/resources/connect-resources-getlearnings.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-resources-getlearnings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 585de61fb2a136b2c5c512320852f3629cffc40d46cd85caf5e2cb63b6ff3e97
products:
  - Education
---

# Learnings Graph (GET)

Get details about a learning course or program, achievements, and their associations.

## Resource


```nolang
/connect/education/academic-operations/learnings/LEARNING_ID
```

## Resource Example - Get learning by ID:


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/education/academic-operations/learnings/learningId
```

## Resource Example - Get learning by course external ID:


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/education/academic-operations/learnings/{externalId}?course_external_id_field={course_custom_field}
```

## Resource Example - Get learning by program external ID:


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/education/academic-operations/learnings/{externalId}?program_external_id_field={program_custom_field}
```

## Available Version

62.0

## HTTP Methods

GET

## Response Body for GET

[Get Learning](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-get-learning-output.md)

