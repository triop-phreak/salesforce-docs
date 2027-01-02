---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c42ed0da194c390dac9cac71d2a1b48fb430b0bbedc0021f16d603aa7c5aac8
title: Automatisera licensieringsuppgifter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/license_automating.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87a9c6b754a72526a89c5f79bec1720b4325b9b152e8cbd65981823de334d491
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Hoppa till huvudinnehåll](#main-content)

# Automatisera licensieringsuppgifter

Du kan använda `[tsm licenses](https://help.tableau.com/current/server-linux/sv-se/cli_licenses_tsm.htm)` för att utföra licensieringuppgifter som att aktivera eller inaktivera en Tableau Server\-produktnyckel on- eller offline och skaffa associerade filer för aktivering eller inaktivering offline.Tableau Server måste dock redan har distribuerats och konfigurerats.Du kan automatisera dessa licensieringsuppgifter med hjälp av [Tableau Services Manager-API:et](http://onlinehelp.tableau.com/v0.0/api/tsm_api/sv-se/index.htm).

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`