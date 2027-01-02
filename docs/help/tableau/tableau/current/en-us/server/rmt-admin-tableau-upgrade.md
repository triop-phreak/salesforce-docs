---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aaff84699e5580c051731961d26077d3d997a4bc4dc57f326d3301dae6fe49de
title: Upgrading Tableau
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server/en-us/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5eb5df7b0d26150e342db6edf5ffcf3d9a0839a162be39e896003e83e42b59a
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

1. Click _Start_, click in the search box, type `services.msc`, and then press ENTER.
2. Find Tableau Resource Monitoring Tool Agent service and right-click on it.
3. Click _Stop_ in the context menu.

## Upgrade Tableau

Follow the normal process for upgrading Tableau Server. This process is outlined in [the Tableau Server documentation](https://help.tableau.com/current/server/en-us/upgrade.htm).

## Update Tableau Version in Resource Monitoring Tool

1. Log in to the Resource Monitoring Tool web interface.
2. Go to _Admin_ | _Environments_
3. Edit the environment you upgraded.
4. Modify the _Tableau Version_ to match

## Restart Agents

After the upgrade is complete you are ready to restart the Resource Monitoring Tool agents. Follow these steps on each machine in your Tableau Server cluster:

1. Click _Start_, click in the search box, type `services.msc`, and then press ENTER.
2. Find Tableau Resource Monitoring Tool Agent service and right-click on it.
3. Click _Start_ in the context menu.

## Who can do this

To upgrade Resource Monitoring Tool, you must have all the following:

- Administrator permissions on the machine you are installing Resource Monitoring Tool.
- Tableau Server Administrator site role.
- Resource Monitoring Tool Administrator account.