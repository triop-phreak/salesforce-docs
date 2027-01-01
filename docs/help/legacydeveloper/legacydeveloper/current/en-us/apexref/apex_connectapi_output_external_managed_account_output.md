---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: df6e3f6b9ea3d329e8264ae6ce4cdc50e620149ef9f2584da77db578624c6dc1
title: ConnectApi.ExternalManagedAccountOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_external_managed_account_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_external_managed_account_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17b68cf384a9639a949ce41df242e05e015b50d3118c02608e9bce2cd59794fa
description: Externally managed account.
---
# ConnectApi.ExternalManagedAccountOutput

Externally managed account.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| accountId | String | ID of the account managed by another account. | 49.0 |
| accountName | String | Name of the external managed account record. | 53.0 |
| address | [ConnectApi.​ExternalManagedAccount​AddressOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_external_managed_account_address_output.htm "Default shipping address for an externally managed account.") | Default shipping address of the external managed account. | 53.0 |
| externalManaged​AccountId | String | ID of the external managed account record. | 49.0 |
| isMyAccount | Boolean | Specifies whether the account is the context user’s account (true) or not (false). | 53.0 |

#### See Also

- [ConnectApi.ExternalManagedAccountCollectionOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_external_managed_account_collection_output.htm "Collection of externally managed accounts.")