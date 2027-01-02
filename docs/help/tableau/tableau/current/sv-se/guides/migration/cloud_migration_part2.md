---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da8267d09156f2c58af77f535b55d33cdeca09c333ae95dfc4e215155388dddc
title: Skapa och konfigurera en Tableau Cloud-plats
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/guides/migration/cloud_migration_part2.md
canonical_url: https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63c8479d5fc882280ccf1d5690d15f5ad3d6dded5a976a8f9a2d3b4a6f9c3a17
description: Du är i Guide till manuell migrering för Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa och konfigurera en Tableau Cloud-plats

Du är i [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm). I den här guiden beskrivs hur du migrerar Tableau Server-distributioner med färre än 100 användare manuellt till Tableau Cloud.

Migreringsprocessen, som beskrivs i den här guiden, börjar med ett samarbete med den kontoansvarige för att föra över dina Tableau-licenser från Server till Cloud. Du är även välkommen att använda en [provversion av Tableau Cloud](https://www.tableau.com/sv-se/products/trial) när som helst för att testa Tableau Cloud innan migreringen.

## Steg 1: Arbeta med en Tableau-kontoansvarig för att föra över licensiering

Det första steget i migreringen är att arbeta med kontoansvarige för att för över licensieringen från Server till Cloud. När detta har utförts erbjuds 60 dagars åtkomst till båda produkterna. De flesta kunder med 100 användare eller färre slutför migreringen inom en vecka. Det bör därför finnas gott om tid att använda båda produkterna under migreringen. Arbeta med din kontoansvarige om det krävs mer tid.

## Steg 2: Skapa ytterligare Tableau Cloud-platser

Om du har skapat flera platser i Tableau Server kanske du vill skapa motsvarande platser i Tableau Cloud med hjälp av [Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_intro.htm). Som molnadministratör kan du [lägga till platser](https://help.tableau.com/current/online/sv-se/cloud_manager_sites.htm) för att separera innehållsmiljöer, hantera användare och licenser samt kontrollera behörigheter. Antalet Tableau Cloud-platser som du kan skapa beror på vilken Tableau-version du har köpt.

När du har skapat ytterligare platser fortsätter du med de återstående stegen i det här ämnet för varje plats.

## Steg 3: Ange en autentiseringsmetod

Den standardiserade autentiseringsmetoden är Användarnamn och Lösenord (TableauID). Flerfaktorsautentisering krävs för TableauID-användare och garanterar säker åtkomst till Tableau Cloud. Vi har även stöd för många branschstandarder med enkel inloggning. Se [Autentisering](https://help.tableau.com/current/online/sv-se/security_auth.htm) för mer information och för att avgöra vilken autentiseringsmetod som kan fungera bäst din organisation.

## Steg 4: Bekanta dig med platsen

Gå igenom [platsinställningarna](https://help.tableau.com/current/online/sv-se/sites_add.htm) och se till att de är konfigurerade för din organisations behov.

## Steg 5: Konfigurera dataanslutningar

Metoden som används av Tableau Cloud för att ansluta till data varierar beroende på var data lagras. Varje metod kan kräva olika förberedelser och beskrivs nedan. Kontakta kontoansvarig om du inte är säker på vilket alternativ som är rätt för dig.

### Offentligt tillgängliga molndata

Offentligt tillgängliga molndata inkluderar till exempel Google Drive, Dropbox, OneDrive och Snowflake.

Om anslutningen är en databas kan du behöva aktivera Tableau Cloud för att fråga den. Mer information om hur du aktiverar anslutningar finns i [Auktorisera åtkomst till molndata som har publicerats till Tableau Cloud](https://help.tableau.com/current/pro/desktop/sv-se/publish_tableau_online_ip_authorization.htm).

För platta filer såsom Excel- och .csv-filer rekommenderar vi att du sparar dessa i en molnlagring såsom Google Drive, Dropbox eller OneDrive. Du kan sedan aktivera direktanslutningar till data från Tableau Cloud. Om detta inte är ett alternativ måste Tableau Bridge konfigureras för att upprätthålla anslutningar till platta filer har som sparats lokalt.

### Lokala filer eller privata molndata

Lokala filer, privata molndata och lokala data kan till exempel vara SQL Server, Oracle eller lokala Excel-filer.

Om krav finns på privata data måste du installera och konfigurera [Tableau Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_install.htm). Tableau Bridge erbjuder säker kommunikation mellan Tableau Cloud och data bakom brandväggar. Installera Bridge bakom brandväggen på en separat dator som har tillgång till data. Se [Om Bridge-klienten](https://help.tableau.com/current/online/sv-se/to_bridge_client.htm).

Valfritt: För lokala filer (Excel, CSV, etc) kan de sparas på en molnlagring såsom Google Drive, Dropbox, Onebox, istället för att använda Tableau Bridge.

## Arbetsflöde för migrering

Den här guiden är ordnad i en stegvis process för migreringen till Tableau Cloud:

1. [Planera migreringen](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part1.htm)
2. **Du är här:** Skapa och konfigurera Tableau Cloud-plats 00
3. [Migrera virtuella anslutningar](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2-5.htm)
4. [Migrera datakällor, arbetsböcker och Prep-flöden till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part3.htm)
5. [Återskapa uppdateringsscheman för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part4.htm)
6. [Konfigurera behörighet och innehållsåtkomst för migrerade användare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part5.htm)
7. [Lägg till återstående användare till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part6.htm)
8. [Checklista för migrering av slutanvändare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part7.htm)