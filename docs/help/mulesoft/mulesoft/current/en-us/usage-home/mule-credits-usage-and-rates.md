---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 860b81839910eef564c7e475710214587980463bad312cc233b5b526f0d9fc7a
title: Understand Mule Credits Usage and Rates
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/usage-home/mule-credits-usage-and-rates.md
canonical_url: https://docs.mulesoft.com/usage-home/mule-credits-usage-and-rates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0b810f098e4f0cf982e33b08f8fc5ee8b1d0b6df5c24f40de6111a627579ea50
description: MuleSoft Documentation Site
products:
  - Usage Reports
latest: true
---
---
product: Usage Reports
keywords: mule credits, subscription plan, usage types, rate cards, billing, usage tracking, mulesoft pricing
---

# Understand Mule Credits Usage and Rates

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

A Mule Credit is a fungible currency that allows you to draw down from a single capacity pool as you
consume services across MuleSoft. Instead of managing different usage types for all products, you
purchase a package of credits to use flexibly across the entire MuleSoft platform. As you use these
capabilities, Anypoint Platform deducts the corresponding credit amounts from your available
balance.

Mule Credits apply to your entire Anypoint Platform organization and you can’t manage them per
business group. Use Mule Credits before the `Order End Date` set in the **Usage Details** table on
your **Order Form** because rollovers are not permitted. To see which usage types your subscription
includes, refer to your **Order Form**, **Subscription Plan**, or **Features and Entitlement
Document**.

## Subscription Plan

The usage types available to you depend on your subscription plan.

<table><colgroup><col> <col></colgroup><thead><tr><th>Subscription Plan</th><th>Available Usage Types</th></tr></thead><tbody><tr><td><p><strong>MuleSoft Integration</strong></p></td><td><p>MuleSoft Flows, MuleSoft Messages, Private Spaces, Network Connections, Load Balancers</p></td></tr><tr><td><p><strong>MuleSoft Automation</strong></p></td><td><p>IDP Pages, Flow Integration Tasks</p></td></tr><tr><td><p><strong>MuleSoft AI &amp; API Management</strong></p></td><td><p>Managed Assets, Gateway Requests, Private Spaces, Network Connections</p></td></tr><tr><td><p><strong>Agent Fabric</strong></p></td><td><p>MuleSoft Flows, MuleSoft Messages, Managed Assets, Gateway Requests, Private Spaces, Network Connections</p></td></tr><tr><td><p><strong>MuleSoft All-Access</strong></p></td><td><p>All usage types: MuleSoft Flows, MuleSoft Messages, Managed Assets, Gateway Requests, IDP Pages, Flow Integration Tasks, Private Spaces, Network Connections, Load Balancers</p></td></tr><tr><td><p><strong>MuleSoft All-Access License</strong></p></td><td><p>All usage types: MuleSoft Flows, MuleSoft Messages, Managed Assets, Gateway Requests, IDP Pages, Flow Integration Tasks, Private Spaces, Network Connections, Load Balancers</p></td></tr></tbody></table>

> [!NOTE] MuleSoft All-Access License supports pre-commit and unlimited usage models.

## Usage Types

Each usage type (also called a meter) tracks a specific dimension of platform consumption. Credit
rates vary by monthly consumption volume and reset on the first day of each calendar month. You
consume credits at the same rate across all environments, including production, pre-production,
sandbox, and design. For the full tiered rate table, see [Rate Cards](#rate-cards).

<table><colgroup><col> <col></colgroup><thead><tr><th>Usage Type</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>MuleSoft Flows</strong></p></td><td><p>A flow is a sequence of logical operations configured within the XML <code>&lt;flow/&gt;</code> element of a Mule application. The runtime report tracks flows in deployed and running Mule applications that contain a Mule event source or APIkit route requests.</p><p>Mule apps in production environments typically use multiple flows and subflows to divide the app into functional modules or for error-handling purposes. For example, one flow can receive a record and transform data into a given format that another flow processes.</p><p>To calculate usage, MuleSoft tracks the number of flows across all business groups, environments, and applications on an hourly basis. For every 24-hour period starting at 00:00 UTC, MuleSoft identifies the hour with the highest flow count as the daily max flow. Based on your contract term, MuleSoft then aggregates these daily maximums over the month or year to determine final usage.</p></td></tr><tr><td><p><strong>MuleSoft Messages</strong></p></td><td><p>The total volume of data containers processed by the runtime. To track message usage, the runtime report counts the number of times a Mule event source triggers a message. To calculate usage, MuleSoft aggregates the number of messages daily (UTC time) and monthly. After a Mule event source triggers a message, the report doesn’t track changes to the message because the application’s flows process it internally.</p></td></tr><tr><td><p><strong>Managed Assets</strong></p></td><td><p>An asset (API, Agent, MCP Server, or LLM) counts as managed if it has at least one active instance in <a href="https://docs.mulesoft.com/api-manager/latest/latest-overview-concept">API Manager</a> deployed to a <a href="https://docs.mulesoft.com/mule-gateway/mule-gateway-capabilities-mule4" target="_blank" rel="noopener">Mule Gateway</a> or <a href="https://docs.mulesoft.com/gateway/latest/" target="_blank" rel="noopener">Omni Gateway</a>. Anypoint Platform counts usage per business group per day; if an asset has active instances across multiple business groups, it counts as one asset per group.</p><p>Multiple instances within the same business group don’t incur extra charges. Anypoint Platform deducts credits as long as the asset status is Active in API Manager, even if there are no calls to the asset.</p></td></tr><tr><td><p><strong>Gateway Requests</strong></p></td><td><p>Any request that <a href="https://docs.mulesoft.com/gateway/latest/" target="_blank" rel="noopener">Omni Gateway</a> receives. MuleSoft measures usage as the sum of all processed requests, regardless of response status.</p></td></tr><tr><td><p><strong>IDP Pages</strong></p></td><td><p>The number of individual document pages that Intelligent Document Processing (IDP) processes in <a href="https://docs.mulesoft.com/idp/" target="_blank" rel="noopener">MuleSoft IDP</a> or <a href="https://blogs.mulesoft.com/news/mulesoft-for-flow-intelligent-document-processing/" target="_blank" rel="noopener">MuleSoft for Flow: IDP</a>. MuleSoft counts each page within a document as a separate unit, and charges only for successful LLM responses.</p></td></tr><tr><td><p><strong>Flow Integration Tasks</strong></p></td><td><p>Individual units of work or actions (reading, creating, or updating a record) executed within <a href="https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_mfi.htm&amp;type=5" target="_blank" rel="noopener">MuleSoft for Flow: Integration</a>.</p></td></tr><tr><td><p><strong>Private Spaces</strong></p></td><td><p>A <a href="https://docs.mulesoft.com/cloudhub-2/ch2-private-space-about" target="_blank" rel="noopener">Private Space</a> is a dedicated, isolated environment in CloudHub 2.0 for running your apps. You consume credits based on the total number of provisioned Private Spaces per day. After you deprovision a Private Space, it stops consuming credits from the next calendar date onwards.</p></td></tr><tr><td><p><strong>Network Connections</strong></p></td><td><p>Network connections allow you to securely connect corporate data centers and on-premises applications to CloudHub 1.0 and <a href="https://docs.mulesoft.com/cloudhub-2/ch2-private-space-about#private-network" target="_blank" rel="noopener">CloudHub 2.0</a> using a VPN or AWS Transit Gateway. You consume credits based on the total number of active network connections per day. After you deprovision a network connection, it stops consuming credits from the next calendar date onwards.</p></td></tr><tr><td><p><strong>Load Balancers</strong></p></td><td><p><a href="https://docs.mulesoft.com/cloudhub/cloudhub-dedicated-load-balancer" target="_blank" rel="noopener">Dedicated Load Balancers</a> used to distribute incoming traffic across multiple workers or instances. You consume credits based on the total number of provisioned load balancers per day. After you deprovision a load balancer, it stops consuming credits from the next calendar date onwards.</p></td></tr></tbody></table>

## Rate Cards

You consume Mule Credits at the applicable multiplier rate based on the usage type identified in the
[Mule Credit Rate Card](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/mulesoft/Mule_Credit_Rate_Card.pdf).

If your usage exceeds your contracted amount, MuleSoft sends a monthly overage invoice to your
primary billing contact at your standard contracted rate. Contact your account team with any
questions about your contract or billing.

## Viewing Usage and Billing

Mule Credits usage is available in both Anypoint Usage Reports and Salesforce Digital Wallet.
Salesforce Digital Wallet remains the billing source of truth for finalized Mule Credits totals,
statements, and overage outcomes.

Use both views together for a complete view of Mule Credits consumption. Digital Wallet shows
finalized totals and trends, while Anypoint Usage Reports show consumption details by usage type,
business group, and application. Values can differ between these views.

### When to Use Each View

- Use **Anypoint Usage Reports** to analyze what is driving consumption across usage types, business
  groups, and applications.

- Use **Salesforce Digital Wallet** to review finalized daily and monthly consumption and billing
  outcomes.

### Digital Wallet Features at a Glance

<table><colgroup><col> <col></colgroup><thead><tr><th>Feature</th><th>For More Information</th></tr></thead><tbody><tr><td><p>Monitor and analyze near-real-time usage for your consumption-based products.</p></td><td><p><a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_monitor_usage.htm&amp;language=en_US&amp;type=5" target="_blank" rel="noopener">Monitor Usage for Consumption-Based Products in Digital Wallet</a></p></td></tr><tr><td><p>View the Consumption Analytics dashboard, which includes Tableau Next visualizations that leverage standard consumption tags. Visualizations are interactive, allowing you to instantly transform your view, drill down into details, and optimize business planning with consumption forecasting.</p></td><td><p><a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_dash.htm&amp;language=en_US&amp;type=5" target="_blank" rel="noopener">Consumption Analytics Dashboard (Tableau Next)</a></p></td></tr><tr><td><p>Set customized threshold alerts to receive usage notifications when your org’s usage exceeds specified thresholds. Also includes automated Monthly Account Summary emails that summarize usage from the previous month.</p></td><td><p><a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_get_notified.htm&amp;type=5" target="_blank" rel="noopener">Get Notifications about Your Usage</a></p></td></tr></tbody></table>

For more information about Digital Wallet access, see
[Access Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_access.htm&type=5).

## See Also

- [Digital Wallet–Enabled Consumption-Based Products](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&type=5)
  (Salesforce Help)

- [Mule Credit Rate Card](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/mulesoft/Mule_Credit_Rate_Card.pdf)

- [MuleSoft Rates Landing Page](https://www.salesforce.com/mulesoft/rates)

- [Automation Credits Usage and Rates](https://docs.mulesoft.com/usage-home/automation-credits-usage-and-rates)

- [Usage Reports](https://docs.mulesoft.com/usage-home/usage-reports)
