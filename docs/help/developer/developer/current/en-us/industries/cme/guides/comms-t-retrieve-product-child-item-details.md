---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be02eb1e22171038b96a2637a5992588de1b6e35de5bc115aa34572b7cd0b6a3
title: Retrieve Product Child Item Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-retrieve-product-child-item-details.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-retrieve-product-child-item-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3129c99c0d0e31fee6597b953cde8ba17f06a35d26b2e970539682e20dfcad0
products:
  - Industry Solutions
---
# Retrieve Product Child Item Details

Retrieve the details of an individual product child item by specifying its ID.

- ```nolang
  GET v2/epc/productchilditems/{product_child_item_ID}
  ```

````

-   ```nolang
GET v2/epc/productchilditems?ids={product_child_item_ID}
````

## Remote Method

```nolang
readPCI
```

::include{src="../../shared/section_4123cb1a26ff504194c817523bc07586.md"}
::include{src="../../shared/section_e19c74036499bf2a717d7fc5a0852bcd.md"}
::include{src="../../shared/section_0fcf481610065fd34ff442609bf2bba9.md"}
::include{src="../../shared/section_8dbb11b5b7cb6e771157050052d6eeed.md"}

## Resource Information

| Response Format | JSON                                                                               |
| --------------- | ---------------------------------------------------------------------------------- |
| Resource URL    | `/services/apexrest/{namespace}/v2/epc/productchilditems/{product_child_item_ID} ` |

## Example Requests

```nolang
GET v2/epc/productchilditems?ids=a3C3h000000Je8oEAC
```

```nolang
GET v2/epc/productchilditems/a3C3h000000Je8oEAC
```

::include{src="../../shared/section_b206ddf41eed4b4bc9f8848c73321190.md"}
