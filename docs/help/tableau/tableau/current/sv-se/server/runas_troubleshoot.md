---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8563c5f2e4cbd44bc5e7eeb59b9429c3d590eb123ed6db84a4f8fcadf5bbc12d
title: Felsök Kör som användare
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/sv-se/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51d207b1c86a688637dd08b6733c6680e023973dcb3fb41a823f91ed5e7b6fd1
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsök Kör som användare

Såsom vi har pratat om i avsnittet, [Kör som tjänst-konto](https://help.tableau.com/current/server/sv-se/runas.htm), kräver Tableau Server administrativ åtkomst till den dator det är installerat på. När du uppdaterar kör som tjänst-kontot konfigurera därför en bakgrundsprocess behörigheter på Tableau-datorn för det kontot. I vissa komplexa driftsättningsscenarier kan du dock behöva verifiera eller manuellt konfigurera behörigheterna för Kör som tjänst-kontot på den lokala Tableau Server-datorn. Använd det här avsnittet för att verifiera hur behörigheter är konfigurerade på de datorer som kör Tableau Server i din driftsättning. Det här avsnittet innehåller även procedurer som beskriver hur du konfigurerar behörigheter och säkerhetspolicyer för kör som tjänst-kontot.

## Andra artiklar i det här avsnittet