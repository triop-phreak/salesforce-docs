---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d184176ccfca703a82478db3bb8de68bbee845c05c6356b87053ac226e2193c
title: Gift Transaction Designations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/resources/connect-resources-gift-designations.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-gift-designations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b62133a00b16d9115ecbcb65006d5cbf0e34d11036b9c7a121d853071c99e185
products:
  - Nonprofit
---

# Gift Transaction Designations

Get designations associated with a gift transaction, campaign, commitment, or opportunity.

**note:** When there are no designations associated with a gift transaction, campaign, commitment, or opportunity, the API returns the organization-wide default designations.

## Resource



```nolang
/connect/fundraising/transaction/${transactionId}/designations
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/fundraising/transaction/6trRM000000007XYAQ/designations
```

## Available Version

59.0

## HTTP Methods

GET

## Response Body for GET

[Gift Transaction Linked Designations Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-gift-transaction-linked-designations-output.md)
