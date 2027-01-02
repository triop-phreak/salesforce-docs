---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfb36c82a0506eef2286ef9deb0a3b76e622aa5ec81587361019238de9d4b215
title: AuthConfigProviders
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-authconfigproviders.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authconfigproviders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 289e83b266fed0dcca19ad77f9fc77e9a3c65193f864ac9a13354393871c1a83
products:
  - Salesforce Platform
---

# AuthConfigProviders

Represents an authentication provider that’s configured in an organization. AuthConfigProviders is a child of the AuthConfig object.

This object links the authentication configuration for an organization to the Auth Provider through the `AuthOptionsAuthProvider` field of the [AuthConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authconfig.md) object. The login page of a My Domain or Experience Cloud site can allow multiple SAML configurations and multiple authentication providers. These configurations can be set to show up as buttons on the login page. Each configuration has an AuthConfigProvider object. For more information about how to display these configurations on the login page, see these resources in Salesforce Help.

- My Domain: [Add Identity Providers to the My Domain Login Page](https://help.salesforce.com/s/articleView?id=products.domain_name_login_id_prov.htm&type=5)
- Experience Cloud: [Configure Your Login Page](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_pages_configure.htm&type=5)

## Version

Introduced in API version 32.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- You must have “View Setup and Configuration” permission to view the settings.

## Fields

### AuthConfigId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID for this configuration.

This is a relationship field.
- **Relationship name:** AuthConfig
- **Relationship type:** masterdetail
- **Refers to:** [AuthConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authconfig.html)

### AuthProviderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the Auth. Provider or SAML configuration.

This is a polymorphic relationship field.
- **Relationship name:** AuthProvider
- **Relationship type:** polymorphic
- **Refers to:** [AuthProvider](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authprovider.html), [SamlSsoConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-samlssoconfig.html)

