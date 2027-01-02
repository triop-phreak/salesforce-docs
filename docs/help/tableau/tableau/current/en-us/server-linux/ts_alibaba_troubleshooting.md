---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6a0a882228bcba0767962c195ff5df2df687f63bbad7c12c0d278271beed464
title: Troubleshooting Tableau Server on the Alibaba Cloud
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/ts_alibaba_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/ts_alibaba_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81ef4e3c4c170fb42a8029043a5a72c139113d49d8e6afb0148476c34c67e26b
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Troubleshooting Tableau Server on the Alibaba Cloud

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server-linux/en-us/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-us/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/learn/get-started/online-admin)

## Introduction

If you're having trouble with Tableau Server on your Alibaba Cloud Elastic Compute Service (ECS) instance, or with getting access to Tableau Server after installation, review these troubleshooting tips.

- **Cannot access the server from a remote browser**
    
    One or more of the following issues might prevent you from accessing the server from a remote browser:
    
    - Sign in to the instance and make sure that the server is running.
    - In the Alibaba Cloud Elastic Compute Service (ECS) console, make sure that you've configured an endpoint to allow HTTP traffic to the instance.
- **You receive the following error message: Tableau Server is unlicensed**
    
    This error can occur if you've shut down instances without first deactivating the license. Contact [Tableau Support](http://www.tableau.com/support/request).
- **Tableau Server does not use all CPU cores**
    
    One or more of the following symptoms might occur when working with Tableau Server core-based licensing:
    
    - When installing Tableau Server, the installer might show fewer cores than you would expect to see for the computer running Tableau Server.
    - On the Licenses page on Tableau Server, the number of cores listed under Licenses in Use is less than you would expect to see.
    - When you run `tsm licenses list`, Tableau Server might report fewer cores in use that you would expect to see.
    
    For more information, see [Not All Cores Recognized by Tableau Server](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server).