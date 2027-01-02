---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a112ae9b3db3a284c077b2f276c3935695a03b063e1cc471efe51382afabc7fb
title: Tableau platform architecture
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16f00f0ad0030daeaa65c15dcb859e4ba79c0bc28383b12ea20262e73faa6ede
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[Skip to main content](#main-content)

# Tableau platform architecture

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Tableau Server provides a full modern analytics platform for your users. Tableau’s architecture is flexible, allowing you to run the platform just about anywhere. You can install Tableau Server on-premises, in your private cloud or data centre, or on Amazon EC2, Google Cloud Platform, MS Azure or Alibaba Cloud. Tableau Server can also run on virtualisation platforms.

Multiple server processes work together to provide services in various tiers. To learn how the processes work together, see [Tableau Server processes](https://public.tableau.com/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes) on Tableau Public. Because Tableau Server integrates with a number of components in your IT infrastructure, it’s important to understand how Tableau Server integrates with your IT infrastructure. For more information on processes, see Tableau Server processes ([Windows](https://help.tableau.com/current/server/en-gb/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/processes.htm)). To learn more about Tableau Server processes as deployed in the reference architecture for the minimal enterprise-appropriate Tableau Server deployment, visit Part 2 of the Tableau Server Deployment Guide: [Part 2 - Understanding the Tableau Server Deployment Reference Architecture](https://help.tableau.com/current/guides/enterprise-deployment/en-gb/edg_part2.htm).

## Tableau Cloud

Tableau Cloud is a software-as-a-service (SaaS) deployment built to scale to serve thousands of sites with thousands of geographically distributed users within a multi-tenant (shared compute) environment. Tableau Cloud takes advantage of high availability features available in the product and cloud architecture best practices to deliver a reliable experience. Tableau Cloud supports a hybrid data architecture with a mix of networks, including on-premises, private cloud and public cloud. The following diagram is a high-level illustration of Tableau’s internal deployment of Tableau Cloud:

![A diagram illustrates the path of data requests from clients, through various databases and cloud platforms, to a Tableau Cloud server.](/tableau/current/en-gb/blueprint/en-gb/Img/bp_tol_architecture.png)

Tableau manages many different data sources, including SQL Server, PostgreSQL, MySQL, Redshift, Snowflake, Google Big Query and flat files across various networks. Public cloud data connections are generally made directly. For private connections, a pool of Tableau Bridge services facilitates the live on-premises or VPC database query capabilities and scheduled extract refreshes.

For more information, see:

- [Tableau Cloud scalability white paper](https://www.tableau.com/en-gb/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [Direct connections to cloud data](https://help.tableau.com/current/online/en-gb/to_connect_live_sql.htm)
- [Getting started with Tableau Bridge](https://help.tableau.com/current/online/en-gb/qs_refresh_local_data.htm)
- [Plan Your Bridge Deployment](https://help.tableau.com/current/online/en-gb/to_bridge_scale.htm)