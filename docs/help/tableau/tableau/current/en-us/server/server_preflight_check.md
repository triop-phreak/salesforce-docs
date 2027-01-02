---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3cfab7333f477ba89079ac67489e4c43b0ae7b4ef7b64c8f7fbc8e15b5a8a27
title: Tableau Server Pre-Flight Check
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/server_preflight_check.md
canonical_url: https://help.tableau.com/current/server/en-us/server_preflight_check.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31d36a986cc61cac2e5c73ee176e0aaa6955a4bbf6a3340c24f4024d19a95951
description: Run the Tableau Server pre-flight check before upgrades.
---
[Skip to main content](#main-content)

# Tableau Server Pre-Flight Check

Introduced in version 2020.3.0 of Tableau Server on Windows, the pre-flight check (PFC) does basic checks of key system configurations to help avoid common installation and upgrade problems.

- Install—During installation of Tableau Server on Windows, a check of permissions on the installation directory and the data directory are done. If this check determines that permissions aren't adequate for Tableau Server to run successfully, the installation will not fail, but any errors are logged to the Administration Controller log.
- Upgrade—During upgrade of Tableau Server on Windows, when you run the `upgrade-tsm.cmd` script, checks of permissions on the installation and data directories are done, along with verification that the ports necessary for specific services are available. Any permissions issues are logged to the `app-upgrade.log` but do not block the upgrade. Port conflicts stop the upgrade process before initialization starts, allowing you to correct the problem. Because this happens _before_ initialization of the new version, you can continue to use your existing version while you investigate the issue, then rerun the `upgrade-tsm` script.

## tsm pre-flight check commands

Two tsm commands gives you the ability to check permissions and ports before running an upgrade, and fix any issues:

`[tsm maintenance preflight-check permissions](https://help.tableau.com/current/server/en-us/cli_maintenance_tsm.htm#tsmmaintenance_preflight_perms)`

`[tsm maintenance preflight-check ports](https://help.tableau.com/current/server/en-us/cli_maintenance_tsm.htm#tsmmaintenance_preflight_ports)`