---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d742a19a0a353e18ae60ab86a8817de802cf10ed5a2a0c98566e5605f89b2f3
title: Gift Commitment Transactions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/resources/connect-resources-gift-commitments.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-gift-commitments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01656e33563c8d617c48356d9e72069173c4093597a4ccf395673369849039fc
products:
  - Nonprofit
---

# Gift Commitment Transactions

Get a list of gift transactions associated with a gift commitment for a donor account.

## Resource



```nolang
/connect/fundraising/donor/${donorId}/commitments
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/fundraising/donor/001xx000003GYOpAAO/commitments
```

## Available Version

59.0

## HTTP Methods

GET

## Response Body for GET

[Gift Commitment Transaction Matching Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-gift-commitment-transaction-matching-output.md)
