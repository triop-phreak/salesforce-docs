---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40dc5b3e631d7b7276196cd069e2b0b1aaf7909dc9843ee93b7d5dac8725772d
title: IdentityProviderSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-identityprovidersettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-identityprovidersettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6b0929caba3c287e4d1dc5fbe3920fd0b1d0b4684f04afbfd4c5d215234e70f
products:
  - Salesforce Platform
---

# IdentityProviderSettings

Represents the settings used to enable or disable Salesforce as a SAML identity provider for single sign-on (SSO).

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See Settings for more details.

## File Suffix and Directory Location

`IdentityProviderSettings` values are stored in the `IdentityProvider.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

Introduced in API version 57.0.

## Special Access Rules

To access IdentityProviderSettings, a user must have the Customize Application user permission.

## Fields

### certificateName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The certificate that Salesforce uses to communicate with SAML SSO service providers, such as third-party service providers or another Salesforce org acting as a service provider. You can enter the name of a self-signed certificate or a certificate signed by a certificate authority.

### enableIdentityProvider

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

Indicates whether Salesforce can be used as a SAML identity provider (`true`) or not (`false`).

## Declarative Metadata Sample Definition

The following is an example of an IdentityProviderSettings component. In this example, Salesforce is enabled as a SAML identity provider.

```
<?xml version="1.0" encoding="UTF-8"?>
<IdentityProviderSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <certificateName>Certificate Name</certificateName>
    <enableIdentityProvider>true</enableIdentityProvider>
</IdentityProviderSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>IdentityProvider</members>
        <name>Settings</name>
    </types>
    <version>57.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

