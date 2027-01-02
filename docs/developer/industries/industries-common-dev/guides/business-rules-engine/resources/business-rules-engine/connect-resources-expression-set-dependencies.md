---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9df84fd78f1cee20c582034525a0a7d16d30f09e67d21916fa64fd05d636441
title: Expression Set Version Dependencies (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/resources/business-rules-engine/connect-resources-expression-set-dependencies.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-expression-set-dependencies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 610b78538fe3f503fddefeee23a1f2aaef3e957f07344bf39365ac916f0f56e3
products:
  - Industry Solutions
---

# Expression Set Version Dependencies (GET)

Retrieve expression set version dependencies.

## Resource



```nolang
/connect/business-rules/expression-set/version/${expressionSetVersionId}/dependencies
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v58.0/connect/business-rules/expression-set/version/9QARN000000016v4AA/dependencies
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

GET

## Response Body for GET

[Expression Set Version Dependency](https://developer.salesforce.com/docs/industries/responses/connect-responses-expression-set-version-dependency-output.md)
