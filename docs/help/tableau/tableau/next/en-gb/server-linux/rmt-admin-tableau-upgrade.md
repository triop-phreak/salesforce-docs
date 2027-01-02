---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c615c559354c932e8623c4871c00f9dd62e2fae9ab6dbe2e00a4355fd40e56f
title: Upgrading Tableau
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc34dd9f9bd33ef70906572837a9fa57276707286f143fa2c5fff8531be3871b
description: Steps to follow when upgrading Tableau Server monitored by RMT.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Upgrading Tableau

When upgrading a Tableau Server installation that is monitored by Tableau Resource Monitoring Tool, there are a few additional steps that need to be followed.

## Ensure Resource Monitoring Tool supports the new Tableau version

Before upgrading Tableau, you’ll want to make sure that the version of Resource Monitoring Tool you have installed supports the version of Tableau that you are upgrading to.

The quickest way to check is to log in to the Resource Monitoring Tool web interface and navigate to the _Admin_ | _Environments_ screen. Edit the environment you are upgrading and check the _Tableau Version_ drop down for the version you are upgrading to.

## Stop Agents

Resource Monitoring Tool agents should be stopped while you upgrade Tableau Server. Follow these steps on each machine in your Tableau Server cluster:

Run the following command as the `tabrmt-master` user:

`sudo su --login tabrmt-master`

`rmtadmin stop --agent`

## Upgrade Tableau

Follow the normal process for upgrading Tableau Server. This process is outlined in [the Tableau Server documentation](https://help.tableau.com/current/server/en-gb/upgrade.htm).

## Update Tableau Version in Resource Monitoring Tool

1. Log in to the Resource Monitoring Tool web interface.
2. Go to _Admin_ | _Environments_
3. Edit the environment you upgraded.
4. Modify the _Tableau Version_ to match

## Restart Agents

After the upgrade is complete you are ready to restart the Resource Monitoring Tool agents. Follow these steps on each machine in your Tableau Server cluster:

Run the following command as the `tabrmt-master` user:

`sudo su --login tabrmt-master`

`rmtadmin restart --agent`

## Who can do this

To upgrade Resource Monitoring Tool, you must have all the following:

- Full sudo access for the user on machine you are installing Resource Monitoring Tool.
- Tableau Server Administrator site role.
- Resource Monitoring Tool Administrator account.