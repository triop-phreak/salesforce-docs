---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85075ad5890398e934b9df1698724209d739b1f6a16c10458521f0dd135ca69f
title: Retrieve Product Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-retrieve-product-details.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-retrieve-product-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34ad927313009f77b6504600ca8dc60853f641c4fd6f22c6a2c2c7b8767594ae
products:
  - Industry Solutions
---
# Retrieve Product Details

Retrieve the details of an individual product by specifying its ID in the resource URI.

- ```nolang
  GET v2/epc/products?ids={product_ID}
  ```

````

-   ```nolang
GET v2/epc/products/product_ID

````

## Remote Method

```nolang
readEntity
```

::include{src="../../shared/section_a928218bc856553066f3327382143bf4.md"}
::include{src="../../shared/section_e19c74036499bf2a717d7fc5a0852bcd.md"}
::include{src="../../shared/section_0fcf481610065fd34ff442609bf2bba9.md"}
::include{src="../../shared/section_8dbb11b5b7cb6e771157050052d6eeed.md"}

## Resource Information

| Response Format | JSON                                                               |
| --------------- | ------------------------------------------------------------------ |
| Resource URL    | `/services/apexrest/{namespace}/v2/epc/products?ids={product_ID} ` |

## Example Requests

```nolang
GET v2/epc/products?ids=0123h000000slEnAAI
```

```nolang
GET v2/epc/products/0123h000000slEnAAI
```

::include{src="../../shared/section_355474279fdce246da142f04768178c9.md"}
