---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf192e80f8fd00f778ea5e13b7cceb4cbd15a757758bce71599db0985ef99505
title: AuthProvParamFwdAllowlist
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-authprovparamfwdallowlist.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authprovparamfwdallowlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e4f3767ce6622e60041f1a5dc8229fd64aea368bd04e24348641514f0905cbe
products:
  - Salesforce Platform
---

# AuthProvParamFwdAllowlist

Represents an allowlisted URL parameter that can be forwarded from authentication provider client configuration URLs to the authorization URL. Use this type to add custom functionality to authentication providers. For example, allowlist a `ui_locales` parameter and use it to send a user's language preference from Salesforce to the third-party provider's login page.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AuthProviderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the authentication provider associated with the allowlist.

This field is a relationship field.
- **Relationship name:** AuthProvider
- **Relationship type:** relationship
- **Refers to:** [AuthProvider](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authprovider.html)

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A description for the allowlisted URL parameter.

### Param

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the parameter, such as `ui_locales` or `login_hint`.

