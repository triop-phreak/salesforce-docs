---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ea2097ca6537c07a57e7a984e8af60cfa38d27abc074d39acde95636c8a034c
title: Initial Node Installation Defaults
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/single_server_install_defaults.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/single_server_install_defaults.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac0e8e5c765754128bae2d2719753d8ff106c2589de3e42f4fa1112bca1fbb4c
description: Understand the default process configuration for the initial Tableau Server node.
---
[Skip to main content](#main-content)

# Initial Node Installation Defaults

By default, the Tableau Server installer configures the number of process instances that Tableau Server runs based on the hardware detected by the installer. The default configuration applies to single-server installations and to the initial server of a multi-node installation.

You can calculate the default configuration based on the following rules for each process, where the "number of cores" refers to the number of physical processors:

| Process Name | Number of Processes |
| --- | --- |
| VizQL Server | Equal to the number of cores divided by four, up to a maximum of four process instances. |
| Backgrounder | Set to two unless the number of cores is fewer than eight. |
| Cache Server | Set to two unless the number of cores is fewer than eight. |
| Data Server | Set to two unless the number of cores is fewer than eight. |

For all other process types, the number of process instances is set to one, regardless of the hardware.

Here's an example default configuration for a computer with 16 cores:

| Process Name | Number of Processes |
| --- | --- |
| VizQL Server | 4 |
| Application Server | 1 |
| Backgrounder | 2 |
| Cache Server | 2 |
| Data Server | 2 |
| File Store | 1 |
| Data Engine | 1 |