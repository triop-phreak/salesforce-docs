---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bac9c3f868f285b3dae9ae9c306725c9567fe5795b7fbe79315074a2b792dc34
title: LoginDiscoveryMethod Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/logindiscoverymethod/apex-enum-auth-logindiscoverymethod.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-auth-logindiscoverymethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d13623802f32985193e3707f65bd7ef57b4e632c7257627391b31868f8a9e4bd
products:
  - Salesforce Platform
---

# LoginDiscoveryMethod Enum

Contains methods used to verify the user’s identity when the My Domain login process uses Login Discovery.

## Usage

Specifies the verification method used to authenticate internal users when My Domain is set up for Login Discovery.

## Enum Values

`Auth.LoginDiscoveryMethod` enum has the following values.

|Value|Description|
|-----|-----------|
|`LIGHTNING_LOGIN`|Verify identity by Lightning Login, which lets internal users log in with Salesforce Authenticator.|
|`PASSWORD`|Verify identity by entering a password.|
| | |

