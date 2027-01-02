---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b159b146c4bcade9bc7fd24340bb92f015f7a3411fa59093da0d49d3eefeb3a7
title: Uninstalling Resource Monitoring Tool
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7c020c8f23e5aa5ceca1b7a4aa8e0b6699d824d6c0bda63d4999a7532c14a85
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Uninstalling Resource Monitoring Tool

There are two primary "uninstall" scenarios Resource Monitoring Tool supports:

- **Uninstall Resource Monitoring Tool:** Resource Monitoring Tool can be uninstalled using the `remove` command which removes each Tableau Resource Monitoring Tool service from the computer from which you are running the command. It also removes data andResource Monitoring Tool user accounts and groups, but preserves configuration files, logs, and backup files, by moving them to a temporary directory under the `/opt/tableau/tabrmt/data` folder.
- **Obliterate Resource Monitoring Tool:** If you want to completely remove Resource Monitoring Tool from a computer, you can use a script provided by Tableau to remove Resource Monitoring Tool and all related files. _This removes all data as well as Resource Monitoring Tool components, so should only be done if you know you want to reset the computer to a pre-Tableau state._ You might need to do this if Technical Support recommends this step when troubleshooting an installation problem. Completely remove Resource Monitoring Tool without uninstalling any version first. The script will uninstall all existing versions found on the computer. If you have already uninstalled your existing version and now want to completely remove Tableau, you can find the script to do so in a temporary location.

## Uninstall Resource Monitoring Tool using `remove`:

- For RHEL-like distributions including CentOS:

`sudo yum remove tabrmt-master`

`sudo yum remove tabrmt-agent`

- For Ubuntu distributions:

`sudo apt remove tabrmt-master`

`sudo apt remove tabrmt-agent`

## Obliterate Resource Monitoring Tool using `tableau-rmt-obliterate` script:

If you run into issues when uninstalling using the `remove` command, you can use the obliterate script provided by Tableau to remove all of the installation files from your computer. By default, the obliterate script is located at `/opt/tableau/tabrmt/master/install-scripts/tableau-rmt-obliterate` on the RMT Server machine and `/opt/tableau/tabrmt/agent/install-scripts/tableau-rmt-obliterate` on Agent machines.

If you already attempted to uninstall Resource Monitoring Tool using the `remove` command, the obliterate script is automatically copied to: `/var/tmp/tableau-rmt-obliterate`

The information to run the script is described below:

1. As the root user, run the following command on the RMT Server machine to completely uninstall RMT Server:
    
    `/var/tmp/tableau-rmt-obliterate -m -y -y -y`
2. As the root user, run the following command on each Agent machine to completely uninstall Agents:
    
    `/var/tmp/tableau-rmt-obliterate -a -y -y -y`

You can force remove all the files, including the logs and backups, using the parameters:

`-y`

Required.

Removes Resource Monitoring Tool from this computer. Must be specified three times (`-y-y-y`) to confirm.

`-m`

Required to uninstall RMT Server.

Removes RMT Server.

`-a`

Required to uninstall Agent.

Removes Resource Monitoring Tool Agent if installed.

`-k`

Optional.

Does not copy backups to the `logs-temp` directory.

`-g`

Optional.

Does not copy logs to the logs to the `logs-temp` directory.

## Who can do this

To uninstall Resource Monitoring Tool, you must have all the following:

- Administrator permissions on the machine you are installing Resource Monitoring Tool.
- Tableau Server Administrator site role.
- Resource Monitoring Tool Administrator account.