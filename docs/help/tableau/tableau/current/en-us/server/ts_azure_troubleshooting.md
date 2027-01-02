---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6e0bbf00d7e19a6e0421f9232c66a17e8dfb09d621ece72c670b829c0b09bee
title: Troubleshooting Tableau Server on Microsoft Azure
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/ts_azure_troubleshooting.md
canonical_url: https://help.tableau.com/current/server/en-us/ts_azure_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07d7c10ff744ea92f472ab205441d8dfabe8edc26ab09d83885a8ab966c08b34
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Troubleshooting Tableau Server on Microsoft Azure

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server/en-us/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-us/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/learn/get-started/online-admin)

## Introduction

If you're having trouble with Tableau Server on your Microsoft Azure virtual machine (VM), or with getting access to Tableau Server after installation, review these troubleshooting tips.

- **Cannot connect to the VM using RDP**
    
    One or more of the following issues might prevent you from connecting to your VM using RDP:
    
    - Make sure you're using the right credentials.
    - Choose the **Other User** option and enter your credentials there.
    - Make sure that you're using a username that is valid on the Microsoft Azure VM. For instance, if you created the instance with an administrator account of **myuser**, enter **.\\myuser** as the username in the RDP dialog box.
- **Cannot access the server from a remote browser**
    
    One or more of the following issues might prevent you from accessing the server from a remote browser:
    
    - Sign in to the instance and make sure that the server is running.
    - In the instance, open a browser and access the server locally (for example, using http://localhost or http://localhost:port, where port is the port number that the server was configured to listen on).
    - In the Microsoft Azure dashboard, make sure that you've configured an endpoint to allow HTTP traffic to the instance.
        
        **Note:** You cannot use the Windows ping utility to test connectivity to the instance. The ping utility will always report a timeout when used from the public internet.
- **You receive the following error message: Tableau Server is unlicensed**
    
    This error can occur if you've shut down instances without first deactivating the license. For more information, see [Error "Tableau Server is unlicensed" After Rebooting a Virtual Machine Hosting Tableau Server](https://kb.tableau.com/articles/issue/error-tableau-server-is-unlicensed-after-rebooting-virtual-aws-machine-hosting-tableau-server).

- **Tableau Server does not use all CPU cores**
    
    One or more of the following symptoms might occur when working with Tableau Server core-based licensing:
    
    - When installing Tableau Server, the installer might show fewer cores than you would expect to see for the computer running Tableau Server.
    - On the Licenses page on Tableau Server, the number of cores listed under Licenses in Use is less than you would expect to see.
    - When you run `tsm licenses list`, Tableau Server might report fewer cores in use that you would expect to see.
    
    For more information, see [Not All Cores Recognized by Tableau Server](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server).
- **Slow performance in Tableau Server installed on a Microsoft Azure VM running Windows**
    
    After installing Tableau Server on a Windows Azure virtual machine, issues with slow performance or system instability might occur.
    
    - Verify that the virtual machine running Azure meets minimum system requirements for Tableau Server.
    - For optimal performance, Tableau Server should be installed on low latency disks. For more information on configuring your Azure virtual machine with low latency disks, see [High-performance Premium Storage and managed disks for VMs](https://docs.microsoft.com/en-us/azure/storage/common/storage-premium-storage) at the Microsoft Azure website.