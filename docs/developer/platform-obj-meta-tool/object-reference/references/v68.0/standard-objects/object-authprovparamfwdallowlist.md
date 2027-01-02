---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf5c4f836564dfafd85cebda0414eb2ec07d3cd8471a53b88c6c1ab4db0acca7
title: AuthProvParamFwdAllowlist
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-authprovparamfwdallowlist.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authprovparamfwdallowlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95e6d0560d6534f7e71aca32d1113c844c4670cc6ea58309d1efb24f08f9ff51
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

