---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70036e2dc9dfcb638828770fc1ded965ddf5134e80574039d56269e2e56a3d94
title: Connect REST API Introduction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_working_with_chatter_connect.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_working_with_chatter_connect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5462e134a3487595dc337c2f6c4c6657c1892453de7c6da992c3329a979d515
products:
  - Salesforce Platform
---
# Connect REST API Introduction

Consider the Connect REST API architecture, rate limits, and how the resources, requests, and responses work.

- **[When to Use Connect REST API](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_using_chatter_connect.md)**  
  Is Connect REST API the right API for you?
- **[Connect REST API Architecture](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_architecture.md)**  
  To use Connect REST API, understand a few characteristics of its architecture, like how to authenticate, and which data formats it supports.
- **[Connect REST API Limits](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_rate_limits.md)**  
  Most Connect REST API requests are subject to the same rate limits as other Salesforce APIs. Only requests to Chatter REST API resources (a subset of Connect REST API resources) are subject to a per user, per application, per hour rate limit. When you exceed the rate limit, Connect REST API resources return a 503 Service Unavailable error code.
- **[Build the Resource URL](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_building_url.md)**  
  Access Connect REST API resources by using the URI for your company's instance, combined with version and Experience Cloud site information, and the URI for the resource.
- **[Send HTTP Requests](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_using_curl.md)**  
  Connect REST API uses HTTP methods to send and receive JSON and XML content, so it’s easy to build client applications using the tool or the language of your choice.
- **[HTTP Request Flow and a Response Body](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_understanding_chatter_connect_resources.md)**  
  Review the process flow for Connect REST API, including resource and response examples.
- **[Inputs and Binary File Upload Examples](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_input.md)**  
  Make HTTP POST, PATCH, and PUT requests using inputs and learn more about uploading binary files.
- **[Wildcards](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_wildcards.md)**  
  Use wildcard characters to match text patterns in Connect REST API and Connect in Apex searches.
- **[Specify Response Sizes](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_returns_filters.md)**  
  Use filter parameters to return only the data the application needs. To specify the response size by group (big, medium, or small), use `filterGroup` as a request parameter or in a request body. In addition, to exclude or include specific properties, use either `exclude` or `include` as a request parameter or in a request body.
- **[Response Body Encoding](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_encoding.md)**  
  Responses are minimally HTML entity-encoded by default.
- **[Status Codes and Error Responses](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_error_responses.htm)**  
  The response header contains an HTTP status code. If the response isn’t successful, the response body contains an error message, and if appropriate, information about the field or object where the error occurred.
- **[OAuth and Connect REST API](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_using_oauth.md)**  
  Connect REST API uses OAuth to securely identify your application before connecting to Salesforce.
- **[Connect REST API Release Notes](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_release_notes.md)**  
  Use the Salesforce Release Notes to learn about the most recent updates and changes to Connect REST API.
- **[API End-of-Life Policy](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_api_eol.md)**  
  Salesforce is committed to supporting each API version for a minimum of three years from the date of first release. In order to mature and improve the quality and performance of the API, versions that are more than three years old sometimes are no longer supported.
