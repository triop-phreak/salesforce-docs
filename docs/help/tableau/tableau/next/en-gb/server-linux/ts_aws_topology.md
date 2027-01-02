---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a4391af9efee892c6a8e647e3776a7e761dedfc9170c1e2a1b261e67a48b92b
title: Tableau Server on AWS Topology
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/ts_aws_topology.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/ts_aws_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9c6f0d53d8858ec9ed96cec624261bafbaa0d4c594daaff6ce634348d4ae025
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Tableau Server on AWS Topology

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-gb/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-gb/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/en-gb/learn/get-started/online-admin)

## Introduction

When deploying Tableau Server on AWS, you may choose the level and depth of integration between Tableau Desktop and Tableau Server on your Amazon EC2 instance(s). You can use Tableau Desktop and its ability to extract data from your data sources to act as a bridge between your data and Tableau Server. Based on your needs, or if you already have a lot of data in the AWS cloud, you might instead choose to leverage the full range of AWS services in conjunction with Tableau Server. The following diagram shows data source integration with Tableau Desktop and Tableau Server.

![A diagram of the process of data transformation from raw data to user access through Tableau Desktop and a cloud-based virtual machine.](/tableau/next/en-gb/server-linux/en-gb/Img/tableau_cloud_topology.png)

In the following diagram, all of your data is hosted on AWS. You can analyse both structured and unstructured data managed in a secure, scalable manner. You may leverage data that resides on AWS only, unmanaged data that lives outside of AWS or a combination of both. This flexibility greatly increases the ability of your organisation to support moves to the cloud from on-premise data, since both types of data are supported equally.

![A diagram illustrating the process of data collection, storage, analysis and visualisation with data from AWS.](/tableau/next/en-gb/server-linux/en-gb/Img/tableau_aws_data_sources.png)