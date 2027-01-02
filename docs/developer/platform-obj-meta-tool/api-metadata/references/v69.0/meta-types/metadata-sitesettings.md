---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db6476cf2d28b721cc04c653f1c2047912c709eea380aede583c1ffef6ce169a
title: SiteSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-sitesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sitesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfe08a2419d33156391e4a48ebc5f623308b72f77849ff2b1ef4f046225c7070
products:
  - Salesforce Platform
---
# SiteSettings

Represents the settings for Experience Cloud sites and for [Salesforce Sites](https://help.salesforce.com/articleView?id=sites_overview.htm&type=5).

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SiteSettings values are stored in a single file named `Site.settings` in the `settings` directory. The `.settings` files are different from other named components because there’s only one `.settings` file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### enableEnhancedSitesAndContentPlatform

- **Type:** boolean
- **Required:** No
- **Version:** Available in API version 56.0 through 62.0.

Removed in API version 63.0 and later.
- **Description:** Indicates whether the enhanced sites and content platform for Experience Cloud is enabled for your org (`true`) or not (`false`). The default is `true`. When `true`, new LWR sites and enhanced CMS workspaces are hosted together on a redesigned platform that offers partial deployment, site content search, and easy content management. Enhanced LWR sites are represented by the [DigitalExperienceBundle](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-digitalexperiencebundle.md) and [DigitalExperienceConfig](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-digitalexperienceconfig.md) types.

### enableExpBuilderCopilot

- **Type:** boolean
- **Required:** No
- **Description:** Enables Agentforce (beta) in Experience Builder for enhanced LWR sites. The default value is `false`. Available in API 64.0 and later.

**note:** Agentforce Experience Builder Agent is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or your written Unified Pilot Agreement, and following terms in the Product Terms Directory: Non-GA Agentforce , the Non-GA Open AI LLM Provider and the Non-GA Credit Consumption. Use of this pilot or beta service consumes Einstein Requests and is at the Customer’s sole discretion.

### enableExperienceFriendlyUrls

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether SEO-friendly URL snippets, or “slugs,” are enabled for your org (`true`) or not (`false`). The default is `false`. When `true`, available only in B2C Commerce LWR sites. Available only in API version 58.0. In API version 59.0 and later, use `expFriendlyUrlsAsDefault` in the [Network](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-network.md) type.

### enableProxyLoginICHeader

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether security tokens for API logins from callouts (in API version 31.0 and earlier) are required (`true`) or not (`false`). The default value is `true`.

### enableSitesRecordReassignOrgPref

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 63.0 and later.

Available in API version 48.0 through 63.0.
- **Description:** When `true`, indicates when the org assigns records created by guest users of a site to a default owner in the org. When `false`, the guest user remains the owner of the record. The default value is `false`.

### enableTopicsInSites

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether guest and authenticated external users can view topics in Salesforce Sites and Salesforce portals (`true`) or not (`false`). The default value is `false`.

### enableVisualforceApiAccessAllowed

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 52.0 and later.
- **Description:** Allow users of Visualforce pages to override API access control restrictions and access APIs when the `enableAdminApprovedAppsOnly` in ConnectedAppSettings is enabled (`true`). The default value is `false`.

### enableWebruntimeBYOTemplate

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Version:** Removed in API version 51.0.
- **Description:** Indicates whether the Build Your Own (LWC) template is available in Experience Builder. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of a SiteSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<SiteSettings xmlns="http://soap.sforce.com/2006/04/metadata">
     <enableProxyLoginICHeader>true</enableProxyLoginICHeader>
     <enableTopicsInSites>false</enableTopicsInSites>
</SiteSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Site</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

