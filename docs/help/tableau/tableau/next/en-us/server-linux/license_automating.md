---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2db0599f334a7006d238bd18eb19614df33919d2342f03d95cde219c0b588eac
title: Automate Licensing Tasks
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/license_automating.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e76bc10bfe54044b3ce3ac82d2af37e562a5ddd7461a571f9e23f47b367c4938
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Skip to main content](#main-content)

# Automate Licensing Tasks

You can use `[tsm licenses](https://help.tableau.com/v0.0/server-linux/en-us/cli_licenses_tsm.htm)` to perform licensing tasks such as activating or deactivating a Tableau Server product key on- or off-line, and getting associated files for offline activation or deactivation. However, Tableau Server must already be deployed and configured. You can automate these licensing tasks using the [Tableau Services Manager API](http://onlinehelp.tableau.com/v0.0/api/tsm_api/en-us/index.htm).

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`