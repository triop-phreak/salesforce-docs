---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: add7f0a8623fb2e2e629ecc5e9868d5f4aa1e58c2590ad6ab1a87b453312564a
title: ParticipatingCustomers.ParticipatingCustomer Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-participatingcustomers.participatingcustomer/tpm-participatingcustomer-2.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-participatingcustomer-2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ace6de82912fc920c46ecb32d5eac9b68c0c705ba8bc58345d5e980e0645ba5f
products:
  - Consumer Goods
---

# ParticipatingCustomers.ParticipatingCustomer Class

This APEX class provides programmatic access to a Participating Customer associated to an instance of TPM_ParticipatingCustomers.

## Namespace

`cgcloud`

-   **[TPM_ParticipatingCustomers.ParticipatingCustomer Methods](#tpm_participatingcustomersparticipatingcustomer-methods)**  


## TPM_ParticipatingCustomers.ParticipatingCustomer Methods

The following are methods for `TPM_ParticipatingCustomers.ParticipatingCustomer`.

-   **[global Boolean isIncluded](#global-boolean-isincluded)**  


    Returns true if the Participating customer is included, false otherwise.

-   **[global ParticipatingCustomer setIncluded](#global-participatingcustomer-setincluded)**  


    Sets the Participating customer as included or excluded.

-   **[global ParticipatingCustomer setAccountExternalId](#global-participatingcustomer-setaccountexternalid)**  


    Sets the Participating Customer Account External Id value

-   **[global String getAccountExternalId](#global-string-getaccountexternalid)**  


    Returns the Account External ID of the Participating Customer.


### global Boolean isIncluded

Returns true if the Participating customer is included, false otherwise.

#### API Version

55

#### Signature

`global Boolean isIncluded()`

### global ParticipatingCustomer setIncluded

Sets the Participating customer as included or excluded.

#### API Version

55

#### Signature

`global ParticipatingCustomer setIncluded(Boolean value)`

### global ParticipatingCustomer setAccountExternalId

Sets the Participating Customer Account External Id value

#### API Version

55

#### Signature

`global ParticipatingCustomer setAccountExternalId(String value)`

### global String getAccountExternalId

Returns the Account External ID of the Participating Customer.

#### API Version

55

#### Signature

`global String getAccountExternalId()`

