---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cfb00ccf1cbebfe5d2ef1daac185a6c21781ab33954f78808f266d5d8e0b470
title: Check In Contract Document Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clm/connect-resources-checkin-doc-version.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-checkin-doc-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c93d9d88c71470be24defb5c0193188b14a31a45a29f1cb0fdf7bc4cbf88beaa
products:
  - Salesforce Contracts
---

# Check In Contract Document Version

Check in a contract document version using contract document version ID.

## Resource


```nolang
/connect/clm/contract-document-version/$CONTRACT_DOCUMENT_VERSION_ID/checkIn
```

## Available Version

56.0

## HTTP Methods

PATCH

## Example for PATCH


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/clm/contract-document-version/${contractDocumentVersionId}/checkIn
```

## Response Body for PATCH

[Generic Output Representation](https://developer.salesforce.com/docs/revenue/responses/connect-responses-generic-output.md)

