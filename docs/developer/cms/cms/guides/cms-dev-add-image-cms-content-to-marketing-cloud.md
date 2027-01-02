---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84d6fc1d693bdf216a943d8d451ede7885dff1e5415f2355b851cd5344d5912d
title: Add Image CMS Content to Marketing Cloud
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-add-image-cms-content-to-marketing-cloud.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-add-image-cms-content-to-marketing-cloud.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54e5b5b7e5a74038f8e72a6c0646eb87edd82c6472a6219acf37ef39052366ad
products:
  - Salesforce CMS
---
# Add Image CMS Content to Marketing Cloud

Use the Marketing Cloud API’s content assets resource to add image CMS content to Marketing Cloud in a connected app. If the request is successful, the content is then available in Content Builder.

## Before You Begin

To form the API request, you need these items.

- A Marketing Cloud access token
- The Base64-encoded image downloaded from CMS that you want to import to Marketing Cloud
- The category ID of the folder in Content Builder where you want Marketing Cloud to save the image

## API Request Details

To send an API call to add an image to Marketing Cloud, make an HTTP POST request to the `/asset/v1/content/assets` resource.

### Headers

Include an Authorization header with the value `Bearer {access_token}`, where _access_token_ is your CMS access token.

### Request Body

In the request body, create a JSON object with these fields.

- `name`&mdash;A string that contains the name of the image.

- `assetType`&mdash;An object containing the `id` field with a value that matches the asset type of the image format, such as GIF or JPEG. For a list of possible types, see [Marketing Cloud API: List of Asset Types](https://developer.salesforce.com/docs/atlas.en-us.noversion.mc-apis.meta/mc-apis/base-asset-types.htm).

- `file`&mdash;A string that contains the Base64-encoded image.

- `category`&mdash;An object that contains the `id` field with a string value. Set the value to the category ID of the Content Builder folder where you want Marketing Cloud to save the image.

For more information on the request and response format for this resource, see [Marketing Cloud API: REST API v1 Reference](https://developer.salesforce.com/docs/atlas.en-us.noversion.mc-apis.meta/mc-apis/routes.htm#detail_CreateAsset).

## Sample Request

This Node.js sample downloads an image file from CMS and then adds the image to Marketing Cloud. The `currentNode` object contains the CMS content.

```javascript
async function moveImageToMC(name, currentNode, mcAuthResults, cmsAuthResults) {
  return new Promise(async (resolve, reject) => {
    const imageUrl = `${cmsAuthResults.instance_url}${currentNode.resourceUrl}`;

    const base64ImageBody = await downloadBase64FromURL(imageUrl, cmsAuthResults.access_token);

    console.log(`Uploading Image to MC: ${name} - ${imageUrl}`);

    let imageAssetBody = {
      name: name,
      assetType: {
        id: getImageAssetType(currentNode.fileName),
      },
      file: base64ImageBody,
      category: {
        id: "1520210",
      },
    };
    // Create MC Asset
    await createMCAsset(mcAuthResults.access_token, imageAssetBody);
    resolve();
  });
}

function getImageAssetType(imageName) {
  let assetTypeResults = "8";

  let fileNameChunks = imageName.split(".");

  let imageExtension = fileNameChunks[fileNameChunks.length - 1];

  switch (imageExtension.toLowerCase()) {
    case "gif":
      assetTypeResults = 20;
      break;
    case "jpeg":
      assetTypeResults = 22;
      break;
    case "jpg":
      assetTypeResults = 23;
      break;
    case "png":
      assetTypeResults = 28;
      break;
    default:
      break;
  }

  return assetTypeResults;
}

async function downloadBase64FromURL(url, access_token, callback) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { Authorization: "Bearer " + access_token } }, (resp) => {
        resp.setEncoding("base64");
        let imageBody = "";
        resp.on("data", (data) => {
          imageBody += data;
        });
        resp.on("end", () => {
          console.log("end");
          resolve(imageBody);
        });
      })
      .on("error", (e) => {
        reject(`Got error: ${e.message}`);
      });
  });
}

async function createMCAsset(access_token, assetBody) {
  return new Promise((resolve, reject) => {
    request.post(
      mc_host + mc_assets_api_path,
      {
        headers: {
          Authorization: "Bearer " + access_token,
        },
        json: assetBody,
      },
      (error, res, body) => {
        if (error) {
          console.error(error);
          console.log({ assetBody });
          reject({ error });
        } else {
          console.log(`statusCode: ${res.statusCode}`);
          console.log(body);
          resolve(res);
        }
      },
    );
  });
}
```

## API Response

In response to the API request, the API returns an HTTP response code and a JSON body with an object representing the newly created asset in Marketing Cloud. For details on the response object and possible HTTP response codes, see [Marketing Cloud API: REST API v1 Reference](https://developer.salesforce.com/docs/atlas.en-us.noversion.mc-apis.meta/mc-apis/routes.htm#detail_CreateAsset).

## See Also

- [_Marketing Cloud Package Management_: Access Token for Server-to-Server Integrations](https://developer.salesforce.com/docs/atlas.en-us.mc-app-development.meta/mc-app-development/access-token-s2s.htm)
