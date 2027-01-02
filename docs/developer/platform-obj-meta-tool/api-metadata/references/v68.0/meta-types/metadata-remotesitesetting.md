---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8176af0d4e5c9b91507cbe875fe2b8253ceb7f9899276362f4d1174e624bc342
title: RemoteSiteSetting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-remotesitesetting.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-remotesitesetting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b763e3794f08b7f6eb9c61d59c0c05d69cf87e35fe63bb4f6784b8bf7f3930ef
products:
  - Salesforce Platform
---
# RemoteSiteSetting

Represents a remote site setting. Before any Visualforce page, Apex callout, or JavaScript code using XmlHttpRequest in an s-control or custom button can call an external site, that site must be registered in the Remote Site Settings page, or the call fails.

[RemoteSiteSetting](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-remotesitesetting.md)

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

[RemoteSiteSetting](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-remotesitesetting.md) components are stored in the `remoteSiteSettings` directory of the corresponding package directory. The file name matches the unique name of the remote site setting, and the extension is `.remoteSite`.

## Version

[RemoteSiteSetting](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-remotesitesetting.md) components are available in API version 19.0 and later.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** The description explaining what this remote site setting is used for.

### disableProtocolSecurity

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether code within Salesforce can access the remote site regardless of whether the user's connection is over HTTP or HTTPS (`true`) or not (`false`). When `true`, code within Salesforce can pass data from an HTTPS session to an HTTP session, and vice versa.

Only set to `true` if you understand the security implications.

### fullName

- **Type:** string
- **Required:** No
- **Description:** The name can only contain characters, letters, and the underscore (_) character. The name must start with a letter, and can’t end with an underscore or contain two consecutive underscore characters.

Inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component, this field isn’t defined in the WSDL for this component. It must be specified when creating, updating, or deleting. See create() to see an example of this field specified for a call.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates if the remote site setting is active (`true`) or not (`false`).

### url

- **Type:** string
- **Required:** Yes
- **Description:** Required. The URL for the remote site.

## Declarative Metadata Sample Definition

A sample XML definition of a remote site setting is shown in this code block.

```
<?xml version="1.0" encoding="UTF-8"?>
<RemoteSiteSetting xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Used for Apex callout to mapping web service</description>
    <disableProtocolSecurity>false</disableProtocolSecurity>
    <isActive>true</isActive>
    <url>https://www.maptestsite.net/mapping1</url>
</RemoteSiteSetting>
```

