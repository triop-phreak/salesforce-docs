---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e79f692797d90147cc03fbba8cd77a331c8bd13c123d1a133ea0e8d5f7c246a9
title: Tableau Server on the Alibaba Cloud Topology
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/ts_alibaba_topology.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/ts_alibaba_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed3f0a94def95621f5411f1a96a09ff78c759859e732e51cbc0682cfaadbcf02
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Tableau Server on the Alibaba Cloud Topology

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server/en-us/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-us/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/learn/get-started/online-admin)

## Introduction

When deploying Tableau Server on the Alibaba Cloud, you may choose the level and depth of integration between Tableau Desktop and Tableau Server on your Alibaba Cloud Elastic Compute Service (ECS) instance. You can use Tableau Desktop and its ability to extract data from your data sources to act as a bridge between your data and Tableau Server. Based on your needs, or if you already have a lot of data in the Alibaba Cloud, you might instead choose to leverage the full range of Alibaba Cloud services in conjunction with Tableau Server. The following diagram shows data source integration with Tableau Desktop and Tableau Server.

![A diagram of the process of data transformation from raw data to user access through Tableau Desktop and a cloud-based virtual machine.](/tableau/next/en-us/server/en-us/Img/tableau_cloud_topology.png)

In the following diagram, all of your data is hosted on the Alibaba Cloud. You can analyze both structured and unstructured data managed in a secure, scalable manner. You may leverage data that resides on the Alibaba Cloud only, unmanaged data that lives outside of the Alibaba Cloud, or a combination of both. This flexibility greatly increases the ability of your organization to support moves to the cloud from on-premise data, since both types of data is supported equally.

![A diagram illustrating the process of data collection, storage, analysis, and visualization with data from Alibaba Cloud.](/tableau/next/en-us/server/en-us/Img/tableau_alibaba_data_sources.png)