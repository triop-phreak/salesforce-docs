---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6358126257f082d6f7f11569ff3fd0d611f006c64fbea99242c99f67e705b045
title: Hämta processtatus som XML
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/service_status_xml.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/service_status_xml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9ce424d2bd8d8f117c8c319226d43ff1b751810ab36a61801aa1b757c1d1ac3
description: Get Tableau Server process status as machine-readable XML.
---
[Hoppa till huvudinnehåll](#main-content)

# Hämta processtatus som XML

Använd följande webbadress för att få en maskinläsbar version av serverprocessens status. Det vill säga en version av statusen formaterad i XML:

http://my\_tableau\_server/admin/systeminfo.xml

Du måste vara inloggad på Tableau Server eller ha [fjärråtkomst aktiverat](https://help.tableau.com/v0.0/server/sv-se/service_remote.htm) för att se statusen på den maskinläsbara processen.

Servern returnerar en statusrapport som liknar följande:

<systeminfo xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <machines>
    <machine name="my\_tableau\_server">
    <repository worker="my\_tableau\_server:8060" status="Active" preferred="false"/>
    <dataengine worker="my\_tableau\_server:27042" status="Active"/>
    <applicationserver worker="my\_tableau\_server:8600" status="Active"/>
    <apiserver worker="my\_tableau\_server:8000" status="Active"/>
    <vizqlserver worker="my\_tableau\_server:9100" status="Active"/>
    <dataserver worker="my\_tableau\_server:9700" status="Active"/>
    <backgrounder worker="my\_tableau\_server:8250" status="Active"/>
    <gateway worker="my\_tableau\_server:80" status="Active"/>
    <searchandbrowse worker="my\_tableau\_server:11000" status="Active"/>
    <cacheserver worker="my\_tableau\_server:6379" status="Active"/>
    <filestore worker="my\_tableau\_server:9345" status="Active" pendingTransfers="0" failedTransfers="0" syncTimestamp="2015-02-27T20:30:48.564Z"/>
    <clustercontroller worker="my\_tableau\_server:12012" status="Active"/>
    <coordination worker="my\_tableau\_server:12000" status="Active"/>
    </machine>
  </machines>
  <service status="Active"/>
</systeminfo>

## Statusvärden i XML

- <process> worker – namnet på noden som kör processen och porten som processen använder.
- status – Statusen för processen på noden. Följande värden är: `Active`, `Passive`, `Unlicensed`, `Busy`, `Down`, `ReadOnly`, `ActiveSyncing`, `StatusNotAvailable`, `StatusNotAvailableSyncing`, `NotAvailable`, `DecommisionedReadOnly`, `DecomisioningReadOnly` och `DecommissionFailedReadOnly`
- pendingTransfers – En uppräkning av arbetsboken eller extrakt av datakällan som noden behöver för att bli helt synkroniserad. Dessa representerar objekt som publicerades till den här fillagringsnoden och objekt som publicerades till andra fillagringsnoder och som måste kopieras till denna nod.
- failedTransfers – En uppräkning av de arbetsböcker eller datakällor som inte överfördes till den här fillagringsnoden under det senaste automatiserade jobbet. Det automatiserade jobbet körs vanligtvis varje 15:e till 30:e minut. Det kan dock ta längre tid vid överföring av ett stort antal extrakt eller stora extrakt.
    
    Misslyckade överföringar indikerar inte nödvändigtvis ett problem med Tableau Server. Det återkommande automatiska jobbet överför vanligtvis filer som inte överfördes under föregående synkronisering. Orsaker till att filöverföringarna inte utfördes listas i loggarna.
- syncTimestamp – Tiden i UTC för det senaste automatiserade jobbet som kördes och synkroniserade filer.