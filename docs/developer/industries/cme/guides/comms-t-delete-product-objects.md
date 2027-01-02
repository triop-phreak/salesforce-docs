---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03cd20bda7b38987c6fd0a82f52b62a838f3ced07d371bfb498cac39d4caf64c
title: Delete Product Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-delete-product-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-delete-product-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb402241c2a02a5e2dcf7e26b20841c008b632d1c16f21b13f3963337d98c27f
products:
  - Industry Solutions
---
# Delete Product Objects

Delete products in Vlocity Product Console by specifying them in the request body.

- ```nolang
  DEL /v2/epc/products?ids={product-ID}
  ```

````

-   ```nolang
DEL /v2/epc/products/{product-ID}
````

## Remote Method

```nolang
 deleteProduct2
```

::include{src="../../shared/section_a928218bc856553066f3327382143bf4.md"}
::include{src="../../shared/section_e19c74036499bf2a717d7fc5a0852bcd.md"}
::include{src="../../shared/section_0fcf481610065fd34ff442609bf2bba9.md"}
::include{src="../../shared/section_8dbb11b5b7cb6e771157050052d6eeed.md"}

## Resource Information

| Response Format | JSON                                                              |
| --------------- | ----------------------------------------------------------------- |
| Resource URL    | `/services/apexrest/{namespace}/v2/epc/products?ids={product-ID}` |

## Example Requests

- ```nolang
  DELETE v2/epc/products?ids=01t3h000002uJVSAA2
  ```

````

-   ```nolang
DELETE v2/epc/products/01t3h000002uJVSAA2
````

## Example Result

```
{
    "epcResponse": {
        "entities": [
            {
                "entity": {
                    "attributes": {
                        "type": "Product2",
                        "url": "/services/data/v52.0/sobjects/Product2/01t3h000001h1mYAAQ"
                    },
                    "Id": "01t3h000001h1mYAAQ",
                    "vlocity_cmt__GlobalGroupKey__c": "359f10d7-cd58-d516-4ef2-e40958e6a403"
                }
            }
        ],
        "overallResult": "success"
    }
}
```
