---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 225f9b76b7d1c06c671312d436fc7b63faf774d34f941dd661ef01fe06ca4041
title: Manage Development
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-vision-language/einstein/guides/Learning-Map/manage-development.md
canonical_url: https://developer.salesforce.com/docs/analytics/einstein-vision-language/guide/manage-development.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb10f654b0a6e1a9262f3a48e30df351b46764e2583944194c389315ddd21bac
products:
  - Salesforce Platform
---
# Manage Development

Einstein Vision and Einstein Language include REST-based APIs to help you quickly build natural language processing into your apps. These APIs have a few key differences from other Salesforce APIs, like the REST API or the Chatter REST API.

- The API endpoints are outside of your Salesforce app. For example, the Salesforce REST API endpoint to get an account might look like:
  `https://yourInstance.salesforce.com/services/data/v44.0/sobjects/Account/<accountId>`

The Einstein Vision API endpoint to get a dataset might look like:
`https://api.einstein.ai/v2/language/datasets/<datasetId>`

- Einstein Language uses OAuth 2.0 JWT bearer token flow for authorization. This authorization method is different from the authorization methods you can use with the Salesforce REST APIs, which are OAuth 2.0 web server flow, user-agent flow, or username-password flow.

Each Einstein API call requires a valid access token. You programmatically handle getting an access token by using your key or by generating a refresh token with your key to get an access token. When you use the Einstein Vision or Language APIs, calls to get a token are made to the endpoint: `https://api.einstein.ai/v2/oauth2/token`

- When you customize the Salesforce app, you can use a sandbox environment, which is typically a copy of your production org, to test your changes. Because the Einstein Vision and Language APIs are outside of Salesforce, you define your own testing and deployment environments.

For example, you could have some test models that you create using an account for testing. Then when you decide one of those models is ready for production, you can create that dataset and model using your production account.
