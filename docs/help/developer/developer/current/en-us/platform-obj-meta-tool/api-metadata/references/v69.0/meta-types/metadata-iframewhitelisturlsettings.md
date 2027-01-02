---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f29c044c85815fab2a46257dd6235808e6e43f72ac4172b699f4130ed49fd41
title: IframeWhiteListUrlSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-iframewhitelisturlsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-iframewhitelisturlsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 102e5b1aab6690fa2d73c8c862a866342220aac3dc1e30385f547cd4cd9d95ec
products:
  - Salesforce Platform
---

# IframeWhiteListUrlSettings

Represents settings related to the list of trusted external domains that you allow to frame your Visualforce pages or surveys.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this metadata type’s name.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`IframeWhiteListUrlSettings` values are stored in the `IframeWhiteListUrlSettings.settings` file in the `iframeWhiteListUrlSettings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

[IframeWhiteListUrlSettings](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-iframewhitelisturlsettings.md) components are available in API version 49.0 and later.

## Fields

### iframeWhiteListUrls

- **Type:** [IframeWhiteListUrl[]](#iframewhitelisturl-type)
- **Required:** No
- **Description:** The list of external domains that you allow to frame your Visualforce pages or surveys.

## IframeWhiteListUrl Type

Represents the external domains that you allow to frame your Visualforce pages or surveys.

### Fields

#### context

- **Type:** IFrameWhitelistContext (enumeration of type string)
- **Required:** Yes
- **Introduced:** API version 60.0
- **Description:** Required. The type of content in the iframe.
- **Possible values:**
  - **LightningOut** — Reserved for future use. Available in API version 60.0 and later
  - **Surveys**
  - **VisualforcePages**
  - **DisclosureAndComplianceHubConnector**

#### url

- **Type:** string
- **Required:** No
- **Description:** The unique domain that is allowed to frame your Visualforce pages, surveys, or Disclosure and Compliance Hub Connector. Accepts these formats: `example.com`, `*example.com`, and `https://example.com`.

## Declarative Metadata Sample Definition

The following is an example of a [IframeWhiteListUrlSettings](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-iframewhitelisturlsettings.md) component.

```
<?xml version="1.0" encoding="UTF-8"?>
<IframeWhiteListUrlSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <iframeWhiteListUrl>
      <context>Surveys></context>
      <url>example1.com</url>
    </iframeWhiteListUrl>
    <iframeWhiteListUrl>
      <context>VisualforcePages</context>
      <url>example2.com</url>
     </iframeWhiteListUrl>
     <iframeWhiteListUrl>
        <context>DisclosureAndComplianceHubConnector</context>
        <url>example3.com</url>
     </iframeWhiteListUrl>
</IframeWhiteListUrlSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
      <members>IframeWhiteListUrlSettings</members>
      <name>IframeWhiteListUrlSettings</name>
   </types>
    <version>62.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

