---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3aa046fd7f4d73d42dbabdfd1d6b87c10b545497e0052bb7df455719d9386ff9
title: Krav för distribuerade installationer
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/distrib_requ.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/distrib_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a636d4199b39763271487236b64aef22eef068627c385c8da29a8101daf5f5a1
description: Review hardware, software, and networking requirements for a multi-node Tableau Server cluster.
---
[Hoppa till huvudinnehåll](#main-content)

# Krav för distribuerade installationer

Innan du börjar konfigurera ett Tableau Server-kluster ska du se till att du uppfyller följande krav.

## Maskinvara

Även om datorerna du använder i ett kluster måste uppfylla de krav som beskrivs i [Innan du installerar …](https://help.tableau.com/v0.0/server-linux/sv-se/requ.htm) måste de inte vara identiska.

## Maskinvaruriktlinjer för hög tillgänglighet

Här är några riktlinjer för de system du använder för [reservomkoppling och hög tillgänglighet](https://help.tableau.com/v0.0/server-linux/sv-se/distrib_ha.htm):

- **Reservomkoppling – tre datorer**: För att konfigurera ett kluster som tillhandahåller stöd för reservomkoppling för fillagring och lagringsplats behöver du minst tre datorer eller virtuella datorer: en för den första Tableau Server-noden och två för ytterligare noder.
- **Flera gateways – tre datorer och en belastningsutjämnare**: Om du lägger till flera gateway-processer till Tableau Server\-installationen och använder en belastningsutjämnare för att automatiskt distribuera förfrågningar till dessa gateways, ökas tillförlitligheten hos Tableau ytterligare. För att konfigurera ett kluster som tillhandahåller stöd för reservomkoppling och flera gateways måste du lägga till en belastningsutjämnare till ditt trenodskluster.
- **Stöd för reservomkoppling och flera gateways – tre datorer och en belastningsutjämnare**: För att konfigurera ett kluster som tillhandahåller ovanstående plus stöd för flera gateways behöver du minst tre datorer eller virtuella datorer samt en belastningsutjämnare.
- **Hög tillgänglighet – tre datorer och en belastningsutjämnare**: För att konfigurera för hög tillgänglighet behöver du resurser som beskrivs ovan.
- **Inledande datorer**: Om du konfigurerar för hög tillgänglighet kan den första Tableau Server-noden köra några få Tableau Server-processer eller inga alls. Därför behöver inte den dator som fungerar som den första noden lika många kärnor som de datorer som kör de ytterligare noderna. Du kommer dock att behöva tillräckligt med diskutrymme för säkerhetskopiering, eftersom den inledande datorn används under säkerhetskopiering och återställning. Utöver det utrymme som krävs för säkerhetskopiering behöver du tillfälligt diskutrymme. Mer information om krav på diskutrymme finns i [Användning av diskutrymme för säkerhetskopiering och återställning](https://help.tableau.com/v0.0/server-linux/sv-se/db.htm#backupDiskSpace).

## Programvarukrav för en server med flera noder

- Alla noder i en multinod-installation måste köra samma version av Tableau Server.
- Alla noder i ett multinodkluster måste ha samma typ av operativsystem och samma huvudversion av det operativsystemet. Till exempel alla RHEL 9-noder.
    
    Du kan inte installera en instans av Tableau Server med flera noder på en kombination av Linux- och Windows-noder.

## Installationsplats

Ha följande krav och begränsningar i åtanke:

- Platsen där installationen och data finns för Tableau Server måste vara desamma på alla noder i ett kluster.
- Du kan ange en icke-standardiserad installationsplats på RHEL-liknande driftsättningar, men platsen kan inte ändras på Ubuntu. Se [Installationskatalog](https://help.tableau.com/v0.0/server-linux/sv-se/requ.htm#InstallDir) för mer information.
- När du initierar Tableau kan du ange en icke-standardplats för datakatalogen. Se [Datakatalog](https://help.tableau.com/v0.0/server-linux/sv-se/requ.htm#Data) för mer information.

## Närverk och portar

- **Portar**: Precis som i vilket annat distribuerat system som helst måste de datorer eller virtuella datorer du använder kunna kommunicera med varandra. Mer information om hur Tableau Services Manager hanterar portmappning finns i [Tableau Services Manager-portar](https://help.tableau.com/v0.0/server-linux/sv-se/ports.htm).
- **Fördröjning**: Nätverksfördröjning mellan servernoder kan ha en inverkan på Tableau Servers prestanda. Tänk på att det kan uppstå fördröjningar, särskilt om du stöter på problem med prestanda. Du kan minska nätverksfördröjningarna genom att till exempel placera gateways och datakällor i närheten av Tableau Server.
- **Statiska IP-adresser**: Alla datorer som kör Tableau Server måste ha en statisk IP-adress, oavsett om det är en installation med en enda server eller om det är en dator som är del av ett kluster
- **Synlig**: Alla noder i klustret måste vara synliga från andra noddatorer som använder DNS eller en lokal värd.
- **Tidszon och tid**: Alla noder i klustret måste vara i samma tidszon, med systemklockorna synkroniserade. Det kan hända att detta sker automatiskt. Om alla noderna är i Active Directory-domänen hanterar oftast domänkontrollanten detta. Om du är osäker på om klustret uppfyller detta krav kontaktar du interna IT-experter.

## Bästa praxis

Här är några saker att tänka på innan du börjar installera och konfigurera:

- **IP-adresser eller datornamn**: Som nämnts ovan måste alla datorer i klustret använda en statisk IP-adress.
- **Säkerhetskopiering**: Bästa praxis är att skapa en säkerhetskopia innan du gör några betydande systemändringar. Stegen förklaras i [Säkerhetskopiera Tableau Server-data](https://help.tableau.com/v0.0/server-linux/sv-se/db_backup.htm).

## SSL

Om du planerar att konfigurera SSL för ett högst tillgängligt Tableau Server-kluster med flera gateways och en belastningsutjämnare ([läs mer](https://help.tableau.com/v0.0/server-linux/sv-se/distrib_ha.htm)) ska du kontrollera att det SSL-certifikat du använder har utfärdats för belastningsutjämnarens värdnamn. Mer information finns i [Konfigurera SSL för extern HTTP-trafik till och från Tableau Server](https://help.tableau.com/v0.0/server-linux/sv-se/ssl_config.htm).