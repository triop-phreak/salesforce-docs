---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0538e60ee9c72bc2ea0f624975326f1060ed27253e3e4a6001e6f169aab80c3b
title: Extern fillagring på Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_external_filestore_storage.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_external_filestore_storage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1913c49fba7bdc0216cf33e10d5d99997468d9daf353afaeda257419a44bd516
description: Overview of Tableau Server External File Store for storing extracts on a network share.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Extern fillagring på Tableau Server

Det här ämnet erbjuder en översikt över extern fillagring på Tableau Server.

Fillagring på Tableau Server lagrar extrakt och revisioner av arbetsböcker. Vanligtvis är fillagring på Tableau Server en inbyggd Tableau Server-process som installeras lokalt på Tableau Server. Från och med Tableau Server 2020.1 kan du konfigurera Tableau Server till att använda en extern lagring för att hålla fillagringen. Den externa lagringen måste vara en nätverksresurs, en dedikerad fillagring som gör det möjligt för flera användare och heterogena klientenheter att hämta data från en centraliserad disk. Detta kan vara ett Server Message Block (SMB) för Windows eller ett Network File System (NAFS) för Linux-installationer. Användare på ett lokalt nätverk (LAN) får tillgång till den delade lagringen via en standardiserad Ethernet-anslutning.

Den här nya funktionen låter Tableau Server konfigureras på två olika sätt:

- Installera fillagring lokalt, vilket innebär att fillagring installeras på Tableau Server-noderna.
- Använda en extern fillagring (från 2020.1).

## Varför använda en extern fillagring?

Att använda en extern lagring har följande viktiga fördelar jämfört med att installera fillagring lokalt:

- **Centraliserad plats:** När fillagring installeras lokalt måste data replikeras över flera fillagringsnoder. Detta förbruka i sig nätverksbandbredd. Att flytta data till en centraliserad plats eliminerar behovet av att köra fillagring på flera noder i ett Tableau-kluster och replikering mellan noderna. Detta reducerar även kraven på diskutrymme på en enskild nod och nätverkets bandbreddsanvändning då data inte replikeras över flera noder.
- **Förbättra tiden det tar att säkerhetskopiera:** Tekniker med säkerhetskopiering av ögonblicksbilder är effektiva och att använda dem med Tableau Data låter dig avsevärt minimera den tid det tar att göra en Tableau-säkerhetskopia.

## Hantera en extern fillagring

### Licenshantering

Du måste ha Advanced Management\-funktioner för Tableau Server för att kunna konfigurera extern fillagring. Läs mer i [Om Tableau Advanced Management på Tableau Server](https://help.tableau.com/current/server-linux/sv-se/itm_intro.htm). Om du inte har Advanced Management\-funktioner uppstår följande beteende:

- Om du försöker konfigurera Tableau Server med en extern fillagring under installationen visas ett felmeddelande. Du kan dock fortsätta installationen och fillagringen installeras lokalt på Tableau Server.
- Om du redan använder en extern fillagring och Advanced Management inte längre är tillgänglig för din installation uppstår följande beteende:
    - Servern slutar att fungera vid omstart.
    - Säkerhetskopiering slutar att fungera.
    - Om du inte längre har Advanced Management\-funktioner, men har en giltig licens för Tableau Server, kan du migrera den externa fillagringen till en lokal fillagring för att få igång servern igen. Se [Konfigurera om fillager](https://help.tableau.com/current/server-linux/sv-se/server_external_filestore_storage_reconfigure.htm) för mer information om hur du migrerar från en extern till en lokal lagringsplats.

### Migreringsscenarion som stöds

- Flytta fillagring som har installerats lokalt på Tableau Server till en extern hanterad lagring (nätverksansluten lagring).
- Flytta fillagring från en extern hanterad lagring till Tableau Server.

### Säkerhetskopiering och återställning

Att skapa säkerhetskopior på Tableau Server med en extern fillagring är annorlunda jämfört med hur du skapar dem när fillagringen är installerad lokalt. Se [Säkerhetskopiera och återställa med extern fillagring](https://help.tableau.com/current/server-linux/sv-se/server_external_filestore_storage_backup_restore.htm) för mer information om hur du säkerhetskopierar och återställer på Tableau Server med en extern fillagring.

### Överväganden om uppgradering

Det krävs inga speciella steg när Tableau Server uppgraderas konfigurerad med en extern fillagring. Den normala uppgraderingsprocessen kan följas.

### Överväganden om hög tillgänglighet

Tableau Server hanterar eller konfigurerar inte hög tillgänglighet för den externa fillagringen. Din hanterade lagring kan ha lösningar som har stöd för redundans och hög tillgänglighet.

## Topologi

När du konfigurerar Tableau Server med en extern fillagring upphör fillagringen att kunna köras lokalt. Sidan med serverstatus indikerar att fillagringsprocessen befinner sig på en extern nod.

När fillagringen konfigureras externt till Tableau Server, är datamotorn och fillagringen inte längre samlokaliserade. Under konfigurationen fortsätter datamotorn att installeras automatiskt med andra processer såsom beskrivs i [Tableau Server datamotor](https://help.tableau.com/current/server-linux/sv-se/data_engine2_intro.htm), förutom fillagringen. När Tableau Server är konfigurerad med en extern fillagring kommer du att kunna installera datamotorn på en separat nod utan några andra processer.

När fillagringen konfigureras externt får datamotorn åtkomst till data i fillagringen (extrakt) på lagringssystemet över nätverket. För att garantera att det övergripande systemet uppfyller dina krav finns det några saker du måste tänka på för ditt nätverk och lagringssystem. Se [Prestandaöverväganden för extern fillagring](https://help.tableau.com/current/server-linux/sv-se/server_external_filestore_performance.htm).

**Diagrammet nedan visar en sammanfattad version av Tableau Server-topologin med en extern fillagring.**

![Ett diagram över ett Tableau Server-kluster med en extern lastbalanserare, tre noder med olika serverprocesser och en extern nod för fillagring.](/tableau/current/sv-se/server-linux/sv-se/Img/tableau-server-external-filestore-topology-summary.png)

**Diagrammet nedan visar en detaljerad version av Tableau Server-topologin med en extern fillagring och alla processer installerade på varje nod.**

![Ett diagram som visar arkitekturen för en Tableau-serverdriftsättning.](/tableau/current/sv-se/server-linux/sv-se/Img/tableau-server-external-filestore-topology-detailed.png)

## Nästa

[Installera Tableau Server med extern fillagring](https://help.tableau.com/current/server-linux/sv-se/server_external_filestore_storage_new_install.htm)

## Andra artiklar i det här avsnittet