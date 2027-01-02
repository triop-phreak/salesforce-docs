---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17b9563c6b627d2e53eb68a4ac60aefb736d8e9206fb6665ea76d5bffc232719
title: The Personalization Sitemap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/web-integration/personalization-sitemap.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/personalization-sitemap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32be3a86bc83ba64fb2cd0e74abd53aeb9a5bb0dc9cef877409f4c11611d1d1e
products:
  - Salesforce Personalization
---
# The Personalization Sitemap

In traditional web development, a sitemap (or site map) is a hierarchical list of pages of a website and the relationships between them. In Personalization, a **Sitemap** represents the JavaScript configuration through which the Personalization web-channel solution architecture is implemented. A Personalization developer must configure a Sitemap to be able to collect the user interactivity data on all desired website "page types" and support the business requirements to:

- Develop [web templates](https://developer.salesforce.com/docs/marketing/personalization/campaign-development/personalization-template-system.md) that enable the delivery of [web channel campaigns](https://developer.salesforce.com/docs/marketing/personalization/campaign-development.md) to targeted prospects and customers.
- Enrich the company knowledge and data profiles of customers, prospects, products, and site content assets based on website visitor actions.
- Enable the development of in-depth behavioral analytics and machine learning capabilities.

## Sitemap JavaScript Functionality

The JavaScript configured in a Personalization Sitemap provides the functionality that enables Personalization to identify the following.

- **User Profiles:** Identity, using a known user ID or anonymous user tracking ID, who interacts with the website, enabling user profile development based on browsing actions and existing data drawn from company systems.
- **Page Types:** The type of page the user is browsing (Home page, Product page, and so on).
- **Attributes:** Detailed data about the user's attributes and the business objects that the user is interacting with, such as product or service catalog items or other web content (blogs, articles, and so on).
- **Content Zones:** Areas of each web page type that Personalization can monitor and target for personalized user engagement opportunities.
- **Events:** Types of user activity to listen for that triggers events to Personalization.

Always remember to configure the JavaScript for a Personalization Sitemap before developing Personalization [web templates](https://developer.salesforce.com/docs/marketing/personalization/campaign-development/personalization-template-system.md) that support customer engagement [campaigns](https://developer.salesforce.com/docs/marketing/personalization/campaign-development.md) based on customer and prospect web channel interactions.

For more information about any of the preceding topics, see:

- [Capturing User and Account Attributes](https://developer.salesforce.com/docs/marketing/personalization/guide/capturing-user-account-attributes.md)
- [User Identity Mapping](https://developer.salesforce.com/docs/marketing/personalization/guide/user-identity-mapping.md)
- [Page Types](https://developer.salesforce.com/docs/marketing/personalization/guide/page-types.md)
- [Attributes](https://developer.salesforce.com/docs/marketing/personalization/data-modeling/attributes.md)
- [Capturing User and Account Attributes](https://developer.salesforce.com/docs/marketing/personalization/guide/capturing-user-account-attributes.md)
- [Content Zones](https://developer.salesforce.com/docs/marketing/personalization/guide/content-zones.md)

## Sitemap Blueprint

As part of the Personalization discovery process, a solution architect works with the Personalization customer to understand the business context and determine the web-channel solution architecture that the Sitemap configuration needs to implement. The discovery process produces a **Sitemap Blueprint** that provides the Sitemap developer with the following information.

- **Site Catalog:** The brands, products, services, or other website content such as articles and blogs that Personalization needs to monitor. The site catalog also includes the specifications of product categories such as "home goods", "camping", and "winter wear", along with individual catalog objects such as color, gender, and keyword.
- **Site Architecture:** The structure of the website and layout of page types. A large online retailer could have hundreds or even thousands of individual product pages, but the structural layout of each product page type is relatively similar. As a Sitemap developer, you must understand the website's architecture, and the types of pages that require configuration in the Sitemap.
- **Attribute Model:** Attributes are used in a Sitemap to collect and store additional custom data for each relevant business object type. Business objects with associated attributes include users, accounts, catalog items, orders, and line items. Attributes can also include metadata on the attribute value, such as the attribute data origin/provider, sensitivity classification (PII, sensitive, non-sensitive), and the attribute value refresh date. Attributes provide additional information to Personalization that campaign developers can use for targeting, segmentation, and machine learning purposes. Part of the discovery process includes developing an attribute model schema that specifies the individual attribute name/value pairs, associated metadata, and the purpose of each attribute.
- **Web Engagement Use Cases:** The Sitemap Blueprint specifies the use cases that explain how the business wants to engage with its prospects and customers through the website. The Sitemap Blueprint needs to include the website's [Content Zone](https://developer.salesforce.com/docs/marketing/personalization/guide/content-zones.md) requirements.
- **Site Events:** The types of actions performed by users on the website to be sent to Personalization for segmentation, campaign targeting, or behavioral tracking (machine learning). For more information on capturing events and sending them to Personalization via API, see [Sitemap Implementation](https://developer.salesforce.com/docs/marketing/personalization/guide/sitemap-implementation.md) and [Event API](https://developer.salesforce.com/docs/marketing/personalization/event-api/event-api.md).

## Sitemap Integration and Configuration

The Personalization Sitemap system is deployed by and executes within a Beacon API and the Personalization module of the Salesforce Interactions SDK. A Sitemap is integrated into a site by establishing a connection from the site to Personalization through a `<script>` tag added in the site header, as shown in the following example.

```html
<script src="https://<accountName>.<instance>.evergage.com/scripts/evergage.min.js"></script>
```

In the preceding example, `accountName` indicates your Personalization account name and `instance` indicates your Personalization instance identifier. You can retrieve these details by accessing **Gears** from the Personalization UI and reviewing the URL. For example, if your Gears URL is `https://demo.us-1.evergage.com/`, then your account name is `demo` and `us-1` is your instance identifier.

The Sitemap is configured using the **Sitemap Editor** included with the Personalization Visual Editor. After the Web SDK script tag has been added to a site, you can use the Sitemap Editor to configure the site to support the Personalization web channel solution. Using the Sitemap Editor, you can leverage the JavaScript functions provided by the Personalization Web SDK library and execute that functionality through HTTP requests to the Personalization **Event API**.

**note:** Based on the validity and configuration of the Sitemap, HTTP requests are sent automatically by the Web SDK. Additionally, the Web SDK provides a `sendEvent` function in each namespace that can be called to send events through the [Event API](https://developer.salesforce.com/docs/marketing/personalization/event-api/event-api.md).

### Getting Started with Site Mapping

For guidance on getting started with Personalization Site Mapping and the Sitemap Editor, see [Getting Started with Site Mapping](https://developer.salesforce.com/docs/marketing/personalization/guide/sitemapping-getting-started.md).
