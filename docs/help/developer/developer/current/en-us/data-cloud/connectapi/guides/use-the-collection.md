---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fb4343a7fa522b5665f9da81536550ffdd18232f98eaae68b829cac88eed945
title: Use the Connect API Postman Collection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/connectapi/guides/use-the-collection.md
canonical_url: https://developer.salesforce.com/docs/data/connectapi/guide/use-the-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76bbc28fa5ffc6a785fb42adf707d255578933be876e5a1a5e5234b309407670
products:
  - Data 360
---
# Use the Connect API Postman Collection

To use the Salesforce Data 360 Connect REST API Postman collection, first make sure that you [set up the collection](https://developer.salesforce.com/docs/data/connectapi/guide/set-up-the-collection.md). Then, perform a test.

## Execute a Test Request

This test is a User Info request. It returns a 200 status, along with JSON that contains information about the currently connected user.

1. Expand the collection and the Auth folder.
2. Select the **User Info** request.
3. To run the request, click **Send**.

If your environment is set up correctly, your request receives a `200 OK` status. This status means that you have authenticated successfully with Salesforce Data 360 and that you can now use the collection’s other resources.
