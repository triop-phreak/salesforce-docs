---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4006788cab504a279ba31263cfd41ada0877b40bffbef3144b96ab2f5fd8f886
title: Developer Portal Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_market_dev_portal_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_market_dev_portal_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d0cb1bcac472ed47b168da278e967f71164d099855145d21b141f6f71dc24d0
description: The Developer Portal offers different tools for developers to create their own apps, queries, and build tools.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Developer Portal Tools

The Developer Portal offers different tools for developers to create their own apps, queries, and build tools.

**API Docs**

Is divided into two subtabs: Platform API and Query API.

**Platform API**

Here you can find all the API documentation you need for all available endpoints, including Data Streams, Measurements, Dimensions, Calculated Measurements, Data Lakes, Patterns, and Harmonized Dimensions. You can automate processes or build tools to manage Marketing Cloud Intelligence installation. For example, you can use the Platform API to update Data Streams in bulk.

To execute API calls in Sandbox mode, a sandbox-mode header must be passed with the value ‘true’. Supported endpoints are marked with a purple ‘Sandbox’ tag.

![sandbox items](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_dev_portal_sand.png)

**Query API**

The Query API allows you to pull marketing data from Marketing Cloud Intelligence into other tools and platforms or to show in-house visual platforms you developed. If you click a query, you can see more information about the query so you can try it out for yourself:

![query api](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_dev_portal_query.png)

**Build**

This tab is divided into two subtabs: Apps and Connectors.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note To develop apps and connectors you must be enabled as a developer. For more information, contact Marketing Cloud Intelligence support.

**Apps**

An app is a web application that’s built using Marketing Cloud Intelligence API and SDKs. An app can be submitted to the Marketing Cloud Intelligence Marketplace for other users to install or even purchase, or it can be available to your account only. All apps can use Marketing Cloud Intelligence functionalities, including visualization, data integration, data activation and more. An app can be developed using CLI (Command Line Interface). For more information, see [Quick Start](https://developers.datorama.com/docs/build/apps/quick-start/).

**Connectors**

Custom connectors are API connectors, developed independently from the Marketing Cloud Intelligence infrastructure. These custom API connectors integrate with external code based on a set of configurations managed from inside the platform. Custom connectors can be used to develop API integrations for any platform. For example, you can use custom connectors to integrate with marketing vendors or internal client platforms. Documentation on how to build a Custom Connector appears under the Build section in the Developer Portal. All connectors can be found in the Marketplace under Connectors.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note All Marketing Cloud Intelligence authenticated users can access the documentation, but only allowed users can access the form to upload and manage custom connectors and apps.

**Partners**

This section is for partners who are interested in developing and submitting their own apps. Here you can find detailed information about the process for building, publishing, and submitting apps and more.