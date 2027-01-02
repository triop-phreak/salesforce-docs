---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be72d0234ea1d7493994a3cf1fa8980fba55e00da70861e42065f043c8ee4d5f
title: Tableau Server Pre-Flight Check
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/server_preflight_check.md
canonical_url: https://help.tableau.com/current/server/en-gb/server_preflight_check.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a86c74b96c029d432528a95442352fac1eebfcb569da0ce65f56315ea6a361e
description: Run the Tableau Server pre-flight check before upgrades.
---
[Skip to main content](#main-content)

# Tableau Server Pre-Flight Check

Introduced in version 2020.3.0 of Tableau Server on Windows, the pre-flight check (PFC) does basic checks of key system configurations to help avoid common installation and upgrade problems.

- Install – During installation of Tableau Server on Windows, a check of permissions on the installation directory and the data directory are done. If this check determines that permissions aren't adequate for Tableau Server to run successfully, the installation will not fail, but any errors are logged to the Administration Controller log.
- Upgrade – During upgrade of Tableau Server on Windows, when you run the `upgrade-tsm.cmd` script, checks of permissions on the installation and data directories are done, along with verification that the ports necessary for specific services are available. Any permissions issues are logged to the `app-upgrade.log` but do not block the upgrade. Port conflicts stop the upgrade process before initialisation starts, allowing you to correct the problem. Because this happens _before_ initialisation of the new version, you can continue to use your existing version while you investigate the issue, then rerun the `upgrade-tsm` script.

## tsm pre-flight check commands

Two tsm commands gives you the ability to check permissions and ports before running an upgrade, and fix any issues:

`[tsm maintenance preflight-check permissions](https://help.tableau.com/current/server/en-gb/cli_maintenance_tsm.htm#tsmmaintenance_preflight_perms)`

`[tsm maintenance preflight-check ports](https://help.tableau.com/current/server/en-gb/cli_maintenance_tsm.htm#tsmmaintenance_preflight_ports)`