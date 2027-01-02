---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97c40687f1603300b9e4cc32c184a7f7084ad2fc95b3b4a7516666242d2c626f
title: Flexible Hierarchy Check Synchronization (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-check-sync.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-check-sync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aeedf350f0743eb4ea5c4d07ac702faede64f332c09aa71f4cca8c4c8a1055e
products:
  - Financial Services
---

# Flexible Hierarchy Check Synchronization (POST)

Evaluate whether one or more rule-based flexible hierarchies are synchronized with their source data. This API runs asynchronously and returns a request ID that you can use to track the evaluation through the job run and job run item resources.

## Resource


```nolang
/connect/flexible-hierarchies/actions/check-sync
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/actions/check-sync
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST

[Flexible Hierarchy Check Sync Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-flexible-hierarchy-check-sync-input.md)

## Response Body for POST

[Flexible Hierarchy Check Sync Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-check-sync.md)

