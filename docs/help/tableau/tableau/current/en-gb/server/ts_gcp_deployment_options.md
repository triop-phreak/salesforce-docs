---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6db0093bc60e7fb3e0271b65633c7317c4c9d42210d34c1c3e3dd4456991f945
title: Tableau Server on the Google Cloud Platform deployment options
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/ts_gcp_deployment_options.md
canonical_url: https://help.tableau.com/current/server/en-gb/ts_gcp_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b68f844fdf007f9785297fab7d7326f74bf6a188f27fc716552a3dabee31b288
description: Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated
---
[Skip to main content](#main-content)

# Tableau Server on the Google Cloud Platform deployment options

## This is archived content

Deployments on public clouds continue to be supported but the content for third-party public cloud deployments is no longer updated.

For the latest Tableau Server deployment content, see the [Deploy](https://help.tableau.com/current/server/en-gb/install.htm) section of Tableau Server help.

For those customers who have access, we recommend Tableau Cloud. For more details, see:

- [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm)
- [Tableau Cloud Trial for Admin](https://help.tableau.com/current/server-linux/en-gb/install.htm)
- [Tableau Cloud: Get Started for Admin](https://www.tableau.com/en-gb/learn/get-started/online-admin)

## Introduction

You can deploy Tableau Server on a Google Compute Engine (GCE) virtual machine (VM). A Tableau Server deployment on GCE supports the following:

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Google Compute Engine VM Self-Deployment</th></tr><tr><td>Production ready</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/en-gb/Img/greencheckmark.png" alt="Tick icon indicating success."></td></tr><tr><td>Upgrade Tableau without replacing the VM</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/en-gb/Img/greencheckmark.png" alt="Tick icon indicating success."></td></tr><tr><td>Install on Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/en-gb/Img/greencheckmark.png" alt="Tick icon indicating success."></td></tr><tr><td>Install on Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/en-gb/Img/greencheckmark.png" alt="Tick icon indicating success."></td></tr><tr><td>Scale-up</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/en-gb/Img/greencheckmark.png" alt="Tick icon indicating success."></td></tr><tr><td>Scale-out (add nodes)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/en-gb/Img/greencheckmark.png" alt="Tick icon indicating success."></td></tr><tr><td>Active Directory support</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/en-gb/Img/greencheckmark.png" alt="Tick icon indicating success."></td></tr><tr><td>BYOL licence</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/en-gb/Img/greencheckmark.png" alt="Tick icon indicating success."></td></tr></tbody></table>

The self-deployment option is described in more detail below:

- **Self-Deploy to Google Compute Engine VM** – Provides the most flexibility and options to customise Tableau Server to your environment.
    
    Self-deployment of Tableau Server on a Google Compute Engine VM is recommended for development, test, and production environments that start simple but may need to scale later.
    
    For more information about self-deployment, see [Self-Deploy a Single Tableau Server on the Google Cloud Platform](https://help.tableau.com/current/server/en-gb/ts_gcp_single_server.htm). For more information about deploying in a distributed environment, see [Self-Deploy Tableau Server on the Google Cloud Platform in a Distributed Environment](https://help.tableau.com/current/server/en-gb/ts_gcp_multiple_server.htm).

For more information about Tableau Server licensing options, see [Licensing Overview](https://help.tableau.com/current/server/en-gb/license_server_overview.htm).