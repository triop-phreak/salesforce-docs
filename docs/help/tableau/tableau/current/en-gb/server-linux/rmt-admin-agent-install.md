---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 800b3642dd793b3c8f901714cc27f88b756ed089c5b4ae28d6c7373465fd5765
title: Install the Agent Using the Web Interface
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8608e4b40224c2182a2cdbf3ed7efd8bdca54f5aab2da8383c17b24957a50b08
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Install the Agent Using the Web Interface

The Agent is a lightweight process that consumes minimal server resources and sends data to the Resource Monitoring Tool Server (RMT Server). Install the Resource Monitoring Tool Agent on each of your Tableau Server nodes. To install and register an Agent, download the Agent bootstrap configuration file and save it to a location that is accessible from the Resource Monitoring Tool Agent nodes.

Installation through the web interface is currently only supported for Windows Installations. If you want to install on Linux, see [Install the Agent Using Command Line](https://help.tableau.com/current/server-linux/en-gb/rmt-admin-agent-install-cli.htm).

**Note**: Beginning with version 2026.3.4, an update to the Windows installer has changed the installation workflow slightly.

## Before you install

- Download the bootstrap file. **Bootstrap files are only valid for 24 hours after downloading. You will need to regenerate the bootstrap file if the one you are using is older than 24 hours.**
- Agent registration will need to communicate both through an HTTPS endpoint and RabbitMQ to complete. Make sure both ports 443 and 5672 are open for these communications.

## Steps to download the Agent bootstrap file

Use the following steps if you have not yet downloaded the bootstrap file from the RMT Server.

1. Using the web interface (_https://<hostname>_) on the RMT Server, from the Admin menu, select Environments.
2. The bootstrap file can be downloaded directly from the environment overview tab on the home page.
    
    **Note:** If you haven't created an environment as part of the RMT Server setup, follow steps 12–15 described in the [Install the RMT Server Using Web Interface](https://help.tableau.com/current/server-linux/en-gb/rmt-admin-master-install.htm) topic.
3. Save the bootstrap configuration file to a location that is accessible from the Tableau Server nodes where you will be installing Resource Monitoring Tool Agent.

## Steps to install Agent

Installation through web interface is currently only supported for [Windows Installations](https://help.tableau.com/current/server-linux/en-gb/rmt-admin-agent-install.htm#steps-to-install-agent). If you want to install on Linux, see [Install the Agent Using Command Line](https://help.tableau.com/current/server-linux/en-gb/rmt-admin-agent-install-cli.htm).

## Who can do this

To install Resource Monitoring Tool, you must have all the following:

- Administrator permissions on the machine you are installing Resource Monitoring Tool.
- Tableau Server Administrator site role.

## Next Steps

[Resource Monitoring Tool Server Configuration](https://help.tableau.com/current/server-linux/en-gb/rmt-config-configGui.htm#post-install-config)