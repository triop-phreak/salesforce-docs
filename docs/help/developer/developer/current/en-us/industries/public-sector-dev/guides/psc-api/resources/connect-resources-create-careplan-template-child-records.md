---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d01a2eb232f71a7a0b5d8c34b3f3e438226a668274fc6c8eeff6707df4b2020b
title: Care Plan Templates (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-create-careplan-template-child-records.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-create-careplan-template-child-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdcf23ae970b25993f2c2cf81aff944fa8e793066bb92111951d61ab7bf27622
products:
  - Public Sector
---

# Care Plan Templates (POST)

Create care plan template records. Associate the benefits and goals with the care plan template.

## Resource


```nolang
/connect/careplan/careplan-templates/${carePlanTemplateId}/actions/${actionType}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X
/connect/careplan/careplan-templates/${carePlanTemplateId}/actions/${actionType}
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

[Care Plan Template Associations Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-care-plan-template-associations-input.md)

## Response Body for POST

[Generic Output](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-generic-output.md)

