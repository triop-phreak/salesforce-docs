---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8ed8468ea425126493c06e1fd628a36d84a7c60cb81551d6544744737d9ac77
title: Send a Request with Postman
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/quickstart_postman.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/quickstart_postman.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 726151f1d4cb523be748b9aca710691e7df860c49642c59a9ab39481a72a4b94
products:
  - Salesforce Platform
---
# Send a Request with Postman

With Postman, you can explore and test your API calls across multiple orgs with full control on headers, parameters, and content type.

Before you send a request with Postman, make sure that you have a Developer Edition org and complete [Step Two: Set Up Authorization](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/CR_quickstart_oauth.md).

**note:** Postman supports API requests with different authentication flows, such as the SOAP login flow, OAuth flow, or the JWT bearer token flow. See the [Salesforce Developers’ Blog: Explore the Salesforce APIs with a Postman Collection](https://developer.salesforce.com/blogs/2020/03/explore-the-salesforce-apis-with-a-postman-collection).

This quick start uses the Postman desktop app. [Install the postman app and fork the Salesforce APIs](https://github.com/forcedotcom/postman-salesforce-apis/blob/master/install-with-app.md). You can then [authenticate with Salesforce](https://github.com/forcedotcom/postman-salesforce-apis/blob/master/install-with-app.md#authenticate-with-salesforce) by getting a new access token on the Postman app. Alternatively, you can [connect the Postman web app to Salesforce using the Trailhead quick start](https://trailhead.salesforce.com/content/learn/projects/quick-start-connect-postman-to-salesforce), which requires a CORS configuration in Salesforce.

To make a request to your org with Postman:

1.  Open the Postman desktop app.

2.  Expand the Salesforce APIs collection and select **Connect** | **Chatter** | **User** | **User Photo**.

3.  Check that the POST URL lists {{_endpoint}}/services/data/v{{version}}/connect/user-profiles/me/photo. Click **Send**.

The Body tab shows the response body.

![Postman receives a response in the Body tab.](https://developer.salesforce.com/media/connect-rest-api/quickstart_postman_response.png)

If your call isn’t successful, check that your endpoint and version values are correct in the [environment settings](https://learning.postman.com/docs/sending-requests/managing-environments/).

![Check that your environment variables are correct.](https://developer.salesforce.com/media/connect-rest-api/quickstart_postman_environment.png)

Also, you can edit the request body, including the parameters for your request. In the previous example, the **Body** | **form-data** tab includes the request parameters as a JSON value of `{"cropY":"0","cropX":"0","cropSize":"200"}`.

![Verify the request parameters you're sending.](https://developer.salesforce.com/media/connect-rest-api/quickstart_postman_request.png)
