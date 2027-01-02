---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08d29d79ca2435da579229dd1dc18e762675a3f038c3c53264233ae8cbfb3d57
title: Delete Promotions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-delete-promotions.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-delete-promotions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 187d95db85bfdbb6625ef48b43ff3bf5c23eff8b6b54c6a282fcbf5495244dd6
products:
  - Industry Solutions
---
# Delete Promotions

Delete promotions in Vlocity Product Console by specifying them in the URI.

- ```nolang
  DEL /v2/epc/promotions?ids={promotions-id}
  ```

````

-   ```nolang
DEL /v2/epc/promotions/{promotions-id}
````

## Remote Method

```nolang
deletePromotion
```

::include{src="../../shared/section_1b550308f050bdcd217cc8b49d44dd23.md"}
::include{src="../../shared/section_e19c74036499bf2a717d7fc5a0852bcd.md"}
::include{src="../../shared/section_0fcf481610065fd34ff442609bf2bba9.md"}
::include{src="../../shared/section_8dbb11b5b7cb6e771157050052d6eeed.md"}

## Resource Information

| Response Format | JSON                                                                   |
| --------------- | ---------------------------------------------------------------------- |
| Resource URL    | `/services/apexrest/{namespace}/v2/epc/promotions?ids={promotions-id}` |

## Example Request

- ```nolang
  DELETE v2/epc/promotions?ids=a3K3h0000006AiyEAE
  ```

````

-   ```nolang
DELETE v2/epc/promotions/a3K3h0000006AiyEAE

````

## Example Result

```
{
    "epcResponse": {
        "entities": [
            {
                "entity": {
                    "attributes": {
                        "type": "vlocity_cmt__Promotion__c",
                        "url": "/services/data/v52.0/sobjects/vlocity_cmt__Promotion__c/a3K3h0000006AiyEAE"
                    },
                    "Id": "a3K3h0000006AiyEAE"
                }
            }
        ],
        "overallResult": "success"
    }
}
```
