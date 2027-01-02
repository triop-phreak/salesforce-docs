---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac0606d414203c4d0e6556def15d61da33db8550fc5f21fd5603200a2271f440
title: ProductFilter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-productfilter/tpm-productfilter.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-productfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33edf7562f3a09e0ea73c0e2b37f09be96f89da8c43aa02ee11465cedb82cc0a
products:
  - Consumer Goods
---

# ProductFilter Class

This APEX class provides programmatic access to the TPM Promotion Product Filter used in the Promotion. This Product Filter defines the Products that are included in the Promotion.

## Namespace


```nolang
cgcloud
```

-   **[TPM_ProductFilter Methods](#tpm_productfilter-methods)**  


## TPM_ProductFilter Methods

The following are methods for `TPM_ProductFilter`.

-   **[global String toJSON](#global-string-tojson)**  


    Serializes the product filter information into a String used for storage.

-   **[global List\<ManualProduct\> getManualProducts](#global-listmanualproduct-getmanualproducts)**  


    Returns a list of all the Manual Products included in the Product filter.

-   **[global List\<String\> getCriteriaValues](#global-liststring-getcriteriavalues)**  


    Returns the selected criteria values for the given criteria field. The Criteria field must be a Product2 SObject field. If the criteria field is not part of the Product Filter Criteria, an empty array is returned.

-   **[global ManualProduct addManualProduct](#global-manualproduct-addmanualproduct)**  


    Adds a Manual Product to the Product Filter. The parameters are the product id to manually included and a flag to include or exclude it.

-   **[global Object toGenericObject](#global-object-togenericobject)**  


    Serializes the product filter information into a generic object. Useful for usage on remote calls.

-   **[global Set\<SObjectField\> getCriteriaFields](#global-setsobjectfield-getcriteriafields)**  


    Returns all Product2 SObject fields used in the Product Filter criteria.

-   **[global TPM_ProductFilter](#global-tpm_productfilter)**  


    Creates an empty product filter.

-   **[global TPM_ProductFilter load](#global-tpm_productfilter-load)**  


    Loads the Product Filter information from the parameter generic object. The current instance will be cleared and the product filter represented by the payload will be loaded.

-   **[global TPM_ProductFilter load](#global-tpm_productfilter-load)**  


    Loads the serialized Product Filter information into the current instance. The current instance will be cleared and the product filter represented by the payload will be loaded.

-   **[global void clear](#global-void-clear)**  


    Removes all information from the Product Filter and makes it empty.

-   **[global void clearCriteria](#global-void-clearcriteria)**  


    Removes all Criteria filters from the ProductFilter instance.

-   **[global void removeCriteria](#global-void-removecriteria)**  


    Removes the Criteria filter for the given criteria field. The Criteria field must be a Product2 SObject field.

-   **[global void removeManualProduct](#global-void-removemanualproduct)**  


    Removes the manual product passed as a parameter. If the manual product is not part of the product filter manual products, the parameter will not be removed.

-   **[global void setCriteriaValues](#global-void-setcriteriavalues)**  


    Sets the values for the given criteria field. The Criteria field must be a Product2 SObject field.


### global String toJSON

Serializes the product filter information into a String used for storage.

#### API Version

55

#### Signature

`global String toJSON()`

### global List\<ManualProduct> getManualProducts

Returns a list of all the Manual Products included in the Product filter.

#### API Version

55

#### Signature

`global List<ManualProduct> getManualProducts`

### global List\<String> getCriteriaValues

Returns the selected criteria values for the given criteria field. The Criteria field must be a Product2 SObject field. If the criteria field is not part of the Product Filter Criteria, an empty array is returned.

#### API Version

55

#### Signature

`global List<String> getCriteriaValues(SObjectField criteria)`

### global ManualProduct addManualProduct

Adds a Manual Product to the Product Filter. The parameters are the product id to manually included and a flag to include or exclude it.

#### API Version

55

#### Signature

`global Object toGenericObject(Id productId, Boolean included)`

### global Object toGenericObject

Serializes the product filter information into a generic object. Useful for usage on remote calls.

#### API Version

55

#### Signature

`global Object toGenericObject()`

### global Set\<SObjectField> getCriteriaFields

Returns all Product2 SObject fields used in the Product Filter criteria.

#### API Version

55

#### Signature

`global Set<SObjectField> getCriteriaFields()`

### global TPM_ProductFilter

Creates an empty product filter.

#### API Version

55

#### Signature

`global TPM_ProductFilter()`

### global TPM_ProductFilter load

Loads the Product Filter information from the parameter generic object. The current instance will be cleared and the product filter represented by the payload will be loaded.

#### API Version

55

#### Signature

`global TPM_ProductFilter load(Object data)`

### global TPM_ProductFilter load

Loads the serialized Product Filter information into the current instance. The current instance will be cleared and the product filter represented by the payload will be loaded.

#### API Version

55

#### Signature

`global TPM_ProductFilter load(String payload)`

### global void clear

Removes all information from the Product Filter and makes it empty.

#### API Version

55

#### Signature

`global void clear()`

### global void clearCriteria

Removes all Criteria filters from the ProductFilter instance.

#### API Version

55

#### Signature

`global void clearCriteria()`

### global void removeCriteria

Removes the Criteria filter for the given criteria field. The Criteria field must be a Product2 SObject field.

#### API Version

55

#### Signature

`global void removeCriteria(SObjectField criteria)`

### global void removeManualProduct

Removes the manual product passed as a parameter. If the manual product is not part of the product filter manual products, the parameter will not be removed.

#### API Version

55

#### Signature

`global void removeManualProduct(ManualProduct mp)`

### global void setCriteriaValues

Sets the values for the given criteria field. The Criteria field must be a Product2 SObject field.

#### API Version

55

#### Signature

`global void setCriteriaValues(SObjectField criteria, List<String> values)`

