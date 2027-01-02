---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7700e0a4884d1b23e9d95f0d9ce5fc8366e092d37522ff8c9bc2dc65a9794ec
title: Referral Assignment Rules Reorder (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-referral-assignment-rules-order.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-assignment-rules-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8e9eaef9325c48dd5350efa48e12bb1596fa1bf90c6187cd6adce106858c216
products:
  - Financial Services
---

# Referral Assignment Rules Reorder (PATCH)

Update the evaluation order of referral assignment rules. Lower sort order values are evaluated first. Rules that aren’t included in the request keep their current order.

## Resource


```nolang
/connect/referral-management/assignment-rules/reorder
```

## Available Version

67.0

## HTTP Methods

PATCH

## Request Body for PATCH


[Referral Assignment Rule Order Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-referral-assignment-rule-order-input.md)

## Response Body for PATCH

[Referral Assignment Rules Order](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-assignment-rule-order-output.md)

