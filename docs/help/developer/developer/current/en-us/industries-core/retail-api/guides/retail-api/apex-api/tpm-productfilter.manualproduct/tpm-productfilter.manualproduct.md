---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e54b2eeed1559171e6b7217b4399e29d53e1d12a4ea314f2654d9d5f087d1a61
title: ProductFilter.ManualProduct Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-productfilter.manualproduct/tpm-productfilter.manualproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-productfilter.manualproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fb530291cb815a488de61a15855d5d0507e5da425d0e0f6b29a080547a4b1c4
products:
  - Consumer Goods
---

# ProductFilter.ManualProduct Class

This APEX class provides programmatic access to a Manual Products associated to an instance of TPM_ProductFilter.

## Namespace


```nolang
cgcloud
```

-   **[TPM_ProductFilter.ManualProduct Methods](#tpm_productfiltermanualproduct-methods)**  


## TPM_ProductFilter.ManualProduct Methods

The following are methods for `TPM_ProductFilter.ManualProduct`.

-   **[global Boolean isIncluded](#global-boolean-isincluded)**  


    Returns true if the manual product is included, false otherwise.

-   **[global Id getProductId](#global-id-getproductid)**  


    Returns the Product ID of the Manual Product.

-   **[global ManualProduct setIncluded](#global-manualproduct-setincluded)**  


    Sets the Manual Product as included or excluded.

-   **[global ManualProduct setProductId](#global-manualproduct-setproductid)**  


    Sets the Manual Product ID value.


### global Boolean isIncluded

Returns true if the manual product is included, false otherwise.

#### API Version

55

#### Signature

`global Boolean isIncluded()`

### global Id getProductId

Returns the Product ID of the Manual Product.

#### API Version

55

#### Signature

`global Id getProductId()`

### global ManualProduct setIncluded

Sets the Manual Product as included or excluded.

#### API Version

55

#### Signature

`global ManualProduct setIncluded(Boolean value)`

### global ManualProduct setProductId

Sets the Manual Product ID value.

#### API Version

55

#### Signature

`global ManualProduct setProductId(Id value)`

