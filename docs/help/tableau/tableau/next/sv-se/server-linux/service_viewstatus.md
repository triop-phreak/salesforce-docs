---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce382360845455e29a649f40d2716de22a74688c4a744059de53e3716f4bc240
title: Visa serverprocesstatus
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/service_viewstatus.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/service_viewstatus.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4030cfce9592d1e46a5b26a81df8c88f0fd53f02914fadd80a3cbf643674372c
description: View Tableau Server process status using TSM CLI or web UI.
---
[Hoppa till huvudinnehåll](#main-content)

# Visa serverprocesstatus

Serverprocesstatus visas t.ex. om du kör TSM-kommandoradsgränssnittet eller vid åtkomst till TSM-webbanvändargränssnittet eller Adminsidorna på Tableau Server.

## Visa processtatus i TSM-kommandoradsgränssnittet

Kör följande kommando:

`tsm status -v`

Det här kommandot utmanar alla processer som konfigurerats på instansen och deras motsvarande status.

## Visa processtatus i webbanvändargränsnittet

Det finns två platser i Tableau Server eller Tableau Services Manager (TSM) där du som administratör kan se status på Tableau-processerna. Det går att få åtkomst till en eller båda platser, beroende på du ditt konto och servern har konfigurerats. Större delen av den processtatusinformation som visas dupliceras på båda statussidor. Det här avsnittet innehåller förklaringar för varje sida och vad som är unikt för var och en av dem.

**Obs!** Statussidorna som visas på båda platser i webbanvändargränssnittet innehåller en delmängd av det totala antalet processer som konfigurerats på angiven nod. Du måste köra kommandoradsgränssnittet `tsm status -v` för att visas alla processer.

- Statussidan för Tableau Services Manager (TSM) är tillgänglig i TSM och kan visas av TSM-administratörer. Du måste kunna logga in på TSM för om du vill se den här sidan. Mer information om TSM-inloggning finns i [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/v0.0/server-linux/sv-se/sign_in_tsm.htm).
- Statussidan för Tableau Server visas i Tableau Server-webbgränssnittet och är tillgänglig för Tableau Server-administratörer. På den här sidan visas Tableau Server-processer tillsammans med länkar till felsökningsdokument om processen inte fungerar som förväntat. Om du hovrar med muspekaren över statusindikatorn för en process visar ett verktygstips nodnamnet och den port som processen körs på. Tableau Server-statussidan visar inte TSM-processer. Information om hur du loggar in på Tableau Server som administratör finns i [Logga in till administrationsdelen av Tableau Server](https://help.tableau.com/v0.0/server-linux/sv-se/sign_in_server_admin.htm).

### TSM-statussida (Tableau Services Manager)

På TSM-statussidan visas serverprocesstatus inklusive TSM-styrenhet och licensserver. Dessa två processer visas inte på Tableau Server-statussidan.

![En tabell som visar status för processer på tre servernoder.](/tableau/next/sv-se/server-linux/sv-se/Img/statusTSM.png)

Möjliga statusindikatorer visas längst ned i tabellen:

![Ikoner för fem systemstatusar: Aktiv, Upptagen, Försämrad, Fel och Stoppad.](/tableau/next/sv-se/server-linux/sv-se/Img/statusTSM-icons.png)

### Sidan Tableau Server-status

![Serverprocesstatus.](/tableau/next/sv-se/server-linux/sv-se/Img/statusServer.png)

Möjliga statusindikatorer visas längst ned i tabellen:

![Sex olika statusmarkörer: Aktiv, Upptagen, Passiv, Olicensierad, Nere och Status ej tillgänglig.](/tableau/next/sv-se/server-linux/sv-se/Img/statusServer-icons.png)

Om Tableau Server fungerar som det ska visas de flesta processer som Aktiv, Upptagen eller Passiv (lagringsplats):

- **Aktiv** – Processen fungerar som avsett. Information om möjliga aktiva tillstånd finns i Fillagring i [Felsöka serverprocesser](https://help.tableau.com/v0.0/server-linux/sv-se/service_status_troubleshoot.htm).
- **Upptagen** – Processen bearbetar en uppgift. Mer information finns i Fillagring och lagringsplats i [Felsöka serverprocesser](https://help.tableau.com/v0.0/server-linux/sv-se/service_status_troubleshoot.htm).
- **Passiv** – Lagringsplatsen är i passivt läge eller så kan en process inte ta emot trafik. Mer information finns i avsnitten Lagringsplats samt Index- och sökserver i [Felsöka serverprocesser](https://help.tableau.com/v0.0/server-linux/sv-se/service_status_troubleshoot.htm).
- **Olicensierad** – Processen är olicensierad.
- **Nere** – Processen är nere. Konsekvenserna av detta varierar beroende på processen i fråga.
- **Status ej tillgänglig** – Tableau Server kan inte fastställa processens status.

Om ytterligare information finns visas ett meddelande under statusikonen och länkar till lämplig dokumentation:

![Filen är klar för borttagning.](/tableau/next/sv-se/server-linux/sv-se/Img/status_filestore_ready.png)

**Obs!** Tableau Server är designat för att vara självkorrigerande. Om en tjänst eller process slutar svara eller inte är aktiv försöker Tableau Server starta om den. Detta kan ta mellan 15 till 30 minuter att slutföra. På grund av detta kan det vara kontraproduktivt att omedelbart reagera på alla tjänst- eller processvarningar. Detta gäller särskilt i en installation med redundanta tjänster som kan hantera förfrågningar medan systemet startas om.

Mer information om status på felsökningsprocesser finns i [Felsöka serverprocesser](https://help.tableau.com/v0.0/server-linux/sv-se/service_status_troubleshoot.htm).

### Extern nod

En del processer går att konfigurera externt för Tableau Server. Fillagring kan till exempel konfigureras på en SAN eller NAS och lagringsplatsen kan driftsättas för AWS RDS-instanser. I dessa fall visas processerna på **Extern nod** med status **E** på Tableau Server-statussidan och på TSM-statussidan (Tableau Services Manager) visas processerna på **externa** med en bockmarkering för att indikera att processen har konfigurerats externt.

**På TSM-statussidan visas Fillagring som externt konfigurerad för Tableau Server:**

![Ett statusfönster för Tableau Server Manager med extern fillagring valt.](/tableau/next/sv-se/server-linux/sv-se/Img/tsm-status-external-file-store.png)

**På Tableau Server-statussidan visas Fillagring som externt konfigurerad för Tableau Server:**

![En tabell som visar den aktuella statusen för Tableau Server-processer.](/tableau/next/sv-se/server-linux/sv-se/Img/server-status-external-file-store.png)

## Andra artiklar i det här avsnittet