---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c3dd920276fe3dffef1e711b9a8725f64e6eb74e5baf71b347575bc6a144725
title: Authenticate with a Connected App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/uc1-scheduler-api-auth.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc1-scheduler-api-auth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bacb4d852d10e52024619ab44d912a0e50cc281e6e3ca5e44a6ee1c3ced496d
products:
  - Scheduler
---



# Authenticate with a Connected App

The OAuth access token authentication is the most secure way to authenticate SOAP and REST API calls. Before you use Salesforce Scheduler for API-based integration, authenticate the API calls using OAuth.

**note:** To build a custom appointment scheduling application using Salesforce Scheduler APIs for prospects or unauthenticated users, you must build it using a logged-in user. For example, an integration user or an administrator.

If you are working in a Salesforce organization that has a Developer Edition, an Enterprise Edition, or above, verify that you have the API Enabled permission. This permission is enabled by default. This permission allows you to access any Salesforce API.

When you have this permission, you can connect to Salesforce and authenticate. Then make a request to REST or Connect API and check the response. For more information, see [Connect REST API Quick Start](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/quickstart.htm).


