---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a2b039871d387df05573a11769e39a3bc40698f33df5d11a1d5649d7023a7d6
title: ExtlClntAppConfigurablePolicies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-extlclntappconfigurablepolicies.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-extlclntappconfigurablepolicies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2ab20a340ce917a8e8ca6a29bc23e105bc3e85c9ea84fe1ce78be7beafa453e
products:
  - Salesforce Platform
---

# ExtlClntAppConfigurablePolicies

Represents the policies for an external client app to disable or enable plugins.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExtlClntAppConfigurablePolicies components have the suffix `.ecaPlcy` and are stored in the `extlClntAppPolicies` folder.

## Version

Introduced in API version 60.0.

## Special Access Rules

The View all External Client Apps, view their settings, and edit their policies user permission is required for users with admin roles to configure OAuth policies.

## Fields

### externalClientApplication

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the external client app associated with the plugins.

### isCanvasPluginEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** If `true`, the Canvas app plugin is enabled. If `false`, the Canvas app plugin is disabled. The default value is `true`.

### isEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

### isMobilePluginEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** If `true`, the Mobile plugin is enabled. If `false`, the Mobile plugin is disabled. The default value is `true`.

### isNotificationPluginEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** If `true`, the Notification plugin is enabled. If `false`, the Notification plugin is disabled. The default value is `true`.

### isOauthPluginEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** If `true`, the OAuth plugin is enabled. If `false`, the OAuth plugin is disabled. The default value is `true`.

### isPushPluginEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** If `true`, the Push Notification plugin is enabled. If `false`, the Push Notification plugin is disabled. The default value is `true`.

### isSamlPluginEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** If `true`, the SAML plugin is enabled. If `false`, the SAML plugin is disabled. The default value is `true`.

### label

- **Type:** string
- **Required:** No
- **Description:** The OAuth policies name for the external client app.

### startPage

- **Type:** ExtlClntAppStartPage (enumeration of type string)
- **Required:** No
- **Description:** Determines which URL to use for the start page.

- Custom
- None
- OAuth

Available in API version 63.0 and later.

### startUrl

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** The custom URL where users are directed after they authenticate. For example, direct users to a specific page in the service provider app.

## Declarative Metadata Sample Definition

This example shows an ExtlClntAppConfigurablePolicies component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExtlClntAppConfigurablePolicies xmlns="http://soap.sforce.com/2006/04/metadata">
    <externalClientApplication>myeca</externalClientApplication>
    <isEnabled>true</isEnabled>
....<isCanvasPluginEnabled>true</isCanvasPluginEnabled>
    <isMobilePluginEnabled>true</isMobilePluginEnabled>
    <isNotificationPluginEnabled>true</isNotificationPluginEnabled>    
    <isOauthPluginEnabled>true</isOauthPluginEnabled>
    <isPushPluginEnabled>true</isPushPluginEnabled>
    <isSamlPluginEnabled>true</isSamlPluginEnabled>
    <label>myecapolicy</label>
    <startPage>OAuth</startPage>
    <startUrl>https://example.org</startUrl>
</ExtlClntAppConfigurablePolicies>
```

This example `package.xml` references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ExternalClientApplication</name>
    </types>
    <types>
        <members>*</members>
        <name>ExtlClntAppOauthSettings</name>
    </types>
    <types>
        <members>*</members>
        <name>ExtlClntAppGlobalOauthSettings</name>
    </types>
    <types>
        <members>*</members>
        <name>ExtlClntAppOauthConfigurablePolicies</name>
    </types>
    <types>
        <members>*</members>
        <name>ExtlClntAppConfigurablePolicies</name>
    </types>
    <version>60.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

