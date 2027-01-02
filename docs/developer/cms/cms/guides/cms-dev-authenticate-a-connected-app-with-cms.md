---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca6cf0d927a5b561cc396af74fc6076a34bd4c8b09f7715bd38a8e1e1d10822d
title: Authenticate a Connected App with CMS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-authenticate-a-connected-app-with-cms.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-authenticate-a-connected-app-with-cms.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13c66efbe9e2f5181b42f4382840f18e1dd1c4207cf5857c9d3ef77eb1e7d6d3
products:
  - Salesforce CMS
---
# Authenticate a Connected App with CMS

Generate OAuth credentials, and send an HTTP request to the Salesforce REST API with those credentials to authenticate a connected app with CMS. If the request is successful, the response contains an access token to use in your code for future API requests.

## Generate Authentication Credentials

Generate CMS authentication credentials for the app.

1.  From Setup, in the Quick Find box, enter `Apps`, and select **App Manager**.
2.  Click **New Connected App** and enter the details for your app.
3.  Enable OAuth for the connected app, and enter a callback URL. CMS directs the connected app to that address after authentication completes, so this URL must have corresponding code in your app.
4.  Click **Save** and then click **Continue**. In the API section, save the Consumer Key and Consumer Secret because you need them in your app code.

## API Request Details

To send an API call to retrieve an access token for CMS, make an HTTP POST request to the `https://login.salesforce.com/services/oauth2/token` endpoint.

### Request Body

In the request body, include these parameters.

- `client_id`&mdash;The client ID from when you generated OAuth credentials for your connected app.

- `client_secret`&mdash;The client secret from when you generated OAuth credentials for your connected app.

- `grant_type`&mdash;The type of authentication to perform. In this case, set it to `password`.

- `username`&mdash;A user with access to the content you want to share.

- `password`&mdash;The password of a user with access to the content that you want to share.

### Sample Request

This Node.js sample requests an access token for CMS.

    ```javascript
    const fetch = require("node-fetch");
    const { URLSearchParams } = require("url");

    const url = "https://login.salesforce.com/services/oauth2/token";

    const client_secret = "596F3F3086469C65DB9D758F4BB2E735F07493EE863AB6494E377813F1661B51";
    const client_id =
      "3MVG95jctIhbyCppOWtBpsf0vLoREEAlrw69845a8by75Cy5.b8eVZyoR_L6iEVCBKUTcAs6twM0HHm2HJ3AO";
    const grant_type = "password";
    const username = "cms.heroku@salesforcecms.com";
    const password = "lath9haih!WHASSI3Zppj63g8ypJF6l3qvIKEp";
    //redirect_uri:test.com

    module.exports = async function () {
      return await authenticate();
    };

    function authenticate() {
      return new Promise((resolve, reject) => {
        const params = new URLSearchParams();
        params.append("client_id", client_id);

        params.append("client_secret", client_secret);
        params.append("grant_type", grant_type);
        params.append("username", username);
        params.append("password", password);

        fetch(url, {
          method: "POST",
          body: params,
        })
          .then((res) => res.json()) // expecting a json response
          // .then((json) => console.log(json))
          .then((json) => resolve(json))
          .catch((err) => {
            console.log({ err });
            reject(err);
          });
      });
    }
    ```

## API Response

The response to the authentication request contains a JSON object that includes the `access_token` field. Use the access token to authenticate in future API requests.

This sample is the response body from an authentication request.

```javascript

{
    "access_token": "00D5w000000VQ9w!ARkAQAAiui9fznMxOuWyEVTJ_VKUY.HDoe0GOamm8R518j1EJ7WSltj8DmsQk2SafUJfIfYm2JgQM3dVSIqi0asJVYeOZn0i",
    "instance_url": "https://referencecmsdemo2020.my.salesforce.com",
    "id": "https://login.salesforce.com/id/00D5w000000VQ9wEAG/0055w00000BdhGbAAJ",
    "token_type": "Bearer",
    "issued_at": "1590775858562",
    "signature": "b5xxFxkNZ2BPircw9NAV5sQffg52oEaaO+5jHXaNs/I="
}

```
