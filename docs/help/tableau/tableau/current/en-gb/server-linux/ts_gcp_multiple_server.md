---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36eb2f54996d15f842265fa65941adbd28b48b87bb5b0c98355e5e42f747cbaa
title: Self-Deploy Tableau Server on the Google Cloud Platform in a Distributed Environment
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/ts_gcp_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/ts_gcp_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c8916a572df804a74e8dc4354fa19efa2e66306e00fa0faad0cd8c1a301ebdd
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Self-Deploy Tableau Server on the Google Cloud Platform in a Distributed Environment

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-gb/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-gb/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/en-gb/learn/get-started/online-admin)

## Introduction

You can run Tableau Server on two virtual machines (VMs) in a distributed environment, also known as a cluster. However, if you want to run Tableau Server in a highly available (HA) distributed environment, you need to launch three or more Google Compute Engine (GCE) virtual machines (VMs) of the same type and capacity and configure them as additional nodes. This scenario assumes that you have three Google Compute Engine VMs with Tableau Server installed on each instance. One instance is configured as the initial node, and the other two instances are configured as additional nodes.

Use the following steps to install and deploy Tableau Server on a cluster of three Google Compute Engine VMs in a highly available and scalable configuration.

## Step 1: Create a Google Cloud Platform Virtual Private Cloud (VPC)

You must have an existing Google Cloud Platform custom mode Virtual Private Cloud (VPC) with a private and a public subnet across three different zones. For information about how to plan and create a custom mode VPC network with custom subnets, see [Using VPC Networks](https://cloud.google.com/vpc/docs/using-vpc) at the Google website.

![Diagram of three availability zones.](/tableau/current/en-gb/server-linux/en-gb/Img/ts_gcp_three_zone.png)

## Step 1: Create a Google Cloud Platform HIPAA-aligned project

Referring to the [Setting up a HIPAA-aligned Google Cloud project](https://cloud.google.com/solutions/setting-up-a-hipaa-aligned-project) tutorial, and relying on the Cloud Healthcare Data Protection Toolkit, this architecture helps you build a Google Cloud-based infrastructure with few steps by treating the configuration as code. The following diagram illustrates how the architecture helps you meet security and compliance best practices by using reusable building blocks: a Google Cloud Cloud Deployment Manager configuration script and parameterised configuration templates.

![Diagram of three availability zones.](/tableau/current/en-gb/server-linux/en-gb/Img/ts_gcp_three_zone.png)

## Step 2: Deploy Three Google Compute Engine VMs

Deploy three Google Compute Engine virtual machines (VMs) of the same type and capacity, in the private subnet, with each VM in its own zone. Select VMs that meet the [system requirements](https://help.tableau.com/current/server-linux/en-gb/ts_gcp_virtual_machine_selection.htm) for Tableau Server. You’ll install Tableau Server on each of the Google Compute Engine VMs, and use one node as the initial server and the two other nodes as additional servers.

For more information about installing Tableau Server in a distributed Linux environment, see [Distributed and High Availability Tableau Server Installations](https://help.tableau.com/current/server-linux/en-gb/distrib_ha.htm) and [Install and Configure Additional Nodes](https://help.tableau.com/current/server-linux/en-gb/install_additional_nodes.htm).

![Architecture diagram with three primary zones.](/tableau/current/en-gb/server-linux/en-gb/Img/ts_gcp_three_zone_primary_worker.png)

## Step 3: Create a Google Cloud Platform Load Balancer for the Tableau Server Cluster

Read [Setting up a load balancer](https://cloud.google.com/iap/docs/load-balancer-howto) at the Google website, and follow the steps to launch a load balancer within your Google Cloud Platform Virtual Private Cloud (VPC).

1. Create and launch either an Internet-facing load balancer or an internally accessible load balancer:
    
    - To launch a public, Internet-facing load balancer, follow the steps in [Setting Up HTTP(S) Load Balancing](https://cloud.google.com/compute/docs/load-balancing/http/) at the Google website, and select the two public subnets. Make sure that you configure the load balancer with SSL, as explained in [SSL Certificates](https://cloud.google.com/compute/docs/load-balancing/http/ssl-certificates) at the Google website.
    - To launch an internally accessible load balancer, follow the steps in [Setting Up Internal Load Balancing](https://cloud.google.com/compute/docs/load-balancing/internal/) at the Google website, and select the two private subnets.
2. Ensure that your VPC network firewall rules are configured to allow access on port 80 or 443 only, with the source limited to hosts or ranges of hosts that will access Tableau Server. For more information about firewall rules, see [Firewall Rules Overview](https://cloud.google.com/vpc/docs/firewalls) at the Google website.
3. Specify the ping path as /.
4. Select the Tableau Server instances and follow the instructions in [Creating Cross-Region Load Balancing](https://cloud.google.com/compute/docs/load-balancing/http/cross-region-example) at the Google website, so that the load balancer can balance the traffic across the instances in multiple zones.
5. Update Tableau Server to use the load balancer. For more information, see [Add a Load Balancer](https://help.tableau.com/current/server-linux/en-gb/distrib_lb.htm) in the Tableau Server Help.