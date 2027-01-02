---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb6a32ce8750eeeee0e261db132440af221de7267a9fc9846515975523cd280b
title: Self-Deploy Tableau Server on Microsoft Azure in a Distributed Environment
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/ts_azure_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/ts_azure_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35d1fd030df872577313336df7c2b3cd59a57d5b75b09cf499b83cd71951a0d3
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Self-Deploy Tableau Server on Microsoft Azure in a Distributed Environment

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-us/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-us/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/learn/get-started/online-admin)

## Introduction

You can run Tableau Server on two virtual machines (VMs) in a distributed environment, also known as a cluster. However, if you want to run Tableau Server in a highly available (HA) distributed environment, you need to launch three or more Microsoft Azure virtual machines (VMs) of the same type and capacity and configure them as worker nodes. This scenario assumes that you have three Microsoft Azure VMs with Tableau Server installed on each instance. One instance is configured as the primary node, and the other two instances are configured as additional nodes.

Use the following steps to install and deploy Tableau Server on a cluster of three Microsoft Azure VMs in a highly available and scalable configuration.

## Step 1: Create an Azure Virtual Network (VNet)

You must have an existing Azure Virtual Network (VNet) with a private subnet spanning three Availability Zones. For information about how to plan and create a VNet with public and private subnets, see [Azure Virtual Network](https://docs.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview), [Plan and design Azure Virtual Networks](https://docs.microsoft.com/en-us/azure/virtual-network/virtual-network-vnet-plan-design-arm), and [Create a virtual network with multiple subnets](https://docs.microsoft.com/en-us/azure/virtual-network/virtual-networks-create-vnet-arm-pportal) at the Microsoft Azure website.

## (Optional) Step 2: Create an Azure Active Directory Service for the VNet

Follow the steps in [Enable Azure Active Directory Domain Services using the Azure portal](https://docs.microsoft.com/en-us/azure/active-directory-domain-services/active-directory-ds-getting-started), at the Microsoft Azure website, to create a fully-managed Samba-based directory in Microsoft Azure. When you create a directory with Microsoft AD, the Azure Active Directory Service creates two directory servers and DNS servers. The directory servers are created in different subnets in your virtual network for redundancy, so that your directory remains accessible even if a failure occurs.

Use the private subnet within your Azure VNet to create the Microsoft AD so that you can run Tableau Server across Availability Zones.

**Note:** If you want to use SSL with your deployment, use Microsoft Azure Application Gateway instead of the Microsoft Azure Load Balancer.

![A diagram of a multi-zone deployment for Tableau Server in Microsoft Azure.](/tableau/current/en-us/server-linux/en-us/Img/ts_azure_three_zone_primary_worker.png)

## Step 3: Deploy Three Azure VMs

Deploy three Microsoft Azure virtual machines (VMs) across three [Availability Zones](https://docs.microsoft.com/en-us/azure/availability-zones/az-overview#regions-that-support-availability-zones). Be sure to select a region that supports Availability Zones. Select a VM that meets the [system requirements](https://help.tableau.com/current/server-linux/en-us/ts_azure_virtual_machine_selection.htm) for Tableau Server. You’ll use one node as the initial server and two new nodes as additional servers. All of the instances should be of the same type and capacity.

After you have launched the Microsoft Azure VMs, connect to them from one of the Remote Desktop Gateway (RDGW) instances by using the credentials that you decrypted for the local administrator account.

## Step 4: Install and Configure Tableau Server

You’ll install Tableau Server on the Microsoft Azure virtual machines (VMs) you launched in [Self-Deploy Tableau Server on Microsoft Azure in a Distributed Environment](#Step3) and configure the instances as an initial server and the rest as additional servers. For more information about installing and configuring Tableau Server on an initial server and on additional servers, see [Install and Configure Additional Nodes](https://help.tableau.com/current/server-linux/en-us/install_additional_nodes.htm).

Use a bastion host to manage access to VMs within the virtual network. For more information, see [Planning a bastion environment](https://docs.microsoft.com/en-us/microsoft-identity-manager/pam/planning-bastion-environment) at the Microsoft Azure website.

## Step 5: Create an Azure Load Balancer for the Tableau Server Cluster

Read the [Azure Load Balancer overview](https://docs.microsoft.com/en-us/azure/active-directory-domain-services/active-directory-ds-getting-started) at the Microsoft Azure website and follow the steps to launch a load balancer within your Azure Virtual Network (VNet).

1. Create and launch either an Internet-facing load balancer or an internally accessible load balancer:
    
    - To launch a public, Internet-facing load balancer, follow the steps in [Load balance VMs across availability zones with a Standard Load Balancer using the Azure portal](https://docs.microsoft.com/en-us/azure/load-balancer/tutorial-load-balancer-standard-public-zone-redundant-portal) at the Microsoft Azure website, and select the two public subnets. Make sure that you configure the load balancer with SSL, as explained in [Configure an application gateway for SSL offload by using the Azure portal](https://docs.microsoft.com/en-us/azure/application-gateway/application-gateway-ssl-portal) at the Microsoft Azure website.
    - To launch an internally accessible load balancer, follow the steps in [Create an Internal load balancer in the Azure portal](https://docs.microsoft.com/en-us/azure/load-balancer/load-balancer-get-started-ilb-arm-portal) at the Microsoft Azure website, and select the two private subnets.
2. Ensure that your security group is configured to allow access on port 80 or 443 only, with the source limited to hosts or ranges of hosts that will access Tableau Server.
3. Specify the ping path as /.
4. Select the Tableau Server instances and ensure that **Enable CrossZone Load Balancing** is selected so that the load balancer can load-balance the traffic across the instances in multiple Availability Zones.
5. Update Tableau Server to use the load balancer. For more information, see [Add a Load Balancer](https://help.tableau.com/current/server-linux/en-us/distrib_lb.htm) in the Tableau Server Help.