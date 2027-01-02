---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94213b5bca9fda84b360042c2221a501b814305090199b8c00fd40cefc06fd83
title: Retrieve CMS Content with a Connected App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-retrieve-cms-content-with-a-connected-app.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-retrieve-cms-content-with-a-connected-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ceb8136db451eba8842d8555784901300bf15126523a10b47fc78beb7b39463
products:
  - Salesforce CMS
---
# Retrieve CMS Content with a Connected App

Use the Connect REST API’s CMS delivery query resource to get CMS content with a connected app. If the request is successful, the response contains a JSON object with the selected content.

## Before You Begin

To form the API request, you need these items.

- A CMS access token
- A CMS channel ID that has access to the content

## API Request Details

To send an API call to retrieve CMS content, make an HTTP GET request to the `/services/data/v{XX.X}/connect/cms/delivery/channels/{channelId}/contents/query` resource. Append the `managedContentType` request parameter, and set its value to the CMS content type.

For example, this sample URL selects content with the content type named “Promotion” from the channel with an ID of `0ap5w000000kcaiAAA`.

```nolang
https://{MyDomainLoginUrl}/services/data/v{XX.X}/connect/cms/delivery/channels/0ap5w000000kcaiAAA/contents
/query?managedContentType=Promotion
```

### Headers

Include an Authorization header with the value `Bearer {access_token}`, where _access_token_ is your CMS access token. Optionally, specify the response format with a Content-Type header.

### Sample Request

This Node.js sample requests CMS content from the channel ID stored in the `config.channelId` variable, of the content type from the variable `type`.

    ```javascript
    const auth = require("../sf-crm-auth");

    const fetch = require("node-fetch");

    const config = require("../sf-crm-config")();

    module.exports = async function (type) {
      if (type) {
        const content = await getContentList(type);

        return content;
      }
    };

    async function getContentList(type) {
      return new Promise((resolve, reject) => {
        auth().then((token) => {
          const meta = {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token.access_token}`,
          };

          const urlToUse = `${token.instance_url}/services/data/v54.0/connect/cms/delivery/channels/${config.channelId}/contents
    /query?managedContentType=${type}&pageSize=250`;

          fetch(urlToUse, {
            method: "GET",
            headers: meta,
          })
            .then((res) => res.json())
            .then((json) => resolve(json))
            .catch((err) => {
              console.log({ err });
              reject(err);
            });
        });
      });
    }
    ```

## API Response

In response to the API request, the API returns an HTTP response code and a JSON body with an object containing all the selected content and pagination details.

This sample shows the response body from the previous sample request to retrieve content.

```javascript
{
    "currentPageUrl": "/services/data/v54.0/connect/cms/delivery/channels/0ap5w000000kcai/contents
/query?managedContentType=Promotion&page=0&pageSize=25",
    "items": [
        {
            "contentNodes": {
                "Banner Alternative Text": {
                    "nodeType": "Text",
                    "value": "Sign up for a free pair of shoes."
                },
                "Second Image Alternative Text": {
                    "nodeType": "Text",
                    "value": "Footwear to get you running."
                },
                "callToActionUrl": {
                    "nodeType": "Url",
                    "value": "https://salesforcecms.herokuapp.com/promotions/"
                },
                "Start Date": {
                    "nodeType": "Date",
                    "value": "2020-05-08T00:00:00.000Z"
                },
                "detailText": {
                    "nodeType": "RichText",
                    "value": "&lt;p&gt;Our mission is to see our world in motion. Let&#39;s get up and moving together. Northern Trail Outfitters will be giving out a free pair of our extraordinary shoes. Sign up to be eligible!&lt;/p&gt;"
                },
                "End Date": {
                    "nodeType": "Date",
                    "value": "2020-06-26T00:00:00.000Z"
                },
                "Second Image": {
                    "altText": "Footwear Promotion Image 2",
                    "altUrl": null,
                    "fileName": "Footwear_Promotion_Image_2.png",
                    "mediaType": "Image",
                    "mimeType": "PNG",
                    "nodeType": "Media",
                    "resourceUrl": "/services/data/v54.0/connect/file-assets/Footwear_Promotion_Image_2/content",
                    "title": null,
                    "unauthenticatedUrl": null,
                    "url": "/file-asset/Footwear_Promotion_Image_2"
                },
                "callToActionText": {
                    "nodeType": "Text",
                    "value": "Get My Free Shoes!"
                },
                "Title": {
                    "nodeType": "NameField",
                    "value": "NTO Footwear Promotion - Free Shoes"
                },
                "Banner Image": {
                    "altText": "FootwearPromotionMainImage",
                    "altUrl": null,
                    "fileName": "FootwearPromotionMainImage.png",
                    "mediaType": "Image",
                    "mimeType": "PNG",
                    "nodeType": "Media",
                    "resourceUrl": "/services/data/v54.0/connect/file-assets/FootwearPromotionMainImage/content",
                    "title": null,
                    "unauthenticatedUrl": null,
                    "url": "/file-asset/FootwearPromotionMainImage"
                }
            },
            "contentUrlName": "nto-footwear-promotion-free-shoes",
            "language": "en_US",
            "managedContentId": "20Y5w000000Li8wEAC",
            "publishedDate": "2020-05-22T14:39:32.000Z",
            "title": "NTO Footwear Promotion - Free Shoes",
            "type": "Promotion",
            "typeLabel": "Promotion"
        }
    ],
    "total": 1
}

```

## See Also

- [_Connect REST API Developer Guide_: CMS Delivery, Channel Query](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_managed_content_delivery_channel.htm)
- [Retrieve CMS Channels with a Connected App](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-retrieve-cms-channels-with-a-connected-app.md)
