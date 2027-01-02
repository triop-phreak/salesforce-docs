---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a37c2734e58b17cb22d19ccb450a448e98f5c6b54c9c826f5ec372e3c6046ae
title: Validate Installation
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f37423723997834061d2eaacc505b7a614959b494ae65382ad5845d8bcb710c
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[Skip to main content](#main-content)

# Validate Installation

To validate that Tableau Server is installed and running properly and to review the built-in administrative views, you must install the PostgreSQL driver.

## Prerequisites

Before proceeding with the procedure in this topic, complete the following prerequisites as outlined in [Install and Configure Tableau Server](https://help.tableau.com/v0.0/server-linux/en-us/install_config_top.htm):

- [Install and Initialize TSM](https://help.tableau.com/v0.0/server-linux/en-us/setup.htm)
- [Activate and Register Tableau Server](https://help.tableau.com/v0.0/server-linux/en-us/activate.htm)
- [Configure Initial Node Settings](https://help.tableau.com/v0.0/server-linux/en-us/config_general.htm)
- [Add an Administrator Account](https://help.tableau.com/v0.0/server-linux/en-us/startup.htm)

## Install PostgresSQL driver and validate installation

To validate installation:

1. Download PostgreSQL drivers from the [Driver Download page](https://www.tableau.com/support/drivers).
2. Copy the .jar file to this folder (you may have to create it manually): `/opt/tableau/tableau_driver/jdbc`.
3. Restart TSM:
    
    `tsm restart`
4. To validate that the drivers installed, navigate to the [Administrative Views](https://help.tableau.com/v0.0/server-linux/en-us/adminview.htm) in Tableau Server.