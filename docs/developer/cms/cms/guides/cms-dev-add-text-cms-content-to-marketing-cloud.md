---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b290dda882e436094cd025a584a6f616eae98fb479a908a31a7416cecd477f2d
title: Add Text CMS Content to Marketing Cloud
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-add-text-cms-content-to-marketing-cloud.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-add-text-cms-content-to-marketing-cloud.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39ffbff3d7072461edaade7cd3736085712704c86073badc7096afe139bb67df
products:
  - Salesforce CMS
---
# Add Text CMS Content to Marketing Cloud

Use the Marketing Cloud API’s content assets resource to add text CMS content to Marketing Cloud in a connected app. If the request is successful, the content is then available in Content Builder.

## Before You Begin

To form the API request, you need these items.

- A Marketing Cloud access token
- The JSON object exported from CMS that contains the text CMS content that you want to import to Marketing Cloud
- The category ID of the folder in Content Builder where you want Marketing Cloud to save the content

## API Request Details

To send an API call to add text CMS content to Marketing Cloud, make an HTTP POST request to the `/asset/v1/content/assets` resource.

### Headers

Include an Authorization header with the value `Bearer {access_token}`, where _access_token_ is your CMS access token.

### Request Body

In the request body, create a JSON object with these fields.

- `name`&mdash;A string that contains the name of the content.

- `assetType`&mdash;An object containing the `id` field with a numeric value of `196`. 196 is the asset type for text blocks.

- `content`&mdash;The JSON object for the text CMS content.

- `category`&mdash;An object that contains the `id` field with a string value. Set the value to the category ID of the Content Builder folder where you want Marketing Cloud to save the content.

For more information on the request and response format for this resource, see [Marketing Cloud API: REST API v1 Reference](https://developer.salesforce.com/docs/atlas.en-us.noversion.mc-apis.meta/mc-apis/routes.htm#detail_CreateAsset).

## Sample Request

This Node.js sample adds text CMS content to Marketing Cloud. The `currentNode` variable contains the JSON object of the CMS content.

```javascript
async function moveTextToMC(name, currentNode, mcAuthResults) {
  let text = currentNode;

  if (typeof currentNode === "object") {
    text = currentNode.value;
  }
  console.log(`Uploading text to MC: ${name} - ${text}`);

  let textAssetBody = {
    name: name,
    assetType: {
      id: 196,
    },
    content: text,
    category: {
      id: "1099065",
    },
  };
  // Create MC Asset
  await createMCAsset(mcAuthResults.access_token, textAssetBody);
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
          resolve();
        }
      },
    );
  });
}
```

## API Response

In response to the API request, the API returns an HTTP response code and a JSON body with an object representing the newly created asset in Marketing Cloud. For details on the response object and possible HTTP response codes, see [Marketing Cloud API: REST API v1 Reference](https://developer.salesforce.com/docs/atlas.en-us.noversion.mc-apis.meta/mc-apis/routes.htm#detail_CreateAsset).

## See Also

- [_Marketing Cloud API Developer Guide_: List of Asset Types](https://developer.salesforce.com/docs/atlas.en-us.noversion.mc-apis.meta/mc-apis/base-asset-types.htm)
- [_Marketing Cloud Package Management_: Access Token for Server-to-Server Integrations](https://developer.salesforce.com/docs/atlas.en-us.mc-app-development.meta/mc-app-development/access-token-s2s.htm)
