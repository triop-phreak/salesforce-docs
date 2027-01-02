---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e065c4cb59a91dc1fda36e666dc04ed41418c4c7da269fe15aeda050b19dec2
title: Clm Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-clm-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-clm-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3d8cdd2f4fc3f33196ccee942bc171ec0dd538e552bc1d4952c01b51afd5157
products:
  - Salesforce Platform
---

# Clm Class

Create and update Contract Lifecycle Management (CLM) contracts using object ID.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Clm Methods

These methods are for `Clm`. All methods are static.

-   **[createContract(contractInputPayload)](#createcontractcontractinputpayload)**  


    Create contracts using the object ID.

-   **[updateContract(contractInputPayload)](#updatecontractcontractinputpayload)**  


    Update contracts using the object ID.


### `createContract(contractInputPayload)`

Create contracts using the object ID.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ContractOutputRepresentation createContract(ConnectApi.ContractInputRepresentation contractInputPayload)`



#### Parameters

- _contractInputPayload_

    - : Type: [`ConnectApi.ContractInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-contract.md)

      Input payload to create contract.

#### Return Value

Type: [`ConnectApi.ContractOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-contract-output-response.md)

### `updateContract(contractInputPayload)`

Update contracts using the object ID.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ContractOutputRepresentation updateContract(ConnectApi.ContractInputRepresentation contractInputPayload)`



#### Parameters

- _contractInputPayload_

    - : Type: [`ConnectApi.ContractInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-contract.md)

      Input payload to update contract.

#### Return Value

Type: [`ConnectApi.ContractOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-contract-output-response.md)

