---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c1412f23e8276544b1611cc2c64ddea4d23d0a104705834a19ea50f786383eb
title: Einstein Activities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/einstein/guides/einstein-activities/einstein-activities-overview.md
canonical_url: https://developer.salesforce.com/docs/commerce/einstein-api/guide/einstein-activities-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b38796859cd943d637f4ba5bb8fc2f5b1ec2c86deab4832763ba073fe797bc1d
products:
  - B2C Commerce
---
# Einstein Activities

Send Einstein-related site activities to enhance the customer experience.

---

The Einstein Activities API provides access to activities that you can use to track site interactions, and send them to the Einstein engine to enhance user experiences or provide reporting data.

The primary purpose of the Einstein Activities API is to send activities to Einstein. Using this API does not require using the Einstein Recommendations API. Some activities are automatically used with Salesforce Storefront Reference Architecture (SFRA) storefronts, like those for sending and receiving Einstein Recommendations. However, even when you aren't using the micro-services associated with SFRA, like when using Progressive Web App (PWA) storefronts, you can send activities to the Einstein engine for processing.

## Enable Access

To enable access to any Einstein API endpoints, go to [Einstein Configurator](https://configurator.cquotient.com), and input your Account Manager client ID in the API page. Using Site Administrator access, you can [add an API Client ID](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_add_api_client_id.htm&type=5) on the Account Manager page.

When enabled, and as long as the correct site ID and client ID are passed, the API functions in all environments, including production, staging, development, and sandbox instances.

**note:** These environments apply to API calls only. Einstein supports catalog and order feeds from production instances only. Einstein doesn't support feeds from staging or development instances. If you enable feeds for staging or development, they show as successful in Business Manager but the site isn't deployed. Feeds from all instances land under the same site ID, so a staging or development feed can overwrite the production catalog and add test orders to the data Einstein learns from. See [Configure Catalog and Order Feeds for B2C Commerce Einstein Deployment](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_einstein_deployment.htm&type=5) in Salesforce Help.

## Authentication

Each API call must pass the `x-cq-client-id` header for API key authentication.

Implementing our API on the client or server side comes with tradeoffs, and both approaches are valid. For more security, we recommend a server-side implementation to protect your client ID. A client-side implementation runs the risk of exposing the client ID to bad actors. For example, this exposure can affect the quality or accuracy of outputs such as product recommendations and analytics.

## Business Manager Configuration

**warning:** [Reports & Dashboards](https://developer.salesforce.com/docs/pwa-kit-managed-runtime/guides/reports-and-dashboards.md) can use data from Einstein Activites or web adapter logs, but not both. If you're considering a phased headless rollout, where some site elements are powered by a headless front end and others are powered by SFRA or Sitegensis, you must [update your SFRA storefront to use the Einstein Activities API](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/einstein-activities-for-phased-headless-rollouts.html).

**important:** Before you can use Einstein Activities for analytics, you must contact Support and ask them to enable the feature in Business Manager.

To configure a B2C Commerce instance to use Einstein Activities for analytics:

1. Log in to Business Manager.
2. Go to **Administration** > **Operations**
3. Click **Active Merchandising Analytics Configuration**.
4. Choose the site that you want to configure.
5. For Source for Activities, select **Einstein Activities** (must be enabled by Support).
6. Apply the change.

**important:** There can only be 1 active source for the _Source for Activities_: either the Web Adapter Log or the Einstein Activities. This configuration is site-specific (for example, RefArch, RefArchGlobal). Whichever it's set to, that's where [Reports &amp; Dashboards](https://developer.salesforce.com/docs/pwa-kit-managed-runtime/guides/reports-and-dashboards.md) will look for the data.

## Scalability

Our service is globally distributed, horizontally scalable, and can automatically scale up and down based on traffic so load testing is unnecessary. We recommend that you avoid any load testing because it affects recommendation results.

## Reporting

Einstein doesn’t provide separate reporting for activity data. View standard reporting in the [Einstein Dashboard](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_dashboard.htm&type=5).
