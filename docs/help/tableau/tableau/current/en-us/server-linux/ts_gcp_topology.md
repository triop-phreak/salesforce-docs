---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b8e449efbb04df9c420fc7072c4bc17897262cf03ae31eb7e7af6c45c1a99b9
title: Tableau Server on the Google Cloud Platform Topology
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/ts_gcp_topology.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/ts_gcp_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23d16cb644f6f9fcaa3804f3c200ed5fff76bbe74d93af966d0305dff96a2b8b
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Tableau Server on the Google Cloud Platform Topology

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-us/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-us/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/learn/get-started/online-admin)

## Introduction

When deploying Tableau Server on the Google Cloud Platform, you may choose the level and depth of integration between Tableau Desktop and Tableau Server on your Google Compute Engine (GCE) virtual machines (VMs). You can use Tableau Desktop and its ability to extract data from your data sources to act as a bridge between your data and Tableau Server. Based on your needs, or if you already have a lot of data in the Google Cloud Platform, you might instead choose to leverage the full range of Google Cloud Platform services in conjunction with Tableau Server. The following diagram shows data source integration with Tableau Desktop and Tableau Server.

![A diagram of the process of data transformation from raw data to user access through Tableau Desktop and a cloud-based virtual machine.](/tableau/current/en-us/server-linux/en-us/Img/tableau_cloud_topology.png)

In the following diagram, all of your data is hosted on the Google Cloud Platform. You can analyze both structured and unstructured data managed in a secure, scalable manner. You may leverage data that resides on the Google Cloud Platform only, unmanaged data that lives outside of the Google Cloud Platform, or a combination of both. This flexibility greatly increases the ability of your organization to support moves to the cloud from on-premise data, since both types of data is supported equally.

![A diagram illustrating the process of data collection, storage, analysis, and visualization with data from Google](/tableau/current/en-us/server-linux/en-us/Img/tableau_google_data_sources.png)