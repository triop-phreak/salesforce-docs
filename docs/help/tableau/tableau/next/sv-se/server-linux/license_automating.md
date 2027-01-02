---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 912cf0ca27926dbe864ec3d54a25e0e6de3675bf523220ba9bbf647a20683d2b
title: Automatisera licensieringsuppgifter
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/license_automating.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9fdb0093f17d350a560376aa88ffc49021b490b7326ffa0c26e0383722d201b
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Hoppa till huvudinnehåll](#main-content)

# Automatisera licensieringsuppgifter

Du kan använda `[tsm licenses](https://help.tableau.com/v0.0/server-linux/sv-se/cli_licenses_tsm.htm)` för att utföra licensieringuppgifter som att aktivera eller inaktivera en Tableau Server\-produktnyckel on- eller offline och skaffa associerade filer för aktivering eller inaktivering offline.Tableau Server måste dock redan har distribuerats och konfigurerats.Du kan automatisera dessa licensieringsuppgifter med hjälp av [Tableau Services Manager-API:et](http://onlinehelp.tableau.com/v0.0/api/tsm_api/sv-se/index.htm).

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`