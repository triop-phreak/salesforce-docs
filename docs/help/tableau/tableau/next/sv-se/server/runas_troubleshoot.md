---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 236f5dc7bbd476dd4c3d9a780408ea02951431561918b52746b7602edc3928f6
title: Felsök Kör som användare
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bdfcfb50e3cd4f2cb79c16a2bee6ee53d888a96f8bd91debad3faf63dff184d
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsök Kör som användare

Såsom vi har pratat om i avsnittet, [Kör som tjänst-konto](https://help.tableau.com/v0.0/server/sv-se/runas.htm), kräver Tableau Server administrativ åtkomst till den dator det är installerat på. När du uppdaterar kör som tjänst-kontot konfigurera därför en bakgrundsprocess behörigheter på Tableau-datorn för det kontot. I vissa komplexa driftsättningsscenarier kan du dock behöva verifiera eller manuellt konfigurera behörigheterna för Kör som tjänst-kontot på den lokala Tableau Server-datorn. Använd det här avsnittet för att verifiera hur behörigheter är konfigurerade på de datorer som kör Tableau Server i din driftsättning. Det här avsnittet innehåller även procedurer som beskriver hur du konfigurerar behörigheter och säkerhetspolicyer för kör som tjänst-kontot.

## Andra artiklar i det här avsnittet