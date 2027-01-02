---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab5c42b77c941186784faefd05c8d0d32f103d66f78d7431df9c9ad49bbb37f7
title: Recipient List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-recipient-list-respons.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-recipient-list-respons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2026465b99bc807b8962d82bbc7a8c367c5ffb586919eed2c5103496f8c7dec
products:
  - Salesforce Contracts
---

# Recipient List

List of recipients.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`recipients`|[Recipient Details[]](connect-responses-recipient-respons.md)|List of recipients.|Big, 56.0|56.0|

## JSON Example


```nolang

{
    "recipients":[
                        {
                            "id": "xxxx",
                            "name": "somename",
                            "email": "someemail",
                            "additionalFields": {
                                "key1": "value1"
                            }
                        },
                        ..............................
                        {
                            "id": "yyyy",
                            "name": "somename1",
                            "email": "someemail1",
                            "additionalFields": {
                                "key1": "value1"
                            }
                        }
                ]
}
```

