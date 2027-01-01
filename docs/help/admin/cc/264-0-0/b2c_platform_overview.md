---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56678276d94ed5c66113932401b0750a71962f0a38da9cae09968565e4b0a934
title: B2C Commerce Concepts and Terminology
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_platform_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_platform_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c45e71aa0de32cfe97394f9133829c4b6b2ff981b09756dcba924094959638fe
description: B2C Commerce provides the resources and processing for your ecommerce sites. You create and build your sites in your realm.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Concepts and Terminology

B2C Commerce provides the resources and processing for your ecommerce sites. You create and build your sites in your realm.

A customer realm includes a primary instance group and a secondary instance group.

![Diagram of a B2C Commerce realm with primary and secondary instance groups](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_getting_started_slide_1.gif)

## Realm

Typically, you have a single realm. The realm contains instances on which to develop, test, and deploy your online storefront. A B2C Commerce instance is an application infrastructure. It includes web servers, application servers, and database servers. You usually have six B2C Commerce instances: three or more sandbox instances for code development, and three instances for site staging, testing, and deployment. A Merchant can control their storefront online merchandising, configuration, and customization options. The instance administrator for the merchant has direct control over password management, user permissions, and stopping or starting instances within their realm.

- Development instance: used for site configuration, data enrichment, and data import.
- Staging instance: used to test your site before deployment.
- Production instance: hosts the live site that customers use.

Single and Multiple-Realm Configurations

In most cases, you have a single realm for developing, staging, and deploying multiple sites with different branding or locales. The people managing the storefront site can be in different locations. Sites can share product catalogs or have different catalogs.

If you have different lines of business or global teams that each have their own processes or business policies, consider maintaining multiple realms. You can also have separate realms if you have distinct organizations with separate back-end integrations, schedules, or other concerns that make it advantageous to let each team manage their sites independently. Sites in the same realm can share the product catalog for product data. Sites in different realms can't share data through the catalog structure. To share data, import it into different realms.

Example: Let's say that you have sites with separate brands in Europe and the Pacific Rim. You can have a realm for the team managing the Pacific Rim sites and another realm for Europe.

![Diagram of single and multiple-realm configurations in B2C Commerce](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_getting_started_slide_2.gif)

## Primary Instance Group

The primary instance group has three instances, which merchants use to add data, test code, and run live sites. A realm can have only one PIG per realm.

## Secondary Instance Group

The secondary instance group (SIG) contains your sandbox instances. The minimum number of sandboxes in a SIG is 3, and the maximum is 47.

## Cloud

The cloud is the underlying resources used to run your instances and live sites that Salesforce manages. You never interact directly with the cloud, but it’s the foundation that supports your site.