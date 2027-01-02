---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2a55cc1ef3e344f45dcac664e1efd843fc8be4c8f728d277288ed1a28556198
title: Tableau's Products and Features
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/tableau-next/tableau_next_tableau_product_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/en-gb/tableau_next_tableau_product_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 352970526b923445203505cd967b22be72f3fa4060b2778b643e842a0e5651b0
description: Understand Tableau's products and features across the Salesforce platform.
products:
  - Tableau Next
---
[Skip to main content](#main-content)

# Tableau's Products and Features

Tableau as a term is now used in the Salesforce ecosystem to refer to analytics. The products historically known as _Tableau_ are referred to in this topic as _Tableau by Tableau_. This distinguishes those products and features from _Tableau Next_, the Salesforce analytics platform integrated with Data Cloud, and _Tableau Semantics_, the semantic layer of Data 360 and Tableau Next.

## Tableau on the Salesforce platform

There are analytics products developed inside Salesforce that use Tableau branding. These products are built on a Salesforce code base and are native to the Salesforce CRM ecosystem.

- [Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5) – a semantic layer integrated into Data 360 and Tableau Next.
- [Tableau Next](https://www.salesforce.com/analytics/tableau-next/) – an agentic analytics platform built in Salesforce to combine the best of [CRM Analytics](https://www.salesforce.com/analytics/crm/), Tableau by Tableau and AI, leveraging the power of [Data 360](https://www.salesforce.com/data/ "information about Data Cloud").
    - Licensed as Tableau Next Creator and Tableau Next Consumer.
- [Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm&type=5) – the Agentforce presence in Tableau Next, Agentforce Tableau is the AI-powered analysis skills in Tableau Next, including Concierge: Analytics Q&A, Data Pro and Inspector.

There are also integrations of Tableau by Tableau functionality available in Salesforce CRM.

- [Tableau Pulse](https://www.salesforce.com/analytics/tableau/pulse/) – a purpose-built edition of Tableau Pulse that brings out-of-the-box metrics and AI-powered insights directly into the flow of work in Salesforce.

## Tableau by Tableau

_Tableau by Tableau_ is a term we're using to describe the portfolio developed within the [Tableau](https://www.tableau.com/en-gb/products/tableau#product-portfolio) ecosystem.

- [Tableau Desktop](https://www.tableau.com/en-gb/products/desktop) – the authoring tool. The original Tableau product, and the core of what Tableau is (as Desktop or web authoring), providing the ability to see and understand your data.
    - Can be used on its own to create vizzes and dashboards, or to publish analytics assets and curated data sources to Tableau Cloud or Tableau Server.
- [Tableau Cloud](https://www.tableau.com/en-gb/products/cloud-bi) Or [Tableau Server](https://www.tableau.com/en-gb/products/server) – the analytics platform. Tableau Cloud is fully hosted and Tableau Server is on-premises.
    - Contains both web authoring functionality that acts as a browser-based Tableau Desktop and a sharing and consumption platform for analytics assets.
- [Tableau Prep](https://www.tableau.com/en-gb/products/prep) – the data cleaning tool, used to create data outputs used by Tableau Desktop, Tableau Cloud or Tableau Server.
    - [Tableau Prep Builder](https://help.tableau.com/current/prep/en-gb/prep_about.htm "about Prep Builder") – the data cleaning tool itself, where flows are built to combine, clean and shape data.
    - [Tableau Prep Conductor](https://help.tableau.com/current/online/en-gb/prep_conductor_online_intro.htm "Tableau Help on Prep Conductor") – the scheduling portion of the Tableau Prep products, Tableau Prep Conductor is available in Tableau Cloud or Tableau Server to schedule and automate running published Prep flows. Available as part of the Data Management tier in the Enterprise and Tableau+ licence bundles.
- [Tableau Public](https://public.tableau.com/app/discover) – the free platform to create and share data vizzes in the cloud (used in place of Tableau Desktop and either Tableau Cloud or Tableau Server). Tableau Public is opened and ungoverned. It is not secure and is for content that is intended to be publicly available (data journalism, just for fun, personal portfolios, etc.).
- [Tableau Mobile](https://www.tableau.com/en-gb/products/mobile) – a free app in the App Store and Google Play for consuming content published on Tableau Cloud or Tableau Server.
- [Tableau Reader](https://www.tableau.com/en-gb/products/reader) – a product that is used to consume Tableau Desktop workbooks. Reader is a free tool with no security or governance features.

There are also features and tools within Tableau products.

- [Tableau Pulse](https://www.tableau.com/en-gb/products/tableau-pulse) – scoped metrics accessible where you work, available as part of Tableau Cloud (was originally a stand-alone product, now bundled with Tableau Cloud) and accessible in tools you already work in, such as Slack and email.
- [Tableau Agent](https://www.tableau.com/en-gb/products/tableau-agent) – the AI assistant to help you create visualisations or understand dashboards.
    - [AI in Tableau](https://www.tableau.com/en-gb/blog/what-is-tableau-ai) is the portfolio of all generative AI (GAI) functionality across the product, including Tableau Pulse insights and Tableau Agent.
- [Tableau Catalog](https://www.tableau.com/en-gb/products/add-ons/catalog) – A data management tool for lineage, impact analysis, data quality warnings, etc. Available as part of the Data Management tier in the Enterprise and Tableau+ licence bundles
- [Tableau Cloud Manager](https://help.tableau.com/current/online/en-gb/cloud_manager_intro.htm) (TCM) – a free administrative tool for managing multiple Tableau Cloud sites
- [Tableau Bridge](https://help.tableau.com/current/online/en-gb/to_bridge_faq.htm) – a free tool for bringing data from non-cloud data sources into Tableau Cloud.
- [Tableau Exchange](https://www.tableau.com/en-gb/solutions/exchange) – a platform for Tableau-built and third-party extensions, including accelerators, viz extensions, dashboard extensions and data connectors. (The Salesforce version is Marketplace.)

Tableau by Tableau is sold as [licences](https://www.tableau.com/en-gb/pricing/tableau-license-types).

- User licences are tiered:
    - Tableau Viewer – a consumption seat on Tableau Server or Tableau Cloud.
    - Tableau Explorer – a consumption and data exploration seat on Tableau Server or Tableau Cloud.
    - Tableau Creator – an authoring seat on Tableau Server or Tableau Cloud, also giving access to Tableau Desktop and Tableau Prep.
- Licences can be purchased as bundled editions (SKUs):
    - [Tableau+](https://www.tableau.com/en-gb/blog/what-is-tableau-plus) – a licence edition for Tableau Cloud that includes user licences for Viewers, Explorers and Creators, as well as usage access to Data 360 and Data 360 Credits, and some additional functionality for Tableau Pulse. Also included with Tableau+ is Tableau Next.
    - [Tableau Enterprise](https://www.tableau.com/en-gb/products/tableau#plans-pricing "link to info about Tableau Enterprise") – a licence edition for Tableau Cloud or Tableau Server that includes user licences and additional features.