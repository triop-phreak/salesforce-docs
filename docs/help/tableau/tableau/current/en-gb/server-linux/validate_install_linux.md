---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8facc9ae154319420f26852f9ba90fa30e471f24bd9fd26323533e03a6d5bd93
title: Validate Installation
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4224c0eb979b9459c4f3fed9be2279e81767be643fbb9aeb62e3e7562ec5be82
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[Skip to main content](#main-content)

# Validate Installation

To validate that Tableau Server is installed and running properly and to review the built-in administrative views, you must install the PostgreSQL driver.

## Prerequisites

Before proceeding with the procedure in this topic, complete the following prerequisites as outlined in [Install and Configure Tableau Server](https://help.tableau.com/current/server-linux/en-gb/install_config_top.htm):

- [Install and Initialise TSM](https://help.tableau.com/current/server-linux/en-gb/setup.htm)
- [Activate and Register Tableau Server](https://help.tableau.com/current/server-linux/en-gb/activate.htm)
- [Configure Initial Node Settings](https://help.tableau.com/current/server-linux/en-gb/config_general.htm)
- [Add an Administrator Account](https://help.tableau.com/current/server-linux/en-gb/startup.htm)

## Install PostgresSQL driver and validate installation

To validate installation:

1. Download PostgreSQL drivers from the [Driver Download page](https://www.tableau.com/en-gb/support/drivers).
2. Copy the .jar file to this folder (you may have to create it manually): `/opt/tableau/tableau_driver/jdbc`.
3. Restart TSM:
    
    `tsm restart`
4. To validate that the drivers installed, navigate to the [Administrative Views](https://help.tableau.com/current/server-linux/en-gb/adminview.htm) in Tableau Server.