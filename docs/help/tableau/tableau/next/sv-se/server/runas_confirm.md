---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 059240ab7c3069322e9a55ec27191f1a7167c633746163b5afb1976522a7b130
title: Inställningar som krävs för Kör som tjänst-konto
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/runas_confirm.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/runas_confirm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1f54acd8dd216e2d5fb1f1cbc16a87caa812e4424c7d3cd6f15bb02acecda25
description: Understand the required settings and permissions for the Run As service account.
---
[Hoppa till huvudinnehåll](#main-content)

# Inställningar som krävs för Kör som tjänst-konto

Kör som tjänst-kontot kräver behörigheter som låter det ändra filer och registerinställningar. Eftersom Kör som tjänst-kontot används som säkerhetskontext för Tableau Server Application Manager-tjänsten (tabsvc) måste kontot även ha behörighet att logga in som en tjänst.

Dessa behörigheter anges automatiskt när du uppdaterar Kör som tjänst-kontot i Tableau Server-konfigurationen som det beskrivs i ämnet [Ändra Kör som tjänst-konto](https://help.tableau.com/v0.0/server/sv-se/runas_acct.htm).

Om du har ändrat Kör som tjänst-kontot rekommenderar vi att du drar tillbaka tillstånd för det föregående kontot. Läs mer i [Återkalla behörigheter för Kör som tjänst-konto](https://help.tableau.com/v0.0/server/sv-se/runas_change.htm).

Kontot du använder kör som tjänst-kontot ska inte vara medlem i kontot Lokala administratörer eller Domänadministratörer. Istället rekommenderar vi att du använder ett domänbaserat användarkonto som inte är administratör för kör som tjänst-kontot. Att använda ett domänkonto som inte är medlem i dessa administratörsgrupper är en god säkerhetspraxis och kan hjälpa till att undvika åtkomst till vissa datakällor och kataloger. Se [Skapa Kör som servicekonto](https://help.tableau.com/v0.0/server/sv-se/runas_acct.htm#best) för mer information på bästa praxis när du skapar ett Kör som tjänst-konto.

Om du nyligen ändrat Kör som tjänst-kontot eller får behörighetsfel kan du använda det här avsnittet för att bekräfta att Tableau Server uppfyller de behörighetskrav som anges här. Om du kör en distribuerad installation måste alla kontobehörigheter för Kör som tjänsten vara samma för alla noder.

**Obs!** Dölj inte filer som skapas av Tableau Server\-installationsprogrammet.

## Andra artiklar i det här avsnittet