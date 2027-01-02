---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1bc4313c32a865a42db806c6fb958cd6b60ee8d38374dbbfdcba8e55951f495
title: Flexible Hierarchy Bulk Validation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-bulk-validate.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-bulk-validate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3433a95675c275794b5313147e8a5e8fff0ec5c6d7e3699fe5410bbc6a7e1986
products:
  - Financial Services
---

# Flexible Hierarchy Bulk Validation (POST)

Validate multiple flexible hierarchies asynchronously by providing a list of IDs, applying filter criteria, or selecting all draft hierarchies.

This API processes the input parameters in a strict order of precedence. The `shouldIncludeAllHierarchies` parameter takes the highest precedence over `hierarchyIds` and `filters`. If `shouldIncludeAllHierarchies` is set to `false`, then the specified list of `hierarchyIds` are considered for validation. If `shouldIncludeAllHierarchies` is set to `false` and `hierarchyIds` list isn't specified, then the `filters` parameter is used to select the hierarchies for validation.

## Resource


```nolang
/connect/flexible-hierarchies/actions/bulk-validate
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/actions/bulk-validate
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

[Flexible Hierarchy Bulk Validation Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-flexible-hierarchy-bulk-validation-input.md)

## Response Body for POST

[Flexible Hierarchy Bulk Validation Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-bulk-validation.md)

