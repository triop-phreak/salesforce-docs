---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 01cbf2716d651a1b3d95ff261e495ef827a3d4e520fda151be4dfcf34ed41942
title: View Data Assets in the Data Catalog
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/data-assets-view.md
canonical_url: https://docs.mulesoft.com/agent-fabric/data-assets-view
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 94237d117d6e7cc653554b34e2983c0407bfd4345b6cac72ec785a36a56828f4
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
keywords: data catalog, data assets, data, informatica, cdgc, hierarchy, schema, table, sensitivity, glossary terms, agent fabric
---

# View Data Assets in the Data Catalog

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The **Data** catalog in **Portfolio** lists the data assets in your organization alongside your
agents, MCP servers, and APIs. A data asset is a catalog source, such as a database, and its
metadata, imported from Informatica Cloud Data Governance and Catalog (CDGC). The metadata includes
the source’s databases, schemas, and tables, along with the descriptions, sensitivity levels, and
business glossary terms that CDGC applies to them.

Use the **Data** catalog to see what data exists, where it lives, and how sensitive it is, without
leaving Agent Fabric.

## How Data Assets Get into the Catalog

You don’t register data assets manually. An Informatica CDGC scanner brings them into the catalog:

1.  Create an Informatica CDGC scanner to connect to your Informatica catalog. See
    [Informatica CDGC Scanner](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers#informatica-cdgc-scanner).

2.  When the scanner runs, it imports catalog sources and their metadata from CDGC.

3.  The assets appear in the **Data** catalog with **Informatica CDGC** as the provider.

Each later scan refreshes the metadata. Each asset shows when it was last synced.

CDGC remains the system of record. You can’t edit descriptions, sensitivity levels, or glossary
terms in Agent Fabric. To change them, update them in Informatica CDGC, and then wait for the next
scan or run the scanner again.

## What a Data Asset Contains

A data asset is organized as a hierarchy:

- **Catalog source**: The catalog source in CDGC, such as a database system

- **Database**

- **Schema**

- **Table**

For each level, the catalog shows the metadata that CDGC supplies: a description, a sensitivity
level, and glossary terms.

- **Sensitivity**: How sensitive the data is, shown as **Low**, **Medium**, or **High**.

- **Glossary Terms**: Business glossary terms from CDGC that describe what the data means, such as
  _Customer_ or _Order_.

If CDGC hasn’t classified an item, the catalog shows no sensitivity for it. That doesn’t mean the
item contains no sensitive data.

## Before You Begin

Check that an Informatica CDGC scanner has run successfully. See
[Informatica CDGC Scanner](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers#informatica-cdgc-scanner) and
[Scanner Prerequisites by Provider](https://docs.mulesoft.com/agent-fabric/scanners-prerequisites-reference).

## Find a Data Asset

1.  From **Portfolio**, select **Data**.

2.  Browse the list of data assets. Each card shows the asset’s name, description, provider, and
    when it was last synced.

3.  To narrow the list, do any of these:

    - Search for an asset by name.

    - Click **Filters**, and then filter by **Provider** or **Organizations**.

    - Sort the list, for example by name.

    - Switch between grid and list views.

4.  Select a data asset to open its detail page.

## Review the Overview Tab

The header of the detail page shows the asset’s name, description, **Provider**, **Source**, and
when it was last **Updated**.

The **Overview** tab shows **Key Details** for the asset:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Catalog Source Name</strong></p></td><td><p>Name of the catalog source in CDGC.</p></td></tr><tr><td><p><strong>Catalog Source Type</strong></p></td><td><p>Type of the asset in CDGC.</p></td></tr><tr><td><p><strong>Source</strong></p></td><td><p>Source system that the catalog source represents.</p></td></tr><tr><td><p><strong>Source Owner</strong></p></td><td><p>Owner of the source in CDGC.</p></td></tr><tr><td><p><strong>Last Updated</strong></p></td><td><p>Date and time when the asset was last updated.</p></td></tr><tr><td><p><strong>Reference</strong></p></td><td><p>Reference for the asset in CDGC, if one is available.</p></td></tr></tbody></table>

## Explore the Hierarchy Tab

The **Hierarchy** tab shows the asset as a tree, from the catalog source down to its databases,
schemas, and tables. A summary above the tree shows the number of tables and the number of schemas
they’re spread across.

1.  Select the **Hierarchy** tab.

2.  To expand or collapse a level, click the arrow next to its name.

    The number next to an item is the count of its child items.

3.  Review the columns of the tree:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Column</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Name</strong></p></td><td><p>Name of the catalog source, database, schema, or table.</p></td></tr><tr><td><p><strong>Type</strong></p></td><td><p>Level in the hierarchy, such as <strong>Catalog Source</strong> or <strong>Database</strong>.</p></td></tr><tr><td><p><strong>Description</strong></p></td><td><p>Description from CDGC.</p></td></tr><tr><td><p><strong>Sensitivity</strong></p></td><td><p>Sensitivity level from CDGC: <strong>Low</strong>, <strong>Medium</strong>, or <strong>High</strong>.</p></td></tr><tr><td><p><strong>Glossary Terms</strong></p></td><td><p>Business glossary terms that CDGC applies to the item.</p></td></tr></tbody></table>

    A dash (**—**) means that CDGC supplied no value.

## Ask About Data Assets with AI

You can ask about data assets in natural language from the MuleSoft Agent, Slack, or a connected MCP
client. For example:

- _Which data assets contain PII?_

- _Show the tables in the orders database._

- _What glossary terms are applied to the customer schema?_

The assistant focuses on one data asset at a time and can’t change any metadata. It returns the
asset’s hierarchy, classifications, glossary terms, and PII status: **PII found**, **No PII**,
**Unclassified** (CDGC hasn’t classified the asset), or **Unknown**. See
[Use the MuleSoft Agent](https://docs.mulesoft.com/agent-fabric/ai-assistant-use),
[Integrate the Enhanced Experience with Slack](https://docs.mulesoft.com/agent-fabric/slack-integrate), and
[Connect the Enhanced Experience to Claude Desktop](https://docs.mulesoft.com/agent-fabric/claude-desktop-connect).

## Troubleshoot Data Assets

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>What to do</th></tr></thead><tbody><tr><td><p>The catalog shows <strong>No Data found</strong>.</p></td><td><p>No Informatica CDGC scanner has run successfully yet. From <strong>Platform</strong> &gt; <strong>Providers</strong>, check the scanner’s scan history for errors. See <a href="https://docs.mulesoft.com/agent-fabric/scanners-view-details">View Scanner History and Settings</a>.</p></td></tr><tr><td><p>The <strong>Hierarchy</strong> tab shows <strong>No hierarchy available for this asset</strong>.</p></td><td><p>CDGC didn’t supply hierarchy metadata for the asset. Check the asset in Informatica CDGC, and then wait for the next scan.</p></td></tr><tr><td><p>The <strong>Hierarchy</strong> tab shows <strong>This asset is missing required connection details, so its hierarchy cannot be displayed</strong>.</p></td><td><p>The asset’s connection details in CDGC are incomplete. Update the catalog source in Informatica CDGC, and then wait for the next scan.</p></td></tr><tr><td><p>Descriptions, sensitivity, or glossary terms are missing or out of date.</p></td><td><p>The catalog shows the metadata from the most recent scan. Update the metadata in Informatica CDGC, and then wait for the next scan or run the scanner again.</p></td></tr></tbody></table>

## See Also

- [Enable Automated Service Discovery](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers)

- [Scanner Prerequisites by Provider](https://docs.mulesoft.com/agent-fabric/scanners-prerequisites-reference)

- [Run and Manage Scanners](https://docs.mulesoft.com/agent-fabric/scanners-manage)

- [View Service Details in the Portfolio](https://docs.mulesoft.com/agent-fabric/services-view-details)

- [Troubleshoot Authentication and Connection Issues](https://docs.mulesoft.com/agent-fabric/troubleshoot)

- [Agent Fabric Glossary](https://docs.mulesoft.com/agent-fabric/glossary)
