---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9672afb27fe6052551ccca1c8588b6fa63c26ada6a4b4c40420686875f6e600
title: Care Plan Templates (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-get-careplan-template-child-records.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-get-careplan-template-child-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00061f480eae1ff0b18da4b6d7539a974377aa6b3a05879df7c71d720784c329
products:
  - Public Sector
---

# Care Plan Templates (GET)

Retrieve the care plan template details. Fetches the care plan template benefits and care plan template goals associated with the given care plan template.

## Resource


```nolang
/connect/careplan/careplan-templates/${carePlanTemplateId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/68.0
/connect/careplan/careplan-templates/1stRM000000000pYAA
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

GET

## Response Body for GET

[Care Plan Template](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-care-plan-template.md)

