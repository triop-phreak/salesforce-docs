---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0755ce5f699bf795d66a6fcbcd854729075a165d9bdf8a34790330142c5f198
title: Tableau Server on Microsoft Azure Topology
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/ts_azure_topology.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/ts_azure_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4cfe7519a591890c81aecdc1e3864b4fc5177dfc0b4eede0ac48c25729548b4
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Tableau Server on Microsoft Azure Topology

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-us/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-us/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/learn/get-started/online-admin)

## Introduction

When deploying Tableau Server on Microsoft Azure, you may choose the level and depth of integration between Tableau Desktop and Tableau Server on your Microsoft Azure virtual machines (VMs). You can use Tableau Desktop and its ability to extract data from your data sources to act as a bridge between your data and Tableau Server. Based on your needs, or if you already have a lot of data in Microsoft Azure, you might instead choose to leverage the full range of Microsoft Azure services in conjunction with Tableau Server. The following diagram shows data source integration with Tableau Desktop and Tableau Server.

![A diagram of the process of data transformation from raw data to user access through Tableau Desktop and a cloud-based virtual machine.](/tableau/next/en-us/server-linux/en-us/Img/tableau_cloud_topology.png)

In the following diagram, all of your data is hosted in Microsoft Azure. You can analyze both structured and unstructured data managed in a secure, scalable manner. You may leverage data that resides in Microsoft Azure only, unmanaged data that lives outside of Microsoft Azure, or a combination of both. This flexibility greatly increases the ability of your organization to support moves to the cloud from on-premise data, since both types of data is supported equally.

![A diagram illustrating the process of data collection, storage, analysis, and visualization with data from Azure.](/tableau/next/en-us/server-linux/en-us/Img/tableau_azure_data_sources.png)