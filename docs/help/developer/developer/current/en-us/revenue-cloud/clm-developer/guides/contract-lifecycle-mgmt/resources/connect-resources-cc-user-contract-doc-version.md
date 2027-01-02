---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e558ceabf7580f0bba4408dfde54147b66d1184b08044c3784f5ab33b1b11d08
title: Contract Document Version for Customer Community User (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/connect-resources-cc-user-contract-doc-version.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-cc-user-contract-doc-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22cf179da333d53b78ed4dbe5f7da3dbb28afd89405b22dad7159b46b63dcf88
products:
  - Salesforce Contracts
---

# Contract Document Version for Customer Community User (GET)

Get latest details of a contract document version based on a contract ID.

## Resource


```nolang
/connect/clm/cc/contract/${contractId}/contract-document-version
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/clm/cc/contract/${contractId}/contract-document-version?showDetails=true
```

## Available Version

60.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`showDetails`|Boolean|Indicates whether to include detailed information about attachments in the response. (`true`) or not `(false`). The default value is `false`.|Required|60.0|

## Response Body for GET

[Contract Document Version CC Response](https://developer.salesforce.com/docs/revenue/clm-developer/responses/connect-responses-contract-document-version-c-c.md)

