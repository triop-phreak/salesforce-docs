---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 804047e57e5e2ca048d4c6c16e73b94de988c0524f2bc55081e55aaffdd468b8
title: Tableau Server on Microsoft Azure Topology
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/ts_azure_topology.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/ts_azure_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f060f03e3b7e95e5cb3f460997ce6406df22dfb8a4e325b391c8dae9f7177f4
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Tableau Server on Microsoft Azure Topology

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-gb/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-gb/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/en-gb/learn/get-started/online-admin)

## Introduction

When deploying Tableau Server on Microsoft Azure, you may choose the level and depth of integration between Tableau Desktop and Tableau Server on your Microsoft Azure virtual machines (VMs). You can use Tableau Desktop and its ability to extract data from your data sources to act as a bridge between your data and Tableau Server. Based on your needs, or if you already have a lot of data in Microsoft Azure, you might instead choose to leverage the full range of Microsoft Azure services in conjunction with Tableau Server. The following diagram shows data source integration with Tableau Desktop and Tableau Server.

![A diagram of the process of data transformation from raw data to user access through Tableau Desktop and a cloud-based virtual machine.](/tableau/current/en-gb/server-linux/en-gb/Img/tableau_cloud_topology.png)

In the following diagram, all of your data is hosted in Microsoft Azure. You can analyse both structured and unstructured data managed in a secure, scalable manner. You may leverage data that resides in Microsoft Azure only, unmanaged data that lives outside of Microsoft Azure, or a combination of both. This flexibility greatly increases the ability of your organisation to support moves to the cloud from on-premise data, since both types of data are supported equally.

![A diagram illustrating the process of data collection, storage, analysis and visualisation with data from Azure.](/tableau/current/en-gb/server-linux/en-gb/Img/tableau_azure_data_sources.png)