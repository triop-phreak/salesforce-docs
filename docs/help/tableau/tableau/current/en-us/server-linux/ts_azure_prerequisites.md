---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cdf10b4c5a3c3c472df3c18d6a1a45cb234557d421c851ceedf97f135e75b8d
title: What You Need Before You Begin
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dbc087f9cc7835e7e0ff0acf32feb04746fd8804564f04795d54c85e875a034b
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# What You Need Before You Begin

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-us/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-us/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/learn/get-started/online-admin)

## Introduction

Before deploying Tableau Server on Microsoft Azure, you must have the following:

- A Microsoft Azure subscription. If you don't already have a subscription, you can sign up for a free trial on the [Microsoft Azure Free Trial](https://azure.microsoft.com/en-us/pricing/free-trial/) website.
- A Tableau Server license.
    
    - For a standalone Tableau Server deployment, you must [contact sales](https://www.tableau.com/en-us/about/contact#contact_sales) for a product key.
    - For a cluster-based deployment, you need a user-based license (which covers all authorized users of Tableau Server), a core-based license (with a minimum of 16 cores), or a Tableau Server subscription license. To obtain a product key, [contact sales](https://www.tableau.com/en-us/about/contact#contact_sales).
    
    For more information about Tableau Server licensing options, see [Licensing Overview](https://help.tableau.com/current/server-linux/en-us/license_server_overview.htm).
- A Secure Shell (SSH) client or Remote Desktop Protocol (RDP) client installed on your computer. If you're connecting from a computer running Microsoft Windows, you'll need to install an SSH client such as [PuTTY](http://www.putty.org/), or a Remote Desktop Protocol (RDP) client such as [xrdp](http://www.xrdp.org/), to connect to your Azure VM running Linux. For more information, see [Install and configure Remote Desktop to connect to a Linux VM in Azure](https://docs.microsoft.com/en-us/azure/virtual-machines/linux/use-remote-desktop) at the Microsoft Azure website.
- Tableau Server installer. You can download the installer from the [Tableau Server Trial Download](http://www.tableau.com/products/server/download) page.