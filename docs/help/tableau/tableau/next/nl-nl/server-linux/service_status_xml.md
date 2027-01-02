---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c3de690934a16b1c871146f44e56415aaf55ac2196a837ceafd0d6edbd1a5bf
title: Voortgangsstatus ophalen als XML
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/service_status_xml.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/service_status_xml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0e2deb70f9939c85ec794af5301006ed95787180eb97d94c0374eded97482c0
description: Get Tableau Server process status as machine-readable XML.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Voortgangsstatus ophalen als XML

Om een machineleesbare versie van de serverprocesstatus te verkrijgen, dat wil zeggen een versie van de status in XML-formaat, gebruikt u de volgende URL:

http://my\_tableau\_server/admin/systeminfo.xml

U moet zijn aangemeld bij Tableau Server om de status van het machineleesbare proces te kunnen bekijken, of [externe toegang hebben ingeschakeld](https://help.tableau.com/v0.0/server-linux/nl-nl/service_remote.htm).

De server retourneert een statusrapport dat er ongeveer als volgt uitziet:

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

## Statuswaarden in de XML

- <process> worker \- de naam van het knooppunt waarop het proces wordt uitgevoerd en de poort die het proces gebruikt.
- status \- de status van het proces op het knooppunt. Mogelijke waarden zijn: `Active`, `Passive`, `Unlicensed`, `Busy`, `Down`, `ReadOnly`, `ActiveSyncing`, `StatusNotAvailable`, `StatusNotAvailableSyncing`, `NotAvailable`, `DecommisionedReadOnly`, `DecomisioningReadOnly` en `DecommissionFailedReadOnly`
- pendingTransfers - een telling van de werkmap- of databron-extracten die het knooppunt nodig heeft om volledig te worden gesynchroniseerd. Dit zijn items die zijn gepubliceerd op dit bestandsopslagknooppunt en items die zijn gepubliceerd op andere bestandsopslagknooppunten en naar dit knooppunt moeten worden gekopieerd.
- failedTransfers - een telling van de werkmappen of databronnen die niet succesvol naar dit bestandsopslagknooppunt zijn overgedragen tijdens de laatste geautomatiseerde taak. De geautomatiseerde taak wordt normaal gesproken elke 15 tot 30 minuten uitgevoerd, maar kan langer duren bij het overdragen van een groot aantal extracten of grote extracten.
    
    Mislukte overdrachten duiden niet noodzakelijkerwijs op een probleem met Tableau Server. De terugkerende geautomatiseerde taak zal normaal gesproken bestanden overdragen die tijdens de vorige synchronisatie zijn mislukt. Redenen voor mislukte bestandsoverdrachten worden in de logboeken vermeld.
- syncTimestamp - de tijd in UTC van de laatste geautomatiseerde taak die is uitgevoerd en bestanden heeft gesynchroniseerd.