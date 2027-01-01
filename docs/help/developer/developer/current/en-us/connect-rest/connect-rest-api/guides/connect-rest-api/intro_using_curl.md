---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c4c55dd2feffc03d7bd5420597a9aa680bd30770d88cea70f9c53bde32f325a
title: Send HTTP Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_using_curl.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_using_curl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3520e79374ea00ccb30199440db6f1f120ad475e88a42c5abb67689df0cb5a6c
products:
  - Salesforce Platform
---
# Send HTTP Requests

Connect REST API uses HTTP methods to send and receive JSON and XML content, so it’s easy to build client applications using the tool or the language of your choice.

HTTP requests to a Connect REST API resource contain the following information.

- An HTTP method (such as GET, POST, PATCH, or DELETE).
- An OAuth 2.0 access token used to authenticate the request. See [Connect REST API Quick Start](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/quickstart.md).
- The Connect REST API resource URL.
- Request parameters or a request body containing information needed for requests, such as information to update a record.

  The request body can contain JSON or XML. If you pass resource-specific request parameters and a request body, the request parameters are ignored. Request parameters that aren’t specific to a resource, such as parameters in a bearer token URL and the `_HttpMethod` parameter, are processed along with the request body. Use bearer token parameters as they are. Don’t add or remove parameters.

The HTTP methods are used to indicate the desired action, such as retrieving information, as well as creating, updating, and deleting records.

- GET is used to retrieve information, such as basic resource summary information.
- POST is used to create a new item, such as a feed item or a comment or like, or subscribe to a group.
- PATCH is used for partial updates to an item, for example, renaming a file.
- PUT is used for whole updates to an item, for example, marking a conversation as read.
- DELETE is used to delete an item, such as a feed element, or to unsubscribe from a group.
- HEAD is used to retrieve resource metadata. It’s similar to using GET but doesn’t return a response body. You can use HEAD to test the availability of a resource.
