---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 407fadc88dceb9b875ec4d4fbc8363c204a5c9c700c62c172f745ef2de5a6ac9
title: MongoDB Connector Additional Configuration Information
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mongodb-connector/6.3/mongodb-connector-additional-configuration.md
canonical_url: https://docs.mulesoft.com/mongodb-connector/6.3/mongodb-connector-additional-configuration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c1455cdd0b0697a1d8b7ba434d2dfa3bacf61411275e3862edc02270ab4c653e
description: MuleSoft Documentation Site
products:
  - MongoDB Connector
release: "6.3"
latest: false
---
---
product: MongoDB Connector
version: 6.3
---

# MongoDB Connector Additional Configuration Information

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## Additional Results in the Response of the Execute Command Operation

The **Execute Command** operation returns one page of results. If an execution returns a cursor
reference, invoke the `getMore` command as needed to traverse subsequent pages of results.

Suppose `executeCommand` is invoked with the following command value:

```dataweave
{
	"find": ("test"),
	"skip": 0,
	"batchSize": 10
}
```

The `executeCommand` returns a result like this:

```dataweave
{
  "cursor": {
    "firstBatch": [
      {
        "_id": {
          "$oid": "..."
        },
        "meta": {
          "view": {
            "id": 1,
//            ...
           }
//         ,{ ... }, ...
        }
//....
      }
    ],
    "id": 9041685167132828464,
    "ns": "test.test"
  },
  "ok": 1.0
}
```

To get additional results until there are none left, use the
[`getMore` command](https://www.mongodb.com/docs/v4.4/reference/command/getmore/) to retrieve the
next page of results:

```dataweave
{
	"getMore": 9041685167132828464,
	"collection" : "test",
	"batchSize": 10
}
```

The results of the `getMore` command include a cursor ID to use in subsequent `getMore` commands.

## See Also

[Salesforce Help](https://help.salesforce.com)
