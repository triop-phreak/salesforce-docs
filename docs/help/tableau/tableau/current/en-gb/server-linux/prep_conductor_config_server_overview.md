---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0546ef29dd0f55bf56e1890c2dab150b2b00f9b712a01162ecfb892f42b9118
title: Enable and Configure Tableau Prep Conductor on Tableau Server
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cea059baed93dcdb75c157e21bb372253e858878801898be75972258f88bd02b
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Skip to main content](#main-content)

# Enable and Configure Tableau Prep Conductor on Tableau Server

_Supported in Tableau Server version 2019.1 and later._

Tableau Prep Conductor is licensed through Data Management, on a per-Deployment basis, which is User-Based or Core-Based. A Deployment includes a licensed production Tableau Server installation and licensed non-production Tableau Server installations that support the production installation. For more information on Deployment, see the [Tableau Deployment Guide](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_welcome.htm).

For more information on how Tableau Prep Conductor licensing works, see [Licence Data Management](https://help.tableau.com/current/server-linux/en-gb/dm_license.htm).

### Server Topology

When you install Tableau Server and enable Tableau Prep Conductor using the Data Management product key, Tableau Prep Conductor is automatically enabled by default by the setup program.

For multi-node installations, by default, one instance of Tableau Prep Conductor is enabled on any node that has backgrounder installed. In the example below, Tableau Prep Conductor is enabled on node 2 and 3 where the backgrounders are also enabled, but not on node 1, 4 and 5.

![The Tableau Server Status page showing Tableau Prep Conductor enabled on nodes 2 and 3 where the backgrounders are also enabled, but not on nodes 1, 4 and 5.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_conductor_multinode.png)

Below is a visual representation of that work-flow:

![A flowchart that walks you through the process of installing and configuring a new Tableau Server, as well as upgrading an existing one.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_conductor_config_server_workflow.png)

## Next step:

New Tableau Server Installations: [Step 1 (New Install): Install Tableau Server with Tableau Prep Conductor](https://help.tableau.com/current/server-linux/en-gb/prep_conductor_new_install.htm)

Existing Tableau Server Installations: [Step 1 (Existing Install): Enable Tableau Prep Conductor](https://help.tableau.com/current/server-linux/en-gb/prep_conductor_add_to_existing_install.htm)

### Who can do this

Server administrators can install Tableau Server and enable Tableau Prep Conductor.

Server-level settings can be configured by Tableau Server administrators, and site-level settings can be configured by Tableau Server and Site administrators.

## Other articles in this section