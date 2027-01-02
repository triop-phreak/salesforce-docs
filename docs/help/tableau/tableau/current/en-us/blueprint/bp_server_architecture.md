---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ca3c236e88a987e8c861b8142b1eebc2755764a110532ccc2cae6d1a5db6ed3
title: Tableau Platform Architecture
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8729c2a428bb66574b1bcc986c1fe552e1a40321c9ed96dc0a18e57158903bb2
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[Skip to main content](#main-content)

# Tableau Platform Architecture

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Tableau Server provides a full modern analytics platform for your users. Tableau's architecture is flexible, allowing you to run the platform just about anywhere. You can install Tableau Server on-premises, in your private cloud or data center, on Amazon EC2, Google Cloud Platform, MS Azure, or Alibaba Cloud. Tableau Server can also run on virtualization platforms.

Multiple server processes work together to provide services in various tiers.To learn how the processes work together, see [Tableau Server Processes](https://public.tableau.com/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes) on Tableau Public. Because Tableau Server integrates with a number of components in your IT infrastructure, it's important to understand how Tableau Server integrates with your IT infrastructure. For more information on processes, see Tableau Server Processes ([Windows](https://help.tableau.com/current/server/en-us/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/processes.htm)). To learn more about Tableau Server processes as deployed in the reference architecture for the minimal enterprise-appropriate Tableau Server deployment, visit Part 2 of the Tableau Server Deployment Guide: [Part 2 - Understanding the Tableau Server Deployment Reference Architecture](https://help.tableau.com/current/guides/enterprise-deployment/en-us/edg_part2.htm).

## Tableau Cloud

Tableau Cloud is a software-as-a-service (SaaS) deployment built to scale to serve thousands of sites with thousands of geographically distributed users within a multi-tenant (shared compute) environment. Tableau Cloud takes advantage of high availability features available in the product and cloud architecture best practices to deliver a reliable experience. Tableau Cloud supports a hybrid data architecture with a mix of networks, including on-premises, private cloud, and public cloud. The following diagram is a high-level illustration of Tableau's internal deployment of Tableau Cloud:

![A diagram illustrates the path of data requests from clients, through various databases and cloud platforms, to a Tableau Cloud server.](/tableau/current/en-us/blueprint/en-us/Img/bp_tol_architecture.png)

Tableau manages many different data sources, including SQL Server, PostgreSQL, MySQL, Redshift, Snowflake, Google Big Query, and flat files across various networks. Public Cloud data connections are generally made directly. For private connections, a pool of Tableau Bridge services facilitates the live on-premises or VPC database query capabilities, and scheduled extract refreshes.

For more information, see:

- [Tableau Cloud Scalability whitepaper](https://www.tableau.com/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [Direct Connections to Cloud Data](https://help.tableau.com/current/online/en-us/to_connect_live_sql.htm)
- [Getting Started with Tableau Bridge](https://help.tableau.com/current/online/en-us/qs_refresh_local_data.htm)
- [Plan Your Bridge Deployment](https://help.tableau.com/current/online/en-us/to_bridge_scale.htm)