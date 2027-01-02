---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9cec317df838aa648651f9e50e7841ddb9eb8d38b0d7555094f7e813da3c720
title: ExtlClntAppOauthSecurityTokenIpRange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-extlclntappoauthsecuritytokeniprange.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlclntappoauthsecuritytokeniprange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 836d30b6164b9ad3da591d76950f333a25972352dbdcb434a658dcce39ff30b2
products:
  - Salesforce Platform
---
# ExtlClntAppOauthSecurityTokenIpRange

## Version

Introduced in API version 66.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort

### EndIpAddress

- **Type:** string
- **Properties:** Filter, Group, Sort

### ExtlClntAppOauthSecurityId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** ExtlClntAppOauthSecurity
- **Relationship type:** masterdetail
- **Refers to:** [ExtlClntAppOauthSecuritySettings](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlclntappoauthsecuritysettings.html)

### StartIpAddress

- **Type:** string
- **Properties:** Filter, Group, Sort

