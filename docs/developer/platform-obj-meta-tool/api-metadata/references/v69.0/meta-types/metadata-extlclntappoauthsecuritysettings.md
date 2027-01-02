---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dabe70ce0991ec38e392543ef371a218b71a334c21891234a4d69ef843716994
title: ExtlClntAppOauthSecuritySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-extlclntappoauthsecuritysettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-extlclntappoauthsecuritysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69f8f4f5ce7f31e2269f05eae3a219edc8d1e371a54cad89cb7a204d444f7f4c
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

