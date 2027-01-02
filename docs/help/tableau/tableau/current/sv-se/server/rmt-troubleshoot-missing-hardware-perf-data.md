---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca0fe1cb7691d4e5be5da6d58926146b003c9a7e1ffcbad700ddd16db97b358c
title: Felsöka data om maskinvaruprestanda som saknas
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/rmt-troubleshoot-missing-hardware-perf-data.md
canonical_url: https://help.tableau.com/current/server/sv-se/rmt-troubleshoot-missing-hardware-perf-data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c1f3501c3e0ba62b53e01e675670adcedb5d6899bbf662168922fcaa18c33f5
description: Troubleshoot missing hardware performance data in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka data om maskinvaruprestanda som saknas

I Tableau Resource Monitoring Tool syftar data om maskinvaruprestanda på statistik som rör processoranvändning (CPU), minnesanvändning, diskköer och nätverksprestanda. Den här typen av data finns oftast på följande platser:

- På instrumentpanelen **Environment Overview** i diagrammen för prestanda och Tableau-processer.
- På instrumentpanelen **Servers**.

Dessa data rapporteras i nära realtid av Resource Monitoring Tool-agentprocesserna som körs på Tableau Server-datorerna.

Om inga data visas i dessa diagram under en längre tid kan det bero på något av följande:

1. Tableau Server är inte korrekt licensierat. Det kan bero på att Advanced Management-funktioner saknas. Se till att Tableau Server har den licens som krävs. Mer information om Advanced Management finns i [Om Tableau Advanced Management på Tableau Server](https://help.tableau.com/current/server/sv-se/itm_intro.htm).
2. Anslutningsproblem mellan agent och Tableau Server. Använd stegen nedan för att felsöka och isolera problemen.

## Steg 1: Kontrollera agentens anslutningsstatus

Börja med att kontrollera att agenterna är anslutna till Resource Monitoring Tool. Agenterna skickar regelbundna pulsslagsmeddelanden till RMT Server för att rapportera anslutningsstatusen.

1. Logga in i Resource Monitoring Tool som administratör.
2. Gå till sidan **Admin** > **Environments**.
3. Klicka på länken Redigera för den miljö där prestandadata saknas.
4. Leta upp listan **Servers** och kontrollera att agenttjänsten visas med statusen **Connected** på alla servrar. Om du hovrar över statusen **Connected** så visas en tidsstämpel som anger när det senaste pulsslagsmeddelandet mottogs.

## Steg 2: Kontrollera att agenten körs

Om agenten visas med statusen **Disconnected** i Resource Monitoring Tool kan det hända att agentens Windows-tjänst inte körs.

1. Anslut till den dator som agenten körs på.
2. Kontrollera att Windows-tjänsten för Tableau Resource Monitoring Tool\-agenten körs.

## Steg 3: Kontrollera att agenten är rätt konfigurerad

Om agenten visas med statusen **Disconnected** i Resource Monitoring Tool, men tjänsten körs, så kan det hända att agenten inte kan nå meddelandekön i Resource Monitoring Tool.

1. Anslut till den dator som agenten körs på.
2. Gå till installationsmappen för agenten. Till exempel: %Program Files\\Tableau\\Tableau Resource Monitoring Tool\\agent
3. Kör kommandot _rmtadmin status_.

Kommandot _rmtadmin status_ testar agentens anslutning till meddelandekön och RMT Server i Resource Monitoring Tool.

## Steg 4: Starta om agenten

Ibland kan det hända att agenten inte skickar data om programvaruprestanda trots att agenten körs och trots att alla indikatorer visar rätt status. Det här är ett känt problem som kan bero på övergående anslutningsfel mellan agenten och meddelandekön, t.ex. när servern där meddelandekön finns startas om eller i samband med korta nätverksavbrott.

Du kan kontrollera detta genom att starta om agenten och vänta några minuter för att se om prestandadata skickas igen.

1. Anslut till den dator som agenten körs på.
2. Starta om Windows-tjänsten för Tableau Resource Monitoring Tool-agenten.
3. Kontrollera att tjänsten startas utan problem.
4. Vänta minst tio minuter och logga sedan in i Resource Monitoring Tool och gå till instrumentpanelen Servrar för att se om data om maskinvaruprestanda har tagits emot.

## Steg 5: Verifiera konfigurationen för Kör som-konto

Se till att Kör som-kontona för agenterna har konfigurerats att använda samma Kör som-konto som Tableau Server använder för att ansluta till Tableau Server och hämta prestanda- och CPU-data. Det måste vara samma konto som Tableau Server har konfigurerats med. Se till att det här kontot har behörighet att komma åt Tableau Server-loggarna.

## Steg 6: Kontakta supporten

Kontakta supporten om du har följt stegen ovan och problemet kvarstår.

Supportteamet behöver en kopia av loggfilerna från Resource Monitoring Tool från RMT Server och från var och en av agenterna som uppvisar anslutningsproblem. Mer information om hur du samlar in loggfiler och skickar dem till Tableaus kundsupport finns i [Skicka loggfiler till Tableaus kundsupport](https://help.tableau.com/current/server/sv-se/rmt-admin-logs.htm#SendingLogs).

## Vem kan göra detta?

Resource Monitoring Tool\-administratörer.