---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f49c8af5c2b1daddb22451e212069c8a8441a6557dcc4a0c04c9c5fddf131886
title: Group Related Records (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/group-membership-households/business-apis/resources/connect-resources-group-accounts-related-records.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-group-accounts-related-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a90fed4814be07f975ff201d705e697ff42bf1569553f1877f44c088ae60481
products:
  - Industry Solutions
---

# Group Related Records (GET)

Get the related records of a party relationship group.

## Resource



```nolang
/connect/group/accounts/${accountId}/related-records
```

## Resource Example



```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/group/accounts/${001RM000005aVSIYA2}/related-records
```

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

GET

## Response Body for GET

[Group Related Entity](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-group-related-entity-output.md)
