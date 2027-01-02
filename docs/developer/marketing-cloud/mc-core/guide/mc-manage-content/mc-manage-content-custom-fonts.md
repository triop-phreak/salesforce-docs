---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35dc6d579b735c348e05fca4b3e17f2046d39871f3e20fa09cbb34e2c8b6f907
title: Manage Custom Fonts in Marketing Cloud Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-content/mc-manage-content-custom-fonts.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-custom-fonts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b72a0ae95731f7ef438f6bc644cdf551836fa10d8602368e6be0a29265a54ba
products:
  - Marketing Cloud Next
---
# Manage Custom Fonts in Marketing Cloud Next

To add an external font file to your Marketing Cloud Next content workspace, upload it from your computer or specify the URL. Use custom fonts in emails, landing pages, forms, and content blocks without depending on a publicly available content delivery network (CDN) URL.

## Prerequisite

Retrieve the ID of the folder or workspace where you want to add the font. See [Manage Content Workspaces](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-workspaces.md) and [Manage Content Folders](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-folders.md).

## Add a Font to Your Content Workspace

There are two ways to add a font to your content workspace. The easiest method is to specify an external URL where the font is hosted. Alternatively, you can upload a font file from your computer by creating a multipart POST request that includes the encoded binary data for the font.

### Add a Font by Specifying an External URL

To add a font hosted at an external URL, issue a POST request to the `/services/data/{apiVersion}/connect/cms/contents` endpoint. The body of the request uses an `application/json` Content-Type value.

| Property                                 | Data Type | Description                                                                           |
| ---------------------------------------- | --------- | ------------------------------------------------------------------------------------- |
| `contentBody.sfdc_cms:media.source.type` | string    | Required. The source of the content item. For externally hosted fonts, use `url`.     |
| `contentBody.sfdc_cms:media.source.url`  | string    | Required. The URL of the externally hosted font.                                      |
| `contentSpaceOrFolderId`                 | string    | Required. The ID of the workspace or folder to add the font to.                       |
| `contentType`                            | string    | Required. The type of the content item. For custom fonts, use `sfdc_cms__customFont`. |
| `title`                                  | string    | Required. A name that identifies the font in your content workspace.                  |

```json
POST /services/data/{apiVersion}/connect/cms/contents HTTP/1.1
Host: {subdomain}.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN

{
  "contentSpaceOrFolderId": "0ZuQZ0000004YSv0AM",
  "contentType": "sfdc_cms__customFont",
  "title": "Brand Sans Regular",
  "contentBody": {
    "sfdc_cms:media": {
      "source": {
        "type": "url",
        "url": "https://fonts.example.com/brand-sans-regular.woff2"
      }
    }
  }
}
```

**note:** The API doesn't validate that the URL resolves to a valid font file. Double-check the URL that you provide.

### Add a Font by Uploading a Font File

To upload a font file, issue a `multipart/form-data` POST request to the `/services/data/{apiVersion}/connect/cms/contents` endpoint.

Include a JSON part named `ManagedContentInputParam` and a binary part named `contentData`. Set the `contentData` part's content type to `font/woff2`, `font/ttf`, or `font/otf`, depending on the type of font. Include the font file as a base64-encoded string.

```json
POST /services/data/{apiVersion}/connect/cms/contents HTTP/1.1
Host: {subdomain}.my.salesforce.com
Content-Type: multipart/form-data; boundary=BOUNDARY
Authorization: Bearer YOUR_BEARER_TOKEN

--BOUNDARY
Content-Disposition: form-data; name="ManagedContentInputParam"
Content-Type: application/json; charset=UTF-8

{
  "contentSpaceOrFolderId": "0ZuQZ0000004YSv0AM",
  "contentType": "sfdc_cms__customFont",
  "title": "Brand Sans Regular",
  "contentBody": {
    "sfdc_cms:media": {
      "source": {
        "type": "file"
      }
    }
  }
}
--BOUNDARY
Content-Disposition: form-data; name="contentData"; filename="BrandFont.woff2"
Content-Type: font/woff2

<binary font data>
--BOUNDARY--
```

The API returns `201 Created`, and the response body includes metadata about the font content. The response contains the uploaded file's Salesforce record ID in `contentBody.sfdc_cms:media.source.ref` and a CMS delivery path in `contentBody.sfdc_cms:media.url`.

## Retrieve a Custom Font

To retrieve a Custom Font content item, issue a GET request to the `/services/data/{apiVersion}/connect/cms/contents/{contentId}` endpoint. Replace `{contentId}` with the ID of the font content item.

```json
GET /services/data/{apiVersion}/connect/cms/contents/MCYONP3DRPAVGRHJ5HOREVW47SZI HTTP/1.1
Host: {subdomain}.my.salesforce.com
Authorization: Bearer YOUR_BEARER_TOKEN
```

If the request is successful, the response includes the font source and the content item metadata.

```json
{
  "apiName": "MCYONP3DRPAVGRHJ5HOREVW47SZI",
  "contentBody": {
    "sfdc_cms:media": {
      "source": {
        "fileSize": null,
        "mimeType": null,
        "type": "url",
        "url": "https://fonts.example.com/brand-sans-regular.woff2"
      },
      "url": "https://fonts.example.com/brand-sans-regular.woff2"
    }
  },
  "contentFqn": "marketing--Default_Content_Workspace.sfdc_cms__customFont--MCYONP3DRPAVGRHJ5HOREVW47SZI",
  "contentKey": "MCYONP3DRPAVGRHJ5HOREVW47SZI",
  "contentType": {
    "fullyQualifiedName": "sfdc_cms__customFont",
    "name": "Custom Font"
  },
  "contentVersion": 1,
  "isPublished": false,
  "managedContentId": "20YRZ000000eurV2AQ",
  "managedContentVariantId": "9PsRZ000000e2W90AI",
  "status": {
    "label": "Draft",
    "status": "Draft"
  },
  "title": "Brand Sans WOFF2 Regular",
  "urlName": "brand-sans-woff2-regular",
  "variantVersion": "1.1"
}
```

For a URL source, `contentBody.sfdc_cms:media.url` matches the source URL. For a file source, it contains the CMS delivery path. The response also provides the `managedContentId` that you use to [publish the content item](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-publish.md).

## See Also

- [Manage Content Folders](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-folders.md)
- [Manage Content Workspaces](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-workspaces.md)
- [Publish Content Items](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-publish.md)
- API Reference: [Custom Font Content](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-font)
