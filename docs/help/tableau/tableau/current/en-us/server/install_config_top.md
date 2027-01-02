---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3acefad71bea576436383aea49f1863d4c2b71cffda0bd80d71686edd2584899
title: Install and Configure Tableau Server
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/install_config_top.md
canonical_url: https://help.tableau.com/current/server/en-us/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 840eec312700a1dbbbc16fa5d2b4907315990d85728029724cf530ea37a727a1
description: Install and configure Tableau Server, including the initial node setup.
---
[Skip to main content](#main-content)

# Install and Configure Tableau Server

The topics referenced at the bottom of this page describe the steps to install and configure Tableau Server. If you are installing a distributed deployment (cluster), use the steps in this topic to install the initial node, then, to install additional nodes, see [Distributed and High Availability Tableau Server Installations](https://help.tableau.com/current/server/en-us/distrib_ha.htm).

After you run the installation, you must then continue setup by activating a license, registering Tableau Server, and configuring various settings including authentication.

## What version are you installing or upgrading to?

Beginning with Tableau Server on Windows version 2019.4.0, a new Setup program is used to install and upgrade Tableau Server. If you are installing or upgrading **to** version 2019.3.x or earlier, see the 2019.3 Server Help for instructions.

## Other installation methods

There are a few alternative methods that you can use to install Tableau Server.

- If you want a quick start procedure to install Tableau Server in a non-production environment, see [Jump-start Installation](https://help.tableau.com/current/server/en-us/jumpstart.htm).
- The topics included in this installation section describe how to install Tableau Server on Windows using the interactive installer. If you want to install Tableau Server using a command line, see [Automated Installation of Tableau Server](https://help.tableau.com/current/server/en-us/automated_install_windows.htm).
- If you are installing Tableau Server in an environment without a connection to the internet, see [Install Tableau Server in a Disconnected (Air-Gapped) Environment](https://help.tableau.com/current/server/en-us/install_air_gapped.htm).
- You can also install Tableau Server onto various cloud platforms. See [Self-Host Tableau Server in a Public Cloud Service](https://help.tableau.com/current/server/en-us/ts_tableau_server_cloud_overview.htm).

## Validating your server deployment plan

Before you commit to installing a new Tableau Server deployment in your organization, be sure to carefully evaluate your options. For most organizations, Tableau Cloud will provide a more reliable, performant, and cost-effective analytics solution when compared to self-hosting Tableau Server. For information about the viability of Tableau Cloud for your organization, review this blog post, [Should I move my analytics to the cloud?](https://www.tableau.com/blog/should-i-move-my-analytics-cloud)

Already running Tableau Server and want to migrate to Tableau Cloud? See [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm).

## Before you begin

To install Tableau Server you must have a computer that satisfies the hardware and software requirements. You will get an informational message if your computer meets the minimum requirements but does not satisfy the recommended minimum requirements. In this case, your computer hardware can handle a trial installation of Tableau but is not adequate for a production environment. For more information, see [Before you install...](https://help.tableau.com/current/server/en-us/requ.htm).

## Installation steps

The following steps describe how to install Tableau Server on a single computer. Use the steps to install Tableau Server in a single server deployment. Use the steps to install the initial node in a multi-node Tableau Server deployment. Run the steps sequentially.

1. [Install TSM](https://help.tableau.com/current/server/en-us/setup.htm)
2. [Activate and Register Tableau Server](https://help.tableau.com/current/server/en-us/activate.htm)
3. [Configure Initial Node Settings](https://help.tableau.com/current/server/en-us/config_general.htm)
4. [Add an Administrator Account](https://help.tableau.com/current/server/en-us/startup.htm)

## Other articles in this section