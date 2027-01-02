---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 065be67f63524cb35675d28c748b51f8af9eb271ad1e4d1e674dc4c79af9e3f5
title: RedirectWhitelistUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-redirectwhitelisturl.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-redirectwhitelisturl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f4bf94847a022f40243f506cbfb0fa922f65ea55d51f8421102caa6a0e24185
products:
  - Salesforce Platform
---
# RedirectWhitelistUrl

Represents a trusted URL that’s excluded from redirection restrictions when the `redirectionWarning` or `redirectBlockModeEnabled` field on the SessionSettings Metadata type is set to `true`.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this metadata type’s name.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

RedirectWhitelistUrl components have the suffix `.redirectWhitelistUrl` and are stored in the `redirectWhitelistUrls` folder.

## Version

Introduced in API version 48.0.

## Special Access Rules

Only authenticated internal and external users with the View Setup and Customize Application permissions can access or edit this type.

## Fields

### url

- **Type:** string
- **Required:** Yes
- **Description:** Required. The trusted URL.

These formats are accepted: `example.com`, `*.example.com`, and `https://example.com`.

The host section of the URL can include an asterisk (`*`) as a wildcard. Otherwise, the URL cannot be malformed. Examples of malformed URLs that fail a syntax check are `malformed^url.example.com`, and `https://{subdomain}.example.com`.

To add a `URL` based on parameters, build the URL before you add it to this Metadata Type.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

