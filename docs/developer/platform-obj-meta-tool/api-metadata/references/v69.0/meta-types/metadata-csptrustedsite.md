---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24d0c151042317d05a3d714b337752b1809039a792087b3e2afd6c2b13e97b10
title: CspTrustedSite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-csptrustedsite.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-csptrustedsite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a5748baf93b50338f5fdc192312a4527bf06209de3323d86ea6461a042f95eb
products:
  - Salesforce Platform
---

# CspTrustedSite

Represents a trusted URL. For each CspTrustedSite component, you can specify Content Security Policy (CSP) directives and permissions policy directives. Each CSP directive allows Lightning components, third-party APIs, and WebSocket connections to access a resource type from the trusted URL. If the Permissions-Policy HTTP header is enabled, each permissions policy directive grants the trusted URL access to a browser feature. In API version 58.0 and earlier, CspTrustedSite components included only CSP directives and were referred to as CSP Trusted Sites.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CspTrustedSite components are stored in the `cspTrustedSites` directory of the corresponding package directory. The file name matches the unique name of the trusted site, and the extension is `.cspTrustedSite`.

**tip:** Some infrastructure limits the maximum size of HTTP headers. If you allow multiple domains to frame content served by your org, keep the size of the CSP header under 12 KB. Salesforce customers report issues when the header size approaches 16 KB, and third parties often add to the header during processing.

## Version

Introduced in API version 39.0.

## Fields

### canAccessCamera

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether this CspTrustedSite can access the user’s camera (`true`) or not (`false`). The default value is `false`.

This field takes effect only when the `enablePermissionsPolicy` field equals `true` and the `grantCameraAccess` field equals `TrustedUrls` in the [SecuritySettings](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-securitysettings.md) metadata API type.

### canAccessMicrophone

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether this CspTrustedSite can access the user’s microphone (`true`) or not (`false`). The default value is `false`.

This field takes effect only when the `enablePermissionsPolicy` field equals `true` and the `grantMicrophoneAccess` field equals `TrustedUrls` in the [SecuritySettings](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-securitysettings.md) metadata API type.

### context

- **Type:** CspTrustedSiteContext (enumeration of type string)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Declares the scope of the CSP directives for this trusted URL.

For custom Visualforce pages, content is restricted to trusted URLs only if the page’s `cspHeader` attribute is set to `true`.

This field is available in API version 44.0 and later.
- **Possible values:**
  - **All** — Apply the CSP directives to all supported context types.
  - **Communities** — Apply the CSP directives to Experience Builder sites only.
  - **FieldServiceMobileExtension** — Apply the CSP directives to the Field Service Mobile Extensions only. This value is available in API version 47.0 and later.
  - **LEX** — Apply the CSP directives to Lightning Experience pages only.
  - **LightningOut** — Reserved for future use. Available in API version 64.0 and later
  - **VisualForce** — Apply the CSP directives to custom Visualforce pages only. This value is available in API version 55.0 and later.

### description

- **Type:** string
- **Required:** No
- **Description:** The description of this trusted URL.

### endpointUrl

- **Type:** string
- **Required:** Yes
- **Description:** Required. The URL for this CspTrustedSite.

- This field must include a domain name and can include a port. For example, `https://example.com` or `https://example.com:8080`. To reduce repetition, you can use the wildcard character `*` (asterisk). For example, `*.example.com`.
Don't include placeholders or invalid characters. For example, don't use `malformed^url.example.com`, and `https://{subdomain}.example.com`.
- For a third-party API, the URL must begin with https://. For example, `https://example.com`.
- For a WebSocket connection, the URL must begin with wss://. For example, `wss://example.com`.
- For a Chrome extension, use the 32-character extension ID in the format` chrome-extension://abcdefghijklmnopabcdefghijklmnop`. The ID can contain only lowercase letters a–p. Wildcards aren’t supported in Chrome extension URIs.

Before February 2025, it was possible to save a malformed URL. Malformed URLs are excluded from generated CSP HTTP headers. To keep your Trusted URLs list accurate, remove any malformed entries. You can use an Apex class to find all malformed URLs. See the knowledge article, [Identify Malformed Trusted URLs](https://help.salesforce.com/s/articleView?id=005317938&type=1).

To add an `EndpointUrl` based on parameters, build the URL before you add it to this Metadata Type.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this CspTrustedSite is active (`true`) or not (`false`). The default value is `true`.

### isApplicableToConnectSrc

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether Lightning components, third-party APIs, and WebSocket connections can load URLs using script interfaces from this trusted URL (`true`) or not (`false`). This field has a default value of `false`.

### isApplicableToFontSrc

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether Lightning components, third-party APIs, and WebSocket connections can load fonts from this trusted URL (`true`) or not (`false`). This field has a default value of `false`.

### isApplicableToFrameSrc

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether Lightning components, third-party APIs, and WebSocket connections can load resources contained in `<iframe>` elements from this trusted URL (`true`) or not (`false`). This field has a default value of `false`.

### isApplicableToImgSrc

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether Lightning components, third-party APIs, and WebSocket connections can load images from this trusted URL (`true`) or not (`false`). This field has a default value of `false`.

### isApplicableToMediaSrc

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether Lightning components, third-party APIs, and WebSocket connections can load audio and video from this trusted URL (`true`) or not (`false`). This field has a default value of `false`.

In API version 59.0 and later, for each trusted URL, at least one CSPTrustedSite starting with `isApplicable` or `canAccess` must be set to `true.`

In API version 50.0 to 58.0, if all `isApplicable` fields are `false`, the `isApplicableToImgSrc` field is set to `true`. In API version 49.0 and earlier, if all `isApplicable` fields are `false`, these fields all default to `true`.

### isApplicableToStyleSrc

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether Lightning components, third-party APIs, and WebSocket connections can load style sheets from this trusted URL (`true`) or not (`false`). This field has a default value of `false`.

### mobileExtension

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

## Declarative Metadata Sample Definition

A sample XML definition of a trusted site is shown below.

```
<?xml version="1.0" encoding="UTF-8"?>
<CspTrustedSite xmlns="http://soap.sforce.com/2006/04/metadata">
    <canAccessCamera>false</canAccessCamera>
    <canAccessMicrophone>true</canAccessMicrophone>
    <description>Used for Lightning component callout to mapping web service</description>
    <context>LEX</context>
    <endpointUrl>https://www.maptestsite.net/</endpointUrl>
    <isActive>true</isActive>
    <isApplicableToConnectSrc>true</isApplicableToConnectSrc>
    <isApplicableToFontSrc>true</isApplicableToFontSrc>
    <isApplicableToFrameSrc>false</isApplicableToFrameSrc>
    <isApplicableToImgSrc>true</isApplicableToImgSrc>
    <isApplicableToMediaSrc>false</isApplicableToMediaSrc>
    <isApplicableToStyleSrc>true</isApplicableToStyleSrc>
</CspTrustedSite>
```

## Usage

For each CSPTrustedSite component, at least one field starting with `grantAccess` or `isApplicableTo` must be set to `true.`

In API versions 50.0 to 58.0, if all `isApplicable` fields are `false`, the `isApplicableToImgSrc` field is set to `true`. In API version 49.0 and earlier, if all `isApplicable` fields are `false`, those fields all default to `true`.

To ensure smooth integration across Salesforce products, Salesforce includes URLs in each of the CSP directives that correspond to the `isApplicable` fields, even though those URLs aren’t defined as CspTrustedSite components. Salesforce regularly updates those URLs based on the latest requirements.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

