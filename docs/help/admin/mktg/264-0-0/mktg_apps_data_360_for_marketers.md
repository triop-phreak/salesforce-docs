---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa9fad5be5d32fc62f3b4ea526af9535cea04ee4be153df7a8488521cca8e2a1
title: Data 360 Basics for Marketers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_data_360_for_marketers.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_data_360_for_marketers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5620664076e7ecd7631916db9b41521f2390ed81d964f49ac44df4c220cfd358
description: When you use Salesforce Data 360 as the foundational customer data platform (CDP) for your marketing ecosystem, it acts as the central intelligence layer that makes raw data actionable for marketers.
products:
  - Marketing
release: "264"
---
# Data 360 Basics for Marketers

When you use Salesforce Data 360 as the foundational customer data platform (CDP) for your marketing ecosystem, it acts as the central intelligence layer that makes raw data actionable for marketers.

Data 360 tools can help you:

- Unify customer data from your web properties, third-party apps, and offline sources into a single profile.
- Trigger personalized responses and schedule Calculated Insights to better understand customer behavior.
- Connect enterprise data stores and activation channels using built-in connectors, standard APIs, and marketing app integrations.
- Build dynamic, rule-based segments using behavioral, transactional, and loyalty data without needing custom SQL.

For example, Data 360 can drive an abandoned cart program. When a customer abandons a mobile shopping cart, Data 360 connects that behavioral event to their customer's unified profile. Then, it routes the update to your automation app, triggering a personalized email or push notification to re-engage the customer and complete the sale.

## Before You Begin

Successful data activation requires a solid data foundation. To optimize credit consumption and prevent downstream errors, review these recommendations before you build a segment or configure an activation target.

- Identify the data that's needed to power your marketing campaigns. For example, to send personalized product updates, ingest website browsing behavior or point-of-sale purchase history.
- Collaborate with your implementation team to finalize your data modeling strategy.
- Test primary keys and Identity Resolution rules.
- Review data mappings and confirm that data streams flow as expected.

## How Data Drives Your Programs

In Data 360, data goes through four primary stages in service of powering your marketing campaigns.

- Ingestion: In the first phase, you connect to a data source and continuously stream data from it.
- Reconciliation: This phase processes raw data from your sources. If the data arrives in varying formats, structures, or naming conventions, Data 360 normalizes it into a standardized, universal format.
- Activation: After you build assets and audiences, you publish and activate those resources. Some resources require manual activation, while others must be configured. The term can be used in the general sense, such as making sure that an automation is active or activated.
- Analysis: With reports, dashboards, and Calculated Insights, you can analyze campaign and content performance. This phase gives you the data you need to optimize future efforts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Further Reading"><caption>Further Reading</caption> <colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-basics" target="_blank">Trailhead: Data 360 Basics for Marketers</a></td><td class="slds-cell-wrap" style="vertical-align:top;">Discover the customer data platform for marketers and prepare for implementation.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://trailhead.salesforce.com/content/learn/trails/unlock-your-data-with-data-cloud" target="_blank">Trailhead: Unlock Your Data with Data 360</a></td><td class="slds-cell-wrap" style="vertical-align:top;">Unify data from across your platforms with Data 360.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation.htm&amp;type=5&amp;language=en_US" target="_blank">Zero Copy Data Federation</a></td><td class="slds-cell-wrap" style="vertical-align:top;">Understand how data is stored and queried in Data 360.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?language=en_US&amp;id=data.c360_a_data_cloud.htm&amp;type=5" target="_blank">About Salesforce Data 360</a></td><td class="slds-cell-wrap" style="vertical-align:top;">High-level architecture of connecting data sources, Identity Resolution Rulesets, and building personalized experiences.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_solutions.htm&amp;type=5&amp;language=en_US" target="_blank">Data 360 Cross-Product Solutions</a></td><td class="slds-cell-wrap" style="vertical-align:top;">Breaks down multistep tasks for admins and marketers.</td></tr></tbody></table>

- **[Ingest Data](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_d360_ingest.htm&release=264.0.0&type=5)**  
    Data 360 connects to and continuously ingests data from many sources, such as Salesforce apps, mobile apps, websites, and external data stores. As you centralize information into this actionable source of truth, you can break organizational siloes and build a comprehensive customer profile for cross-channel activation.
- **[Reconcile Ingested Data](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_d360_reconcile.htm&release=264.0.0&type=5)**  
    Data 360 helps translate mismatched information into a standardized format that's used to build a unified customer profile. The three underlying reconciliation processes deliver that outcome are harmonization, normalization, and Identity Resolution.
- **[Analyze Data](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_d360_analyze.htm&release=264.0.0&type=5)**  
    Data 360 offers reporting and insights tools that help you track KPIs for performance, engagement, conversion, and other values. Choose from standard and customizable reports or derive your own measures by creating a calculated insight.
- **[Activate Data](https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_d360_activation.htm&release=264.0.0&type=5)**  
    Marketers tend to use many platforms and apps to get their jobs done. Data activation pushes segment data to other operational platforms so that you can work with your unified data in the other tools that you already use. Common use cases for data activation include outbound messaging, inbound personalization, paid media, and reporting.