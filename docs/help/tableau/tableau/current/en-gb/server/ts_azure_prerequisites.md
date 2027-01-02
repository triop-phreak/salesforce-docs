---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b9718ae6f2b7673be43917d95f3e4d9c82faba22c3f951f3e2f49a2dd60e7c85
title: What You Need Before You Begin
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server/en-gb/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 214b344587f9ff9bf18611091606b32688344b556951df4d3343ef01185949d5
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# What You Need Before You Begin

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server/en-gb/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-gb/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/en-gb/learn/get-started/online-admin)

## Introduction

Before deploying Tableau Server on Microsoft Azure, you must have the following:

- A Microsoft Azure subscription. If you don't already have a subscription, you can sign up for a free trial on the [Microsoft Azure Free Trial](https://azure.microsoft.com/en-gb/pricing/free-trial/) website.
- A Tableau Server licence.
    
    - For a standalone Tableau Server deployment, you must [contact sales](https://www.tableau.com/en-gb/about/contact#contact_sales) for a product key.
    - For a cluster-based deployment, you need a user-based licence (which covers all authorised users of Tableau Server), a core-based licence (with a minimum of 16 cores) or a Tableau Server subscription licence. To obtain a product key, [contact sales](https://www.tableau.com/en-gb/about/contact#contact_sales).
    
    For more information about Tableau Server licensing options, see [Licensing Overview](https://help.tableau.com/current/server/en-gb/license_server_overview.htm).
- Microsoft Remote Desktop installed on your computer. You use Remote Desktop to sign in to the VM that is hosting Tableau Server. Remote Desktop is pre-installed on Windows-based operating systems. If you use a Mac, you can install Remote Desktop as a client from the [Microsoft Download Centre](https://www.microsoft.com/en-gb/p/microsoft-remote-desktop/9wzdncrfj3ps?activetab=pivot:overviewtab). If you're connecting from a computer running Linux, you can use [rdesktop](http://www.rdesktop.org/) to connect to your Azure VM running Microsoft Windows. For more information, see [How to connect and log on to an Azure virtual machine running Windows](https://docs.microsoft.com/en-gb/azure/virtual-machines/windows/connect-logon) at the Microsoft Azure website.
- Tableau Server installer. You can download the installer from the [Tableau Server Trial Download](http://www.tableau.com/en-gb/products/server/download) page.