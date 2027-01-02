---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99d413c1c154c61a632a8b61b4543cc371a09a459169504c72e3b59b0530f09d
title: OauthOidcSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-oauthoidcsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-oauthoidcsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb79f8ac8ddb2ca228670ea80ed344ce42e2fe7d2465e4ec34ab2741fc80d8ae
products:
  - Salesforce Platform
---
# OauthOidcSettings

Represents org settings for disabling OAuth OpenID Connect authorization flows.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

`OauthOidcSettings` values are stored in the `OauthOidc.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

Introduced in API version 56.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### agentAuthLinking

- **Type:** boolean
- **Required:** No
- **Description:** For internal use only.

### blockOAuthUnPwFlow

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the username-password flow is blocked (`true`) or not blocked (`false`). The default value is `false`.

### blockOAuthUsrAgtFlow

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the user-agent flow is blocked (`true`) or not blocked (`false`). The default value is `false`.

### enableHdlessFgtPswFlow

- **Type:** boolean
- **Required:** No
- **Description:** For internal use only.

### isPkceRequired

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether the OAuth 2.0 Proof Key for Code Exchange (PKCE) security extension is required for variations of the OAuth authorization code flow that access this org (`true`) or not (`false`). This setting requires PKCE for all supported variations of the authorization code flow, including the web server flow, the Authorization Code and Credentials Flow, and their derivatives. The default value is `false`.

### oAuthCdCrdtFlowEnable

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Authorization Code and Credentials Flow is enabled (`true`) or blocked (`false`). The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of the OauthOidcSettings file.

```
<?xml version=“1.0” encoding=“UTF-8"?>
<OauthOidcSettings xmlns=“http://soap.sforce.com/2006/04/metadata”>
    <blockOAuthUnPwFlow>true</blockOAuthUnPwFlow>
    <blockOAuthUsrAgtFlow>true</blockOAuthUsrAgtFlow>
    <oAuthCdCrdtFlowEnable>false</oAuthCdCrdtFlowEnable>
</OauthOidcSettings>
```

## Example Package Manifest

The following is an example `package.xml` that references the previous definition.

```
<?xml version=“1.0" encoding=“UTF-8”?>
<Package xmlns=“http://soap.sforce.com/2006/04/metadata”>
 <types>
 <members>OauthOidc</members>
 <name>Settings</name>
 </types>
 <version>56.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

