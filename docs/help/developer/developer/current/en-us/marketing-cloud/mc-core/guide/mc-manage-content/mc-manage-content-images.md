---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0422a3d4fcc392bbb289fb7bb6044e9e099b659d83161a18fe2bb79a8446c97b
title: Manage Images in Marketing Cloud Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-content/mc-manage-content-images.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-images.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f4c75d5352ccdcb8726072511223fd70fa0cb4e9db0fe4adfd89fb8f76ceff9
products:
  - Marketing Cloud Next
---
# Manage Images in Marketing Cloud Next

To add an image to your Marketing Cloud Next content workspace, upload a file from your computer, reuse a file from your content workspace, or specify an image URL. You can include images in emails, landing pages, forms, and content blocks.

## Prerequisite

Retrieve the ID of the folder or workspace where you want to add the image. See [Manage Content Workspaces](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-workspaces.md) and [Manage Content Folders](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-folders.md).

## Add an Image to Your Content Workspace

Add an image to your content workspace by using one of these methods.

- Upload an image file from your computer.
- Create an image from a file in your content workspace.
- Reference an image hosted at an external URL.

For all three methods, issue a POST request to the `/services/data/{apiVersion}/connect/cms/contents` endpoint. In the request body, include the properties in this table.

| Property                                 | Data Type | Description                                                                                                                                             |
| ---------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contentBody.altText`                    | string    | Alternative text that describes the image.                                                                                                              |
| `contentBody.sfdc_cms:media.source.ref`  | string    | Required only when you use a file that exists in your content workspace. The CMS file ID of the file. Omit this property when you upload a file.        |
| `contentBody.sfdc_cms:media.source.type` | string    | Required. The source of the image. Use `file` for an uploaded file or a file in your content workspace. Use `url` for an externally hosted image.       |
| `contentBody.sfdc_cms:media.source.url`  | string    | Required only when you reference an external URL. The public URL of the image.                                                                          |
| `contentBody.thumbnail`                  | object    | The thumbnail image.                                                                                                                                    |
| `contentSpaceOrFolderId`                 | string    | Required. The ID of the workspace or folder to add the image to.                                                                                        |
| `contentType`                            | string    | Required. The type of the content item. For images, use `sfdc_cms__image`.                                                                              |
| `title`                                  | string    | Required. A name that identifies the image in your content workspace. Specify the title at the top level of the request body, not inside `contentBody`. |

**important:** The `contentBody` object accepts only `altText`, `thumbnail`, and `sfdc_cms:media`. If you include any other property, such as `sfdc_cms:title` or `sfdc_cms:description`, the API returns an HTTP 400 response.

The API determines the correct `size` and `mimeType` properties for the image, so don't include them in your request.

You can add an GIF, JPG, JPEG, PNG, SVG, or WEBP file up to 25 MB.

### Add an Image by Uploading a File

To upload an image file, issue a `multipart/form-data` POST request. The request includes two parts:

- A JSON part named `ManagedContentInputParam` with the content type `application/json`. This part contains the image metadata.
- A binary part named `contentData`. Set its content type to match the type of image, such as `image/jpeg`. This part contains the image file data.

In the `ManagedContentInputParam` part, set `contentBody.sfdc_cms:media.source.type` to `file`. Don't include `ref`, `size`, or `mimeType`.

```json
POST /services/data/{apiVersion}/connect/cms/contents HTTP/1.1
Host: {subdomain}.my.salesforce.com
Content-Type: multipart/form-data; boundary=BOUNDARY
Authorization: Bearer YOUR_BEARER_TOKEN

--BOUNDARY
Content-Disposition: form-data; name="ManagedContentInputParam"
Content-Type: application/json; charset=UTF-8

{
  "contentSpaceOrFolderId": "0Zuxx00000003M5CAI",
  "contentType": "sfdc_cms__image",
  "title": "Product Hero Image",
  "contentBody": {
    "altText": "Product lifestyle shot",
    "sfdc_cms:media": {
      "source": {
        "type": "file"
      }
    }
  }
}
--BOUNDARY
Content-Disposition: form-data; name="contentData"; filename="product-hero.jpg"
Content-Type: image/jpeg

<binary image data>
--BOUNDARY--
```

**note:** Name the file part `contentData`. If you use a different name, the API returns an HTTP 400 response with the error `POST_BODY_PARSE_ERROR`.

The API returns `201 Created`, and the response body includes metadata about the image. The response contains the uploaded file's CMS file ID in `contentBody.sfdc_cms:media.source.ref` and a CMS delivery path in `contentBody.sfdc_cms:media.url`.

```json
{
  "managedContentId": "20Yxx0000009OQtp2AG",
  "managedContentVariantId": "9Psxx000008pelB0AQ",
  "managedContentVersionId": "5OUxx00000909an4AA",
  "contentKey": "MCUGHUGC7LSRFAHHE234PWYFIAQI",
  "title": "Product Hero Image",
  "contentType": {
    "fullyQualifiedName": "sfdc_cms__image"
  },
  "contentBody": {
    "altText": "Product lifestyle shot",
    "sfdc_cms:media": {
      "source": {
        "type": "file",
        "ref": "0sNxx00000GiIHl",
        "size": 245760,
        "mimeType": "image/jpeg"
      },
      "url": "/cms/media/MCUGHUGC7LSRFAHHE234PWYFIAQI?version=1.1"
    }
  },
  "isPublished": false,
  "status": {
    "label": "Draft",
    "status": "Draft"
  }
}
```

### Add an Image by Using an Uploaded CMS File

To create an image from a file in your content workspace, issue a POST request with the content type `application/json`. Set `contentBody.sfdc_cms:media.source.type` to `file`, and set `contentBody.sfdc_cms:media.source.ref` to the `ref` value from the response of an earlier upload.

```json
POST /services/data/{apiVersion}/connect/cms/contents HTTP/1.1
Host: {subdomain}.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN

{
  "contentSpaceOrFolderId": "0Zuxx00000003M5CAI",
  "contentType": "sfdc_cms__image",
  "title": "Product Hero Image (copy)",
  "contentBody": {
    "altText": "Product lifestyle shot",
    "sfdc_cms:media": {
      "source": {
        "type": "file",
        "ref": "0sNxx00000GiIHl"
      }
    }
  }
}
```

The API returns `201 Created`.

**note:** The `ref` property accepts only a CMS file ID. If you specify a content document or content version ID, the API returns an HTTP 400 response with the error `INVALID_FIELD` and the message "This image reference isn't available."

### Add an Image by Specifying an External URL

To reference an image hosted at an external URL, issue a POST request with the content type `application/json`. Set `contentBody.sfdc_cms:media.source.type` to `url`, and set `contentBody.sfdc_cms:media.source.url` to the public URL of the image.

```json
POST /services/data/{apiVersion}/connect/cms/contents HTTP/1.1
Host: {subdomain}.my.salesforce.com
Content-Type: application/json
Authorization: Bearer YOUR_BEARER_TOKEN

{
  "contentSpaceOrFolderId": "0Zuxx00000003M5CAI",
  "contentType": "sfdc_cms__image",
  "title": "Product Hero Image",
  "contentBody": {
    "altText": "Product lifestyle shot",
    "sfdc_cms:media": {
      "source": {
        "type": "url",
        "url": "https://example.com/images/product-hero.jpg"
      }
    }
  }
}
```

The API returns `201 Created`.

## Publish an Image

New images start as drafts. To make an image available to use in messages, publish it by using the `managedContentId` value from the response. For more information, see [Publish Content Items](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-publish.md).

## See Also

- [Manage Content Folders](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-folders.md)
- [Manage Content Workspaces](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-workspaces.md)
- [Publish Content Items](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-content-publish.md)
- API Reference: [Image Content](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/references/mc-next-image-content?meta=Summary)
