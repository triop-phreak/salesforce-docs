---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07e13a0fc7f6118d848303b352f4784bcb93461b265d9a727ce089ee1690613a
title: IframeWhiteListUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-iframewhitelisturl.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-iframewhitelisturl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4eca663fe076416ae18e94cc119dbdf35d4d2f01669d8a8555632cff05be58f2
products:
  - Salesforce Platform
---
# IframeWhiteListUrl

Represents a list of trusted external domains that you allow to frame your Embedded Service, Surveys, and Visualforce pages.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this object’s name.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Context

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 49.0
- **Description:** The type of content in the iframe.
- **Possible values:**
  - **Surveys** — Surveys
  - **VisualforcePages** — VisualforcePages
  - **DisclosureAndComplianceHubConnector** — DisclosureAndComplianceHubConnector

### Url

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique domain that is allowed to frame your Visualforce pages, surveys, or Disclosure and Compliance Hub Connector. Accepts these formats: example.com, *example.com, and https://example.com.

## Usage

To use this object for framing Visualforce pages, on Session Settings in Setup, select **Enable clickjack protection for customer Visualforce pages** either **with headers disabled** or **with standard headers**. These options both allow framing of Visualforce pages on trusted external domains and provide clickjack protection.

Alternatively, you can customize session settings via the SecuritySettings Metadata API type. To use the IframeWhiteListUrl object, set either the `enableClickjackNonsetupUser` or `enableClickjackNonsetupUserHeaderless` field to `true`. For more information, see [SecuritySettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_securitysettings.htm) in the Metadata API Developer Guide.

