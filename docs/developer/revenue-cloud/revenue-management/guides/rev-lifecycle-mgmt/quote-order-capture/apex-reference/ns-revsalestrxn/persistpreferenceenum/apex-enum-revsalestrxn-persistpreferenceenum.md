---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56acdf039d2fd1f90d3e5e89337e81840cf5a443d74930a8309b5942753182e7
title: PersistPreferenceEnum Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-revsalestrxn/persistpreferenceenum/apex-enum-revsalestrxn-persistpreferenceenum.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-enum-revsalestrxn-persistpreferenceenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67ac378c29c2e702b409d4fd2972f76122c13231a4d6e3d2e0e559d1b84f5e37
products:
  - Revenue Cloud
---

# PersistPreferenceEnum Enum

Specifies whether to persist pricing changes for each sales transaction record. Available in API version 65.0 and later.

## Enum Values

The `RevSalesTrxn.PersistPreferenceEnum` enum includes this value.

|Value|Description|
|-----|-----------|
|`Skip`|Skips the persistence of pricing changes for each sales transaction record. To persist pricing changes, specify `null` as the value in the method signature. If this value isn't specified, then request to persist pricing changes is performed by default.|

Example `Skip`:



