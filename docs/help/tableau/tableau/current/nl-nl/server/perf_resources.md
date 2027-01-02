---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: adde1be6a11317dc0cf1bc5a7810e83ebf104ee64da240168269082bd7bdc81e
title: Prestatiebewakingstools
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/perf_resources.md
canonical_url: https://help.tableau.com/current/server/nl-nl/perf_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40f1230b69551c7bb679f3ecc65fa3f7fad963ed5909b796cb8872e77672cdde
description: Overview of external tools for monitoring and tuning Tableau Server performance.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Prestatiebewakingstools

In dit onderwerp worden externe resources beschreven die u kunt gebruiken om de prestaties te bewaken en af te stemmen.

Tableau Server bevat diverse tools waarmee u de prestaties en status van uw server kunt bewaken. Zie [Overzicht van prestatiebewaking](https://help.tableau.com/current/server/nl-nl/perf_monitor.htm) voor meer informatie over deze tools.

**Vrijwaring**: Dit onderwerp bevat informatie over producten van derden en door de community ondersteunde producten. Hoewel we er alles aan doen om verwijzingen naar inhoud van derden en de community accuraat te houden, kan de informatie die we hier verstrekken zonder voorafgaande kennisgeving veranderen. Voor de meest actuele informatie kunt u de documentatie raadplegen van de hier genoemde producten. Zie [Ondersteuningsniveaus voor IT- en ontwikkelaarstools](https://www.tableau.com/nl-nl/support-levels-it-and-developer-tools) voor meer informatie over door de community ondersteunde tools.

- [TabJolt](https://github.com/tableau/tabjolt). Een tool voor belasting- en prestatietests waarmee u inzicht krijgt in de schaalbaarheid van Tableau Server met uw werklasten in uw omgeving. Zo kunt u uw schaalbaarheids- en capaciteitsbehoeften bepalen. Hier zijn enkele belangrijke gebruikscases voor het gebruik van TabJolt:
    
    - Om een basislijn voor serverprestaties vast te stellen en implementaties te testen voordat ze naar productieomgevingen worden doorgestuurd.
    - Om in een nieuwe Tableau Server inzicht te krijgen in hoe de nieuwe server schaalbaar is in uw omgeving, met name wat betreft uw hardware en werklast.
    - Om te weten hoe de nieuwe versie in uw omgeving schaalbaar is voordat u een upgrade uitvoert.
    - Om de beste serverconfiguratie te vinden, gebaseerd op uw hardware, werkmappen en omgevingen.
- [Replayer](https://community.tableau.com/s/question/0D54T00000CWd7cSAD/replayer). Een tool waarmee u op logboeken gebaseerd verkeer van echte gebruikers van een Tableau Server kunt afspelen tegen een andere server of configuratie. Het speelt Tableau Server-sessies voor één of meerdere gebruikers opnieuw af. Replayer kan bijvoorbeeld op de volgende manieren worden gebruikt:
    
    - Speel specifieke Tableau Server-sessies af en filter de sessie op basis van starttijd of RequestID.
    - U kunt het gebruiken om belastingomstandigheden te simuleren, zodat u kunt testen hoe u uw Tableau Server-installaties kunt schalen en in evenwicht kunt brengen.
    - Voer regressietests uit door end-to-end gebruikersscenario's voor Tableau Server-upgrades uit te voeren en te vergelijken.
    - Registreer en rapporteer HTTP-uitzonderingen die optreden tijdens een sessie van één gebruiker.
    - Speel een defect opnieuw af, zodat u het probleem kunt oplossen en kunt controleren of het is opgelost.
- [Scout](https://community.tableau.com/s/question/0D54T00000G54CP/getting-started-scout). Een verkennende tool die prestatiestatistieken vastlegt in alle werkmappen op zowel Tableau Desktop als Tableau Server. Scout kan op de volgende manieren worden gebruikt:
    
    - Vind langzame werkmappen op Server.
    - Valideer prestatieverbeteringen of -regressies nadat u wijzigingen in de serverconfiguratie of topologie hebt aangebracht.
    - Controleer of werkmappen en dashboards correct worden geladen na de upgrade naar de nieuwe Tableau Server.
    - Controleer of werkmappen nog steeds goed werken nadat u de databron hebt gewijzigd.
- [TabMon](https://github.com/tableau/TabMon). Een monitoringtool die de Windows-prestatiemeter en Java Management Extensions gebruikt om prestatiedata over Tableau Server te registreren in een PostGreSQL-database.
- [Microsoft System Center](https://www.microsoft.com/nl-nl/cloud-platform/system-center-2012-r2). Een set serverbeheerproducten voor bewaking, configuratie, automatisering en meer.
- [Sitescope](https://software.microfocus.com/nl-nl/products/sitescope-application-monitoring/overview). Een agentless applicatiebewakingstool.
- [Zabbix](http://www.zabbix.com/). Een open-source, realtime monitoringtool.
- [Splunk](http://www.splunk.com/). Een tool voor het bewaken en analyseren van machinedata, inclusief logboeken.
- [Graylog](https://www.graylog.org/). Een open-source tool voor logboekbeheer.