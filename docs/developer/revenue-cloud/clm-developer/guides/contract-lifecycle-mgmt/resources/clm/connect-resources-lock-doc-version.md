---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a397d9243b1c1e5dd9c1c19f60616e1fcfa813d0f083b35e8497fe34f5dbc7da
title: Lock Document Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clm/connect-resources-lock-doc-version.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-lock-doc-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 437cafcd366288ceef9a7097a4771a0483ebb19960aecb6f1782fb06d79dc4d6
products:
  - Salesforce Contracts
---

# Lock Document Version

Lock an active contract document version for modification.

## Resource


```nolang
/connect/clm/contract-document-version/$CONTRACT_DOCUMENT_VERSION_ID/lock
```

## Available Version

56.0

## HTTP Methods

PATCH

## Example for PATCH


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/clm/contract-document-version/${contractversionid}/lock
```

## Response Body for PATCH

[Generic Output Representation](https://developer.salesforce.com/docs/revenue/responses/connect-responses-generic-output.md)

