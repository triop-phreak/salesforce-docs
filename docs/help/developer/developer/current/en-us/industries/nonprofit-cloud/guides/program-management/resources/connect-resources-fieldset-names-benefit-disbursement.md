---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a48a3e1b27fe3e33661e8a008c8618f891051b96ef3f9c89876fbf553320d39d
title: Benefit Disbursement Field Set API Names
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/resources/connect-resources-fieldset-names-benefit-disbursement.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-fieldset-names-benefit-disbursement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1d02ceee53a2e06e1809e5bd1d057ff2e93137b57dc6fe6008d3c540ad4d0e3
products:
  - Nonprofit
---

# Benefit Disbursement Field Set API Names

Retrieve the API names of the field sets associated with a benefit disbursement object.

## Resource



```nolang
/connect/fieldset/${objectName}
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0connect/fieldset/BenefitDisbursement
```

## Available Version

59.0

## HTTP Methods

GET

## Response Body for GET

[Field Sets Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-field-sets-output.md)
