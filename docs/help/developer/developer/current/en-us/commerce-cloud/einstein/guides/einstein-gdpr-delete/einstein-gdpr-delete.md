---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e91dfea81f49ccb0ff539bf1b92eabd774ec977f10c0a42997cd6dfbff6fabbe
title: Einstein GDPR Delete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/einstein/guides/einstein-gdpr-delete/einstein-gdpr-delete.md
canonical_url: https://developer.salesforce.com/docs/commerce/einstein-api/guide/einstein-gdpr-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77a5e8a20e49738a54dac10c7316516089b09591a7a88adae8947ebab1b58cf9
products:
  - B2C Commerce
---
# Einstein GDPR Delete

In compliance with General Data Protection Regulation (GDPR) laws, the Einstein GDPR Delete API enables you to delete buyer and shopper data from the Einstein data engine.

Affected data includes any legacy order data uploaded to the Einstein engine using an external store order feed. It also includes any shopper profile data that was bulk uploaded to the Einstein engine using the `sendBulkProfile` endpoint using the Einstein Profile Connector API.

## Enable Access

To enable access to any Einstein API endpoints, go to [Einstein Configurator](https://configurator.cquotient.com/), and input your Account Manager client ID in the API page. Using Site Administrator access, you can [add an API Client ID](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_add_api_client_id.htm&type=5) on the [Account Manager](https://account.demandware.com/) page.

When enabled, and as long as the correct site ID and client ID are passed, the API functions in all environments, including production, staging, development, and sandbox instances.

**note:** These environments apply to API calls only. Einstein supports catalog and order feeds from production instances only. Einstein doesn't support feeds from staging or development instances. If you enable feeds for staging or development, they show as successful in Business Manager but the site isn't deployed. Feeds from all instances land under the same site ID, so a staging or development feed can overwrite the production catalog and add test orders to the data Einstein learns from. See [Configure Catalog and Order Feeds for B2C Commerce Einstein Deployment](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_einstein_deployment.htm&type=5) in Salesforce Help.

## Authentication

Each API call must pass the `x-cq-client-id` header for API key authentication.

Implementing our API on the client side or server side comes with some tradeoffs. To make sure that you keep your client ID secret, we recommend that you implement our API on the server side for increased security. Client-side implementation runs the risk of exposing your client ID to bad actors.

## Authorization

Deleting data can have impacts on individual customer experiences, and on how the Einstein engine generates and provides experiences in general. For this reason, we allow only authorized users to delete data. In addition, each GDPR Delete API call must pass a required authorization header (bearer) access token obtained from Account Manager.

**note:** To reduce load on the Account Manager server, avoid generating any new tokens until the current token expires. Refer to the API Specification for more information on bulk upload API calls.

## Expectations and Limitations

The purpose of the GDPR Delete API is to delete data for individual users based on a specific user request. The API is not intended for bulk removal of user data, or to perform complete data resets. When setting up the API to perform multiple delete requests in succession, we strongly recommend that you limit the requests to only a few hundred within a 24 hour period.

## Reporting

Einstein doesn’t provide separate reporting for activity data. View standard reporting on the [Einstein Dashboard](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_dashboard.htm&type=5).
