---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abea2cb713bf8a5de3625d7367ab4d5fc28491e54c0b4da3877c22b028debbf7
title: SubAccounts.SubAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-subaccounts.subaccount/tpm-subaccountssubaccount.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-subaccountssubaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e156abb89e616df393a15db4f6dce2a47ae9f1b0066fcf574d5e4d4f5e2a36d9
products:
  - Consumer Goods
---

# SubAccounts.SubAccount

This APEX class provides programmatic access to a single Sub Account information contained in a TPM_SubAccounts instance.

## Namespace


```nolang
cgcloud
```

-   **[TPM_SubAccounts.SubAccount Methods](#tpm_subaccountssubaccount-methods)**  


## TPM_SubAccounts.SubAccount Methods

The following are methods for `TPM_SubAccounts.SubAccount`.

-   **[global Boolean isIncluded](#global-boolean-isincluded)**  


    Gets the included/excluded status of the sub account.

-   **[global Decimal getVolume](#global-decimal-getvolume)**  


    Get the volume percent of the sub account.

-   **[global String getAccountExternalId](#global-string-getaccountexternalid)**  


    Gets the sub account Account External ID.

-   **[global SubAccount setAccountExternalId](#global-subaccount-setaccountexternalid)**  


    Sets the sub account account external ID.

-   **[global SubAccount setIncluded](#global-subaccount-setincluded)**  


    Sets the sub account as included or excluded.

-   **[global SubAccount setVolume](#global-subaccount-setvolume)**  


    Sets the sub account volume percent (Decimal between 0 and 100)


### global Boolean isIncluded

Gets the included/excluded status of the sub account.

#### API Version

55

#### Signature

`global Boolean isIncluded()`

### global Decimal getVolume

Get the volume percent of the sub account.

#### API Version

55

#### Signature

`global Decimal getVolume()`

### global String getAccountExternalId

Gets the sub account Account External ID.

#### API Version

55

#### Signature

`global String getAccountExternalId()`

### global SubAccount setAccountExternalId

Sets the sub account account external ID.

#### API Version

55

#### Signature

`global SubAccount setAccountExternalId(String value)`

### global SubAccount setIncluded

Sets the sub account as included or excluded.

#### API Version

55

#### Signature

`global SubAccount setIncluded(Boolean value)`

### global SubAccount setVolume

Sets the sub account volume percent (Decimal between 0 and 100)

#### API Version

55

#### Signature

`global SubAccount setVolume(Decimal volume)`

