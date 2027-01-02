---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67cbb948d3f19288c7b468bebf2e6621310cf9de84b3a48b9db8aa1632d51995
title: ExtlClntAppOauthSecuritySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-extlclntappoauthsecuritysettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-extlclntappoauthsecuritysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ad40c8ba9c96853937bc7662bd828708f3965292aba89f2c3a4f4069afafb3c
products:
  - Salesforce Platform
---
# ExtlClntAppOauthSecuritySettings

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### externalClientApplication

- **Type:** string
- **Required:** Yes

### label

- **Type:** string
- **Required:** No
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### tlsClientAuthCertParamType

- **Type:** TlsClientAuthCertParamType (enumeration of type string)
- **Required:** No

### tlsClientAuthCertParamValue

- **Type:** string
- **Required:** No

### tokenIpRanges

- **Type:** [ExtlClntAppOauthSecurityTokenIpRange[]](#extlclntappoauthsecuritytokeniprange-type)
- **Required:** No

## ExtlClntAppOauthSecurityTokenIpRange Type

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### endIpAddress

- **Type:** string
- **Required:** Yes

#### startIpAddress

- **Type:** string
- **Required:** Yes

