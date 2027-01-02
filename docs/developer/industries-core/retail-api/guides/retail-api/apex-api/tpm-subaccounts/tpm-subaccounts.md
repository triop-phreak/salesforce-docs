---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 318440e6c4d94a88a1e5a4550ae7503af2e56e925d455dc56b927fdfa6a161fa
title: SubAccounts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-subaccounts/tpm-subaccounts.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-subaccounts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c952c173a2a10cca6f011aa6c1084b3ee1e32a69defd6cd3245a7fae0380b12
products:
  - Consumer Goods
---

# SubAccounts

Creates an empty sub accounts structure.

## Namespace


```nolang
cgcloud
```

-   **[TPM_SubAccounts Methods](#tpm_subaccounts-methods)**  


## TPM_SubAccounts Methods

The following are methods for `TPM_Scenarios.ScenarioParameter`.

-   **[global List\<SubAccount\> getSubAccounts](#global-listsubaccount-getsubaccounts)**  


    Returns the list of all sub accounts in the sub accounts instance.

-   **[global Object toGenericObject](#global-object-togenericobject)**  


    Serializes the sub accounts information into a generic object. Useful for usage on remote calls.

-   **[global String toJSON](#global-string-tojson)**  


    Serializes the sub accounts information into a String used for storage.

-   **[global SubAccount addSubAccount](#global-subaccount-addsubaccount)**  


    Adds a sub account information to the current SubAccounts instance. The parameters are the Account External Id, a flag to determine if the sub account is included or excluded and it’s volume percentage (between 0 and 100).

-   **[global TPM_SubAccounts](#global-tpm_subaccounts)**  


    Creates an empty sub accounts structure.

-   **[global TPM_SubAccounts load](#global-tpm_subaccounts-load)**  


    Loads the serialized sub accounts information into the current instance. The current instance will be cleared and the sub accounts represented by the payload will be loaded.

-   **[global TPM_SubAccounts load](#global-tpm_subaccounts-load)**  


    Loads the sub accounts information from the parameter generic object. The current instance will be cleared and the sub accounts represented by the payload will be loaded.

-   **[global void clear](#global-void-clear)**  


    Removes all information from the current instance and leaves it empty. Same state as the constructor.

-   **[global void removeSubAccount](#global-void-removesubaccount)**  


    Removes the parameter sub account from the instance. If the Sub Account is not part of the instance, nothing is removed.


### global List\<SubAccount> getSubAccounts

Returns the list of all sub accounts in the sub accounts instance.

#### API Version

55

#### Signature

`global List<SubAccount> getSubAccounts()`

### global Object toGenericObject

Serializes the sub accounts information into a generic object. Useful for usage on remote calls.

#### API Version

55

#### Signature

`global Object toGenericObject()`

### global String toJSON

Serializes the sub accounts information into a String used for storage.

#### API Version

55

#### Signature

`global String toJSON()`

### global SubAccount addSubAccount

Adds a sub account information to the current SubAccounts instance. The parameters are the Account External Id, a flag to determine if the sub account is included or excluded and it’s volume percentage (between 0 and 100).

#### API Version

55

#### Signature

`global SubAccount addSubAccount(String externalid, Boolean included, Decimal volume)`

### global TPM_SubAccounts

Creates an empty sub accounts structure.

#### API Version

55

#### Signature

`global TPM_SubAccounts`

### global TPM_SubAccounts load

Loads the serialized sub accounts information into the current instance. The current instance will be cleared and the sub accounts represented by the payload will be loaded.

#### API Version

55

#### Signature

`global TPM_SubAccounts load(String payload)`

### global TPM_SubAccounts load

Loads the sub accounts information from the parameter generic object. The current instance will be cleared and the sub accounts represented by the payload will be loaded.

#### API Version

55

#### Signature

`global TPM_SubAccounts load(Object data)`

### global void clear

Removes all information from the current instance and leaves it empty. Same state as the constructor.

#### API Version

55

#### Signature

`global void clear()`

### global void removeSubAccount

Removes the parameter sub account from the instance. If the Sub Account is not part of the instance, nothing is removed.

#### API Version

55

#### Signature

`global void removeSubAccount(SubAccount sa)`

