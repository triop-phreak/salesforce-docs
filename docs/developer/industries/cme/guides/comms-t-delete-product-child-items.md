---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3160421e5c2ca41f62a99ce00ed7a6ad8cb93ae73619c3d9ca664c61ad9c7814
title: Delete Product Child Items
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-delete-product-child-items.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-delete-product-child-items.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f50d002d6f56482e232f0ab811b1fec9faf2c39ef4c1405764e4251122753815
products:
  - Industry Solutions
---
# Delete Product Child Items

Product child items (PCIs) are products associated with a bundle of products or services. A product can have one or more PCIs. Delete PCIs using the `productchilditems` API call.

- ```nolang
  DEL v2/epc/productchilditems?ids={productchilditem-ID}

  ```

````

-   ```nolang
DEL v2/epc/productchilditems/{productchilditem-ID}

````

## Remote Method

```nolang
 deletePCI
```

::include{src="../../shared/section_4123cb1a26ff504194c817523bc07586.md"}
::include{src="../../shared/section_e19c74036499bf2a717d7fc5a0852bcd.md"}
::include{src="../../shared/section_0fcf481610065fd34ff442609bf2bba9.md"}
::include{src="../../shared/section_8dbb11b5b7cb6e771157050052d6eeed.md"}

## Resource Information

| Response Format | JSON                                                                                |
| --------------- | ----------------------------------------------------------------------------------- |
| Resource URL    | `/services/apexrest/{namespace}/v2/epc/productchilditems?ids={productchilditem-ID}` |

## Example Requests

```nolang
DELETE v2/epc/productchilditems?ids=01t3h000002uJVSAA2
```

```nolang
DEL v2/epc/productchilditems/01t3h000002uJVSAA2
```

## Example Result

```
[
  {
    "epcResponse": {
      "entities": [],
      "pageInfo": {},
      "overallResult": "success",
      "warningMessage": []
    }
  }
]
```
