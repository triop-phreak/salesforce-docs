---
product: MongoDB Connector
version: 6.4
is-latest-version: true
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
