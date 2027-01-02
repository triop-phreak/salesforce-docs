---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: befdb9a774c61699807b8f1c1b28ace7a7387f53b182c558647dcf4b7d514382
title: NetworkBranding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-networkbranding.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-networkbranding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 915a753cb4dbc2f444c377483219ab45805d3bd35f97056037e60f8f63292856
products:
  - Salesforce Platform
---
# NetworkBranding

Represents the branding and color scheme applied to the login pages of an Experience Cloud site. (Experience Cloud sites are represented by the Network component.)

This type extends the [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) type and inherits its `content` and `fullName` fields.

**note:** For branding properties that apply to Experience Builder sites, see [BrandingSet](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-brandingset.md).

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

NetworkBranding components have the suffix `.networkBranding` and are stored in the `networkBranding` folder.

## Version

This object is available in API version 41.0 and later. It replaces the Branding subtype in the Network component.

## Fields

### loginBackgroundImageUrl

- **Type:** string
- **Required:** No
- **Description:** The path to the image URL that appears as the background on the Experience Cloud site’s login page. This URL can be fixed, dynamic, or an uploaded image. A dynamic URL contains the experience ID parameter, `{expid}`, and is resolved dynamically at runtime.

### loginFooterText

- **Type:** string
- **Required:** No
- **Description:** The text that appears in the footer of the Experience Cloud site login page.

### loginLogo

- **Type:** string
- **Required:** No
- **Description:** The logo that appears on the Experience Cloud site login page for external users.

### loginLogoName

- **Type:** string
- **Required:** No
- **Description:** The name of the logo that appears on the Experience Cloud site login page for external users.

### loginPrimaryColor

- **Type:** string
- **Required:** No
- **Introduced:** API version 42.0
- **Description:** The background color of the Login button.

### loginQuaternaryColor

- **Type:** string
- **Required:** No
- **Description:** The background color for the Experience Cloud site’s login page.

### loginRightFrameUrl

- **Type:** string
- **Required:** No
- **Description:** The path to the content of the right frame of the Experience Cloud site login page. This URL can be either fixed or dynamic. A dynamic URL contains the experience ID parameter, `{expid}`. If the URL contains `{expid}`, the URL is resolved dynamically at runtime depending on the parameter's value.

### network

- **Type:** string
- **Required:** No
- **Description:** The name of the Experience Cloud site associated with the branding.

### pageFooter

- **Type:** string
- **Required:** No
- **Description:** An image that appears on the footer of the Experience Cloud site pages. Must be an .html file.

### pageHeader

- **Type:** string
- **Required:** No
- **Description:** An image that appears on the header of the Experience Cloud site pages. Can be an .html, .gif, .jpg, or .png file.

### primaryColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. The color used for the active tab.

### primaryComplementColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. Font color used with primaryColor.

### quaternaryColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. The background color for pages in the Experience Cloud site.

### quaternaryComplementColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. Font color used with quaternaryColor.

### secondaryColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. The color used for the top borders of lists and tables.

### staticLogoImageUrl

- **Type:** string
- **Required:** No
- **Description:** The path to the logo that appears on the Experience Cloud site’s login page. This URL can be fixed, dynamic, or an uploaded image. A dynamic URL contains the experience ID parameter, `{expid}`. If the URL contains `{expid}`, the URL is resolved dynamically at runtime depending on the parameter's value.

### tertiaryColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. The background color for section headers on edit and detail pages.

### tertiaryComplementColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. Font color used with tertiaryColor.

### zeronaryColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. The background color for the header.

### zeronaryComplementColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. Font color used with zeronaryColor.

## Declarative Metadata Sample Definition

A sample XML definition of network branding.

```
<?xml version="1.0" encoding="UTF-8"?>
<NetworkBranding xmlns="http://soap.sforce.com/2006/04/metadata">
    <loginFooterText>salesforce.com</loginFooterText>
    <loginLogo>Communities_Shared_Document_Folder/header2_png.png</loginLogo>
    <loginLogoName>header2.png</loginLogoName>
    <loginBackgroundImageUrl>http://identitycms.herokuapp.com/promo-background.jpg</loginBackgroundImageUrl>
    <loginQuaternaryColor>#B1BAC1</loginQuaternaryColor>
    <loginRightFrameUrl>https://www.example.com/test</loginRightFrameUrl>
    <network>Network 1</network>
    <pageFooter>Branding/footer_html.html</pageFooter>
    <pageHeader>Branding/header_Image.jpg</pageHeader>
    <primaryColor>#AF5800</primaryColor>
    <primaryComplementColor>#FFFFFF</primaryComplementColor>
    <quaternaryColor>#286FB8</quaternaryColor>
    <quaternaryComplementColor>#FFFFFF</quaternaryComplementColor>
    <secondaryColor>#000000</secondaryColor>
    <tertiaryColor>#FFFFFF</tertiaryColor>
    <tertiaryComplementColor>#222222</tertiaryComplementColor>
    <zeronaryColor>#0A3764</zeronaryColor>
    <zeronaryComplementColor>#FFFFFF</zeronaryComplementColor>
</NetworkBranding>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

