---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd2b41c0bf25e3f32673661ff751a5976537132a18d537c25578b79961214f33
title: Database Drivers
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/dbdriver.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b811f41bc40bb6025c3da660c319e0e5f7fa65a726b6c9503cfafc958715c49e
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Skip to main content](#main-content)

# Database Drivers

Tableau connectors require a driver to talk to the database. Before you can connect to data sources from Tableau Server, you must install drivers for the data sources you want to connect to. You can find information about supported data sources for Tableau Server on Linux on the [Tableau Server tech specs page](https://www.tableau.com/en-gb/products/techspecs#server). You can find driver links and installation instructions for all the supported connectors on the [Driver Download page](https://www.tableau.com/en-gb/support/drivers).

**Important:** You must install the PostgreSQL driver if you want to use the built-in [administrative views](https://help.tableau.com/current/server-linux/en-gb/adminview.htm). You can find this on the [Driver Download page](https://www.tableau.com/en-gb/support/drivers).

## Installing drivers in a multi-node Server

You need to install the drivers for your data sources on the initial node in a Tableau Server cluster. If you install Tableau Server on multiple nodes, you must also install drivers on every node that runs any of the following processes:

- Application Server (Vizportal)
- Backgrounder
- Data Server
- VizQL Server

## Stop Server before updating drivers

When updating a driver, we recommend you stop Tableau Server before installing the new driver version and uninstalling the old one. This may not be required for all drivers, but stopping Server ensures all connections use the updated driver without conflict.