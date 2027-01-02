---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59b69b201bae9101e0419444ce427cd32d5af1423abc401d5fed9b424b58c7f8
title: Flexible Hierarchy Apply Rules (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-apply-rules.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-apply-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 513b8530c4137c8cbb8dc5a3bbcd47552bea09029262f83d9f69ba092e30e9fc
products:
  - Financial Services
---

# Flexible Hierarchy Apply Rules (POST)

Create new flexible hierarchies or update existing hierarchies asynchronously by applying the rules defined in a relationship graph definition. Use the `operationMode` parameter to create hierarchies for matching root records or to re-apply the rules so that existing hierarchies stay in sync with the source data. This API runs asynchronously and returns an ID to track the request.

The `operationMode` parameter determines the operation. `create` uses `relationshipGraphDefinitionIds` (specify an ID) and either `rootRecords` or `shouldIncludeAllRootRecords` to build hierarchies for roots that don't already have a hierarchy. Don't specify `hierarchyIds` when `operationMode` is `create`. The `update` mode uses `hierarchyIds` to re-run the rules for existing hierarchies. Don't specify `relationshipGraphDefinitionIds` or `rootRecords` when `operationMode` is `update`.

## Resource


```nolang
/connect/flexible-hierarchies/actions/apply-rules
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/actions/apply-rules
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST

[Flexible Hierarchy Rule-Based Creation Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-flexible-hierarchy-rule-based-creation-input.md)

## Response Body for POST

[Flexible Hierarchy Rule-Based Creation Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-rule-based-creation.md)

