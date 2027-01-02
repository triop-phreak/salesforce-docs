---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b286f7c598313b8fb4086a318a6922bca63afd780225f5974bd5631aa855ddcc
title: ParticipatingCustomers Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-participatingcustomers/tpm-participatingcustomers.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-participatingcustomers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35d8b87cb7f713b51c68d641746ce10c9720ca7d1586c9addb660a789fa31c6a
products:
  - Consumer Goods
---

# ParticipatingCustomers Class

This APEX class provides programmatic access to the TPM Promotion Participating Customers List used in the Promotion Push process.

## Namespace


```nolang
cgcloud
```

-   **[TPM_ParticipatingCustomers Methods](#tpm_participatingcustomers-methods)**  


## TPM_ParticipatingCustomers Methods

The following are methods for `TPM_ParticipatingCustomers`.

-   **[global Object toGenericObject](#global-object-togenericobject)**  


    Serializes the information of the participating customers to a generic Object instance. Useful for using the information in Remote calls.

-   **[global ParticipatingCustomer addParticipatingCustomer](#global-participatingcustomer-addparticipatingcustomer)**  


    Adds a new Participating Customer to the instance. The input parameters are the external id of the Account records and a boolean parameter to determine if the participating customer is included or excluded.

-   **[global List\<ParticipatingCustomer\> getParticipatingCustomers](#global-listparticipatingcustomer-getparticipatingcustomers)**  


    Adds a new Participating Customer to the instance. The input parameters are the external id of the Account records and a boolean parameter to determine if the participating customer is included or excluded.

-   **[global void removeParticipatingCustomer](#global-void-removeparticipatingcustomer)**  


    Removes the passed in participating customer from the instance. If the participating customers is not contained in the instance, nothing is removed.

-   **[global String toJSON](#global-string-tojson)**  


    Serializes the information of the participating customers information for storage.

-   **[global TPM_ParticipatingCustomers](#global-tpm_participatingcustomers)**  


    Creates an empty structure with no participating customers.

-   **[global TPM_ParticipatingCustomers load](#global-tpm_participatingcustomers-load)**  


    Deserializes the information of the participating customers from the input generic object. The current instance will be cleared and the participating customers represented by the input will be loaded.

-   **[global TPM_ParticipatingCustomers load](#global-tpm_participatingcustomers-load)**  


    Deserializes the information of the participating customers from the input payload. The current instance will be cleared and the participating customers represented by the payload will be loaded.

-   **[global void clear](#global-void-clear)**  


    Removes all information about all participating customers for the current instance.


### global Object toGenericObject

Serializes the information of the participating customers to a generic Object instance. Useful for using the information in Remote calls.

#### API Version

55

#### Signature

`global Object toGenericObject()`

### global ParticipatingCustomer addParticipatingCustomer

Adds a new Participating Customer to the instance. The input parameters are the external id of the Account records and a boolean parameter to determine if the participating customer is included or excluded.

#### API Version

55

#### Signature

`global ParticipatingCustomer addParticipatingCustomer(String externalid, Boolean included)`

### global List\<ParticipatingCustomer> getParticipatingCustomers

Adds a new Participating Customer to the instance. The input parameters are the external id of the Account records and a boolean parameter to determine if the participating customer is included or excluded.

#### API Version

55

#### Signature

`global List<ParticipatingCustomer> getParticipatingCustomers()`

### global void removeParticipatingCustomer

Removes the passed in participating customer from the instance. If the participating customers is not contained in the instance, nothing is removed.

#### API Version

55

#### Signature

`global void removeParticipatingCustomer(ParticipatingCustomer sa)`

### global String toJSON

Serializes the information of the participating customers information for storage.

#### API Version

55

#### Signature

`global String toJSON()`

### global TPM_ParticipatingCustomers

Creates an empty structure with no participating customers.

#### API Version

55

#### Signature

`global TPM_ParticipatingCustomers()`

### global TPM_ParticipatingCustomers load

Deserializes the information of the participating customers from the input generic object. The current instance will be cleared and the participating customers represented by the input will be loaded.

#### API Version

55

#### Signature

`global TPM_ParticipatingCustomers load(Object data)`

### global TPM_ParticipatingCustomers load

Deserializes the information of the participating customers from the input payload. The current instance will be cleared and the participating customers represented by the payload will be loaded.

#### API Version

55

#### Signature

`global TPM_ParticipatingCustomers load(String payload)`

### global void clear

Removes all information about all participating customers for the current instance.

#### API Version

55

#### Signature

`global void clear()`

