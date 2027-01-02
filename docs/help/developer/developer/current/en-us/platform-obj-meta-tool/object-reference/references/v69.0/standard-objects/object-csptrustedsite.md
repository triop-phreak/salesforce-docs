---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3b24d6258e6227a5f4df1750f1df4a5636cc7ac7b28b982d99b3fc5f78dcacf
title: CspTrustedSite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-csptrustedsite.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-csptrustedsite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1ef179fc6affb664b60dcc430ebed5b241661fba7641a30fb9cb3b9dc24b6ea
products:
  - Salesforce Platform
---

# CspTrustedSite

Represents a trusted URL.

## Version

Introduced in API version 39.0.

In API version 58.0 and earlier, CspTrustedSite included only CSP directives and was referred to as CSP Trusted Sites in Salesforce Setup.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CanAccessCamera

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Indicates whether this CspTrustedSite can access the user’s camera. The default value is `false`.

This field takes effect only when the `enablePermissionsPolicy` field equals `true` and the `grantCameraAccess` field equals `TrustedUrls` in the SecuritySettings metadata API type.

### CanAccessMicrophone

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Indicates whether this CspTrustedSite can access the user’s microphone. The default value is `false`.

This field takes effect only when the `enablePermissionsPolicy` field equals `true` and the `grantMicrophoneAccess` field is `TrustedUrls` in the SecuritySettings metadata API type.

### Context

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Declares the scope of the CSP directives for this trusted URL.

For custom Visualforce pages, content is restricted to trusted URLs only if the page’s `cspHeader` attribute is set to `true`.
- **Possible values:**
  - **All** — All — Apply the CSP directives to all supported context types.
  - **Communities** — Communities — Apply the CSP directives to Experience Builder sites only.
  - **FieldServiceMobileExtension** — FieldServiceMobileExtension — Apply the CSP directives to the Field Service Mobile Extensions only.
  - **LEX** — LEX — Apply the CSP directives to Lightning Experience only.
  - **LightningOut** — LightningOut — Reserved for future use. Available in API version 64.0 and later
  - **VisualForce** — VisualForce — Apply the CSP directives to custom Visualforce pages only. This value is available in API version 55.0 and later.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the trusted URL. Limit: 255 characters.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The developer name of the trusted URL.

Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### EndpointUrl

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The URL for this CspTrustedSite.

- This field must include a domain name and can include a port. For example, `https://example.com` or `https://example.com:8080`. To reduce repetition, you can use the wildcard character `*` (asterisk). For example, `*.example.com`.
 Don't include placeholders or invalid characters. For example, don't use `malformed^url.example.com`, and `https://{subdomain}.example.com`.
- For a third-party API, the URL must begin with https://. For example, `https://example.com`.
- For a WebSocket connection, the URL must begin with wss://. For example, `wss://example.com`.
- For a Chrome extension, use the 32-character extension ID in the format` chrome-extension://abcdefghijklmnopabcdefghijklmnop`. The ID can contain only lowercase letters a–p. Wildcards aren’t supported in Chrome extension URIs.

Before February 2025, it was possible to save a malformed URL. Malformed URLs are excluded from generated CSP HTTP headers. To keep your Trusted URLs list accurate, remove any malformed entries. You can use an Apex class to find all malformed URLs. See the knowledge article, [Identify Malformed Trusted URLs](https://help.salesforce.com/s/articleView?id=005317938&type=1).

To add a URL based on parameters, build the URL before you update the `EndpointUrl` field.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this CspTrustedSite is active.

### IsApplicableToConnectSrc

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 48.0
- **Description:** Indicates whether Lightning components, third-party APIs, and WebSocket connections can load URLs using script interfaces from this trusted URL.

### IsApplicableToFontSrc

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 48.0
- **Description:** Indicates whether Lightning components, third-party APIs, and WebSocket connections can load fonts from this trusted URL.

### IsApplicableToFrameSrc

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 48.0
- **Description:** Indicates whether Lightning components, third-party APIs, and WebSocket connections can load resources contained in `<iframe>` elements from this trusted URL.

### IsApplicableToImgSrc

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 48.0
- **Description:** Indicates whether Lightning components, third-party APIs, and WebSocket connections can load images from this trusted URL.

### IsApplicableToMediaSrc

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 48.0
- **Description:** Indicates whether Lightning components, third-party APIs, and WebSocket connections can load audio and video from this trusted URL.

### IsApplicableToStyleSrc

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 48.0
- **Description:** Indicates whether Lightning components can load style sheets from this trusted URL.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language for the trusted URL.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Master label for this trusted URL.

### MobileExtensionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 48.0
- **Relationship name:** MobileExtension
- **Relationship type:** relationship
- **Refers to:** FieldServiceMobileExtension

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Namespace prefix for this trusted URL.

## Usage

For each CSPTrustedSite, at least one field starting with `grantAccess` or `isApplicableTo` must be set to `true`.

In API versions 50.0 to 58.0, if all `isApplicable` fields are `false`, the `isApplicableToImgSrc` field is set to `true`. In API version 49.0 and earlier, if all `isApplicable` fields are `false`, those fields all default to `true`.

To ensure smooth integration across Salesforce products, Salesforce includes URLs in each of the CSP directives that correspond to the `isApplicable` fields, even though those URLs aren’t defined as CspTrustedSite components. Salesforce regularly updates those URLs based on the latest requirements.

