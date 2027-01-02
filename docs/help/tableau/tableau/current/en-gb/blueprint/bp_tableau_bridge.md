---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6134680ed325a28843c99c6a53e33ccc8d91158ea60965f28365e807cc6d34b0
title: Tableau Bridge deployment
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_tableau_bridge.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_tableau_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 150b14cae2e6a3cdcef94f7059f8c6f79db651aa7a6e2be6209ebd4d92f92ba2
description: Blueprint guidance on deploying Tableau Bridge to connect Tableau Cloud to private data, with management models.
---
[Skip to main content](#main-content)

# Tableau Bridge deployment

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

Note: This topic applies to Tableau Cloud only.

Most companies have a hybrid data architecture, with data in public cloud environments (e.g. AWS Redshift, Snowflake, Google BiqQuery, Azure Synapse, etc.), on-premises environments (e.g. SQL servers, Oracle, files), and private cloud environments (VPCs). Tableau Bridge makes your private data available, up to date and ready to analyse in Tableau Cloud. Tableau Bridge is client software that runs on a machine in your network, whether this is fully on-premises or within a virtual private cloud.

Tableau Bridge is stand-alone software, provided at no additional cost, to use in conjunction with Tableau Cloud. It’s a thin client that you install behind a firewall to enable connectivity between on-premises data and Tableau Cloud. The thin client works in conjunction with Tableau Cloud to keep data sources connected to on-premises data up to date, which Tableau Cloud can't reach directly, through an outbound encrypted connection.

Bridge is designed to scale up and scale out. In most cases, you will own the setup and management of several clients, or a pool of clients, in your organisation. Each Bridge can execute multiple live queries and run multiple extract refreshes concurrently.

## Management models

Although there are no constraints on setting up and managing Bridge in your organisation, your Bridge deployment will likely fall into one of two standard management models. The management model you use depends on the type of on-premises data that your Bridge deployment needs to support.

For the majority of cases, we recommend that customers utilise a centralised model for managing Tableau Bridge.

- A centralised model means the clients work as a pooled resource, and usage is distributed and load-balanced. This allows customers to scale their Bridge usage easily.
- If the customer’s data sources span multiple network segments with restricted communication, then it is best to utilise a mixed management model as Bridges will need to be deployed in each segment to communicate directly with Tableau Cloud.

## Centralised management

A centralised management model supports the pooling of clients and is optimised for keeping relational data fresh. With clients configured for pooling, live queries and refresh jobs happen in parallel across available clients.

For example, if you have 20 refreshes and have five running and available clients, you can expect each client to be allocated to run four refresh jobs each.

Using this model means:

- As the site admin, you can set up and take down Bridge clients as needed.
- For data source owners, this means they can:
    - Have uninterrupted publishing workflows that detect whether Bridge is required.
    - Edit or update database credentials directly from Tableau Cloud.
- Schedule refreshes from Tableau Cloud directly using recommended schedules.
- For file data, centralised management provides access to data available across your organisation (such as files in a network share). If a file is only available on a specific machine, see the following sections.

## Mixed management

A mixed management model is required if Bridge facilitates connectivity for data sources that connect to data available in the network and file data only available on an individual machine. With this model, in addition to the benefits of the centralised management model, “named” or designated clients must be managed separately to support some file data.

Using this model means:

- When scheduling refreshes, data sources that connect to file data need to be assigned to a specific client. When scheduling a refresh, the client is only visible to the data source owner if they are signed into the client itself under the same Tableau Cloud account.
- Only one refresh can happen at a time for data sources that connect to file data. If you need refreshes to occur simultaneously, consider designating additional “named” clients to support higher throughput.
- If you, as the site admin, want to maintain ownership of the client, you must also own the data sources assigned to the specified client.

Key considerations for deploying Tableau Bridge:

- When planning your deployment, as the site admin, it’s important to know what data your users are connecting to, the type of connections they’re using and how those connection types affect how data sources can be managed. For more information, see the Connectivity with Tableau Bridge topic.
- Understand the hardware guidelines for virtual environments running Bridge. For more information, see the Recommended hardware for Tableau Bridge topic.
- To take advantage of the latest security and feature updates, always install the Bridge client’s latest version from the Tableau Bridge releases page. For more information, see the Install Bridge topic.
- Installing and setting up Bridge is simple. However, there are a few additional steps you must take before proceeding with your deployment. For more information, see the Deploy Bridge topic.
- Use concurrency capacity to determine the number of Tableau Bridges to deploy for your organisation. As a best practice, we recommend you set up one more Tableau Bridge than you need, in case one Bridge or virtual machine is down unexpectedly. For more information, see the Pooling capacity topic.

For more information, see:

- [Tableau Bridge homepage](https://help.tableau.com/current/online/en-gb/data_fresh_sync_section.htm)
- [Getting started with Tableau Bridge](https://help.tableau.com/current/online/en-gb/qs_refresh_local_data.htm)
- [Plan Your Bridge Deployment](https://help.tableau.com/current/online/en-gb/to_bridge_scale.htm)
- [Connectivity with Tableau Bridge](https://help.tableau.com/current/online/en-gb/to_sync_local_data.htm)
- [Tableau Bridge security](https://help.tableau.com/current/online/en-gb/to_bridge_security.htm)