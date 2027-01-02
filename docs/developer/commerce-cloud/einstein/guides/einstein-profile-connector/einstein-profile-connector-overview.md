---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f874634cb80de18d5c439e29c93b1d4ba118f45e52f5ceb9843a12b801fd479
title: Einstein Profile Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/einstein/guides/einstein-profile-connector/einstein-profile-connector-overview.md
canonical_url: https://developer.salesforce.com/docs/commerce/einstein-api/guide/einstein-profile-connector-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67d7c183acbab24e142a46622ed1f54cd038e30e100e9c995a912c854b645139
products:
  - B2C Commerce
---
# Einstein Profile Connector

Brands often gather data on their shoppers. For example, brands might offer surveys or quizzes to shoppers to learn their preferences. Brands might also obtain shopper attributes from some-third party data. Using the Profile Connector API, Einstein can take in this data and use it to boost personalized recommendation results.

To send shopper-oriented data to Einstein, brand developers can leverage the Profile Connector API to bulk upload historical data or to capture shopper information in real time. Merchandisers can then use Einstein Configurator to set up shopper profile rules and promote products or categories that match shopper attributes. Einstein can use this data to promote or demote products, recommending products based on an individual shopper’s unique preferences.

## General Configuration Process

The general process to enable and configure the API to use profile data includes:

1. Developers enable access to the Profile Connector API. (Instructions are covered in the next section, Enable Access).
2. Developers work with Merchandisers to evaluate shopper data as it relates to recommendations. Merchandisers can then plan what data to send to Einstein, and how shopper data maps to the product catalog.
3. Developers set up API calls to facilitate uploading profile data. See [Send Profile Data](https://developer.salesforce.com/docs/commerce/einstein-api/guide/send-profile-data.md).
4. Merchandisers who manage Einstein Configurator set up which products and categories they want Einstein to use when recommending products associated with certain shopper attributes. See [Configure Profile Data](https://developer.salesforce.com/docs/commerce/einstein-api/guide/configure-profile-data.md).
5. Use Einstein Configurator to preview recommendations and plan any A/B testing for recommendation results as needed.
6. Save any changes made to recommenders.

   **note:** Changes to recommendations can take up to 10 minutes to apply.

This video provides a demo of how to enable the Profile Connector API:


## Enable Access

To enable access to any Einstein API endpoints, go to [Einstein Configurator][2], and input your Account Manager client ID in the API page. Using Site Administrator access, you can create the necessary client ID on the [Account Manager page][3]. For more information, see [Add an API Client ID][4].

When enabled, and as long as the correct client ID is passed, the API functions in all environments, including production, staging, development, and sandbox instances.

**note:** These environments apply to API calls only. Einstein supports catalog and order feeds from production instances only. Einstein doesn't support feeds from staging or development instances. If you enable feeds for staging or development, they show as successful in Business Manager but the site isn't deployed. Feeds from all instances land under the same site ID, so a staging or development feed can overwrite the production catalog and add test orders to the data Einstein learns from. See [Configure Catalog and Order Feeds for B2C Commerce Einstein Deployment](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_einstein_deployment.htm&type=5) in Salesforce Help.

**note:** Using this API does not require using the Einstein Recommendations API. Use it with the Einstein Recommendations API, or use this API along with a traditional B2C Commerce storefront implementation.

## Authentication

Each API call must pass the `x-cq-client-id` header for API key authentication.

Implementing our API on the client side or server side comes with some tradeoffs. To make sure that you keep your client ID secret, we recommend that you implement our API on the server side for increased security. Client-side implementation runs the risk of exposing your client ID to bad actors.

## Scalability

Our service is globally distributed, horizontally scalable, and can automatically scale up and down based on traffic so load testing is unnecessary. We recommend that you avoid any load testing because it affects recommendation results.

## Reporting

Einstein doesn’t provide separate reporting for how your shopper profile data performs. View standard recommender performance reporting on the Einstein Dashboard (see [this document][5] to learn more about the Einstein Dashboard).

[2]: https://configurator.cquotient.com/
[3]: https://account.demandware.com/
[4]: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_add_api_client_id.htm&type=5
[5]: https://success.salesforce.com/0693A000007TZdU?retUrl=/_ui/core/chatter/content/GroupFileListPage
