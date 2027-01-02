---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af80f1d3f291873ec681566a9c71548a31c8a55ff6be75708619b999f1c111cb
title: Commerce Community Suite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfra/guides/sfra-community-cloud-community-suite.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfra-community-cloud-community-suite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7356e9c10e6be741e548d1fe94a6b6e0952e3c828e469e15ca801b335eecf9f
products:
  - B2C Commerce
---
# Commerce Community Suite

The Commerce Community Suite is a selection of tools and libraries that you can use in your projects. We’ve chosen the tools based on their popularity and interoperability.

Unless you’re using another build tool, we also recommend using the Build Suite to deploy to environments in the primary instance group (staging, for example). As a best practice, don’t deploy to production systems by connecting your local workspace.

**tip:** Only existing customers can access some of the following links. Visit [Access the GitHub Repositories](https://trailhead.salesforce.com/content/learn/modules/b2c-developer-resources-and-tools/b2c-developer-access-repositories) for information about how to get access to the Community Suite repositories.

## Product Tools

[Storefront Reference Architecture](https://github.com/SalesforceCommerceCloud/storefront-reference-architecture)

Check out this repository for the Storefront Reference Architecture (SFRA) reference application.

## SOM-SFRA Self-Service Plugin

[SOM-SFRA Self-Service Plugin](https://github.com/SalesforceCommerceCloud/plugin_ordermanagement)

Check out this repository for the Salesforce Order Management - SFRA Self-Service Plugin. This plugin enhances the `app_storefront_base` cartridge by providing "Salesforce Order Management self-service" functionality.

## Community Suite

[Page Designer Reference Implementation](https://github.com/SalesforceCommerceCloud/page-designer-reference)

This resource contains example page types and component types for Salesforce B2C Commerce Page Designer. Use these examples as a starting point for developing your own custom page types and component types.

[SFRA Themes Plugin](https://github.com/SalesforceCommerceCloud/plugin_themes)

This plugin enhances the Storefront Reference Architecture (SFRA) by providing theming capabilities using Page Designer. Modify the look and feel of your website with clicks not code!

[Instance Initializer](https://github.com/SalesforceCommerceCloud/instance-initializer)

Create and initialize a sandbox by deploying code and data, and bootstrapping the instance (that is, building the search index, installing plugins, and so on). Use this tool to quickly spin up a [Storefront Reference Architecture](https://github.com/SalesforceCommerceCloud/storefront-reference-architecture) Demo Box. This tool also provides examples on how to use [sfcc-ci](https://github.com/SalesforceCommerceCloud/sfcc-ci).

[SFRA Service Worker Plugin](https://github.com/SalesforceCommerceCloud/plugin_serviceworker)

This service worker plugin for Storefront Reference Architecture (SFRA) includes basic Progressive Web Apps (PWA) features and advanced caching capabilities.

[Style Guide](https://github.com/SalesforceCommerceCloud/styleguide)

The coding style guide applies a defined set of standards to the development process. It includes ESLint configuration files so that you can automate code checks.

[SFRA Webpack Builder](https://github.com/SalesforceCommerceCloud/sfra-webpack-builder)

Because webpack can be cumbersome to set up, especially in multicartridge projects for SFRA, use this plugin to bundle all your .js, .scss, and .jsx files out of the box.

[Unit Testing / DW API Mock](https://github.com/SalesforceCommerceCloud/dw-api-mock/)

The API mock provides the B2C Commerce API as stubs and instructions on how to use this stub with Mocha JS to create and run unit tests for B2C Commerce scripts. The tests run in a Node.js environment and can be embedded into build scripts or BitBucket pipelines.

[Build Suite](https://github.com/SalesforceCommerceCloud/build-suite)
The Build Suite is a popular and well-tested JavaScript tool powered by Grunt. Use a set of scripts to automate your build processes and add additional value. The Build Suite offers numerous features such as Linting (server-side DS files), resource optimization, Storefront Toolkit Build information, test files, and two-factor authentication (2FA).

[B2C Commerce CI](https://github.com/SalesforceCommerceCloud/sfcc-ci)

The Salesforce B2C Commerce CI is a command-line interface (CLI) for interacting with B2C Commerce instances from the command line or shell of various operating systems to facilitate Continuous Integration practices. It provides a JavaScript API that you can use to integrate with higher-level build tools, such as the Build Suite.

[Custom Feeds](https://github.com/SalesforceCommerceCloud/custom-feeds)

Use Custom Feeds to define extra export feeds in XML or CSV format. Check out the detailed instructions. Provide catalog feeds to marketing providers, such as Google Shopping or ad agencies.

[Simple Ratings & Reviews](https://github.com/SalesforceCommerceCloud/simple-r-r)

Simple Ratings & Reviews uses custom objects to let customers submit reviews, and aggregates the numbers later (number of reviews, average, and so on).

**note:** This feature is intended for small and medium-size clients, with a limit of one million product reviews total.

[Business Manager Tools](https://github.com/SalesforceCommerceCloud/bm-tools)

This solution provides the following tools for Business Manager:

- Total File Demander: Access a remote server from this instance to circumvent firewall issues.
- Browse Remote - HTTP(s): Access remote HTTP(s) URLs from this instance to check if a connection between the systems can be established, to circumvent firewall issues and to check the responses a request produces.

[Catalog Reducer](https://github.com/SalesforceCommerceCloud/catalog-reducer)

Use this node tool to reduce the size of a large catalog by using selection criteria. For example, you can reduce a catalog with 100,000 products to a catalog with 1,000 products by having a minimum number of main products, or products with certain attributes set.

[He-Com](https://github.com/SalesforceCommerceCloud/he-com)

This sample implementation shows Headless ecommerce running on, for example, Heroku.

[Job Components](https://github.com/SalesforceCommerceCloud/job-components)

This toolbox is for basic operations done in jobs. It’s a successor for the deprecated Integration Framework’s Standard Components.

## Tooling/IDEs

[Visual Studio Code - Prophet Debugger](https://marketplace.visualstudio.com/items?itemName=SqrTT.prophet)

This extension enables code upload and debugging.

[Digital API Language Definitions in Typescript Format](https://github.com/SalesforceCommerceCloud/dw-api-types)

Use these type definitions for code completion in WebStorm or VS Code.

## Deprecated Tools

[Service Framework / package.dw.svc](https://github.com/SalesforceCommerceCloud/service-framework)

The Service Framework wraps web services into script classes and provides configuration for synchronous services (SOAP, HTTP, and FTP).

[Active Recommendations](https://github.com/SalesforceCommerceCloud/active_recommendations)

Use Active Recommendations to implement a simple upselling feature. This solution uses live order analysis and customer active data to create a product recommendation section to show shoppers during checkout as an upsell incentive.

[Content Copy Tool](https://github.com/SalesforceCommerceCloud/content-copy-tool)

Use this custom Business Manager module to transfer files between different server locations and the local file system, similar to an FTP client. Upload files, manipulate folders, and copy Content Assets or Content Slots, making your merchandising work so much easier.
[Data Resource Usage](https://github.com/SalesforceCommerceCloud/dataresourceusage)

Data Resource Usage gives access to the environment via WebDAV and calculates the aggregated size of directories.

[Dynamic Imaging Service (DIS) Wrapper](https://developer.salesforce.com/docs/commerce/b2c-commerce/guides/images/b2c-dynamic-imaging-community-wrapper.md)

The Dynamic Imaging Service (DIS) Wrapper is helpful when you need multiple product image sizes but don’t have the backend system or processes to scale and replicate all the data to B2C Commerce sandboxes. Upload one image size, and any additional sizes that you need for your website are derived from the uploaded image.

[Agentforce Marketing Connector](https://github.com/SalesforceCommerceCloud/marketing-cloud-connector)

The Agentforce Marketing Connector includes reusable code (written in B2C Commerce JavaScript) and implementation best practices to accelerate integration between B2C Commerce and Agentforce Marketing. Supported use cases include sending transactional emails and behavioral emails, such as for abandoned cart, abandoned browse, and abandoned search.

[Agentforce Service Connector](https://github.com/SalesforceCommerceCloud/service-cloud-connector)

The Salesforce B2C Commerce to Agentforce Service Connector is a Salesforce Labs project that facilitates the integration between Salesforce B2C Commerce and Agentforce Service. This connector provides a framework for integrating these two products, leveraging public REST APIs to share and synchronize data.
