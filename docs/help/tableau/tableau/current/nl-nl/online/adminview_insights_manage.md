---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6d6f0de44ab0225d014be080d5b699a825c86c27fdbe914200eef207d7ba64b
title: Beheerdersinzichten beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/adminview_insights_manage.md
canonical_url: https://help.tableau.com/current/online/nl-nl/adminview_insights_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57f0bfc2f607ab608a4f3620ca8a531c21d113d9b7da2168f1b210cf8bbf8df1
description: Manage the Admin Insights project, including access, data freshness, and updates to the Starter workbook.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Beheerdersinzichten beheren

Beheerdersinzichten is een Tableau Cloud-project dat vooraf is gevuld met zorgvuldig samengestelde databronnen en een vooraf opgezette werkmap met de data van uw site. Met behulp van de resources die voor u beschikbaar zijn via het Beheerdersinzichten-project kunt u aangepaste weergaven maken om een aantal veelgestelde vragen over uw site te beantwoorden.

## Beheerdersinzichten versus Beheerweergaven

Het Beheerdersinzichten-project en de vooraf opgezette beheerweergaven (toegankelijk via de pagina Status in Tableau Cloud) zijn beide waardevolle tools voor het monitoren van de gezondheid en activiteit van uw Tableau Cloud-site. De ene tool vervangt de andere niet.

Houd rekening met het volgende om te bepalen welke tool u moet gebruiken:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Beheerdersinzichten</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Beheerweergaven</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Siteverkeer, implementatie en bereik</li><li>Gebruikersrollen en aanmeldingsactiviteiten</li><li>Publicatiegerelateerde activiteiten</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>Algemene siteactiviteit, siteprestaties en schijfruimtegebruik</li><li>Prestaties extraheren</li><li>Tableau Bridge-verkeer en extractgerelateerde activiteiten</li><li>Problemen oplossen</li></ul></td></tr></tbody></table>

## Wat is inbegrepen bij het Beheerdersinzichten-project

Het Beheerdersinzichten-project bestaat uit het volgende:

- **Beheerdersinzichten-databronnen**: TS-gebeurtenissen, TS-gebruikers, groepen, site-inhoud, laadtijden van visualisatie, opdrachtprestaties, machtigingen, abonnementen en tokens. U kunt deze databronnen gebruiken om nieuwe databronnen aan te maken als u de data wilt verrijken met aangepaste berekeningen of andere data uit uw organisatie. Zie [Beheerdersinzichten gebruiken om aangepaste weergaven te maken](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm#datasources) voor meer informatie over de databronnen.
- **Beheerdersinzichten-startpakket**: een vooraf opgezette werkmap die dashboards bevat op basis van de Beheerdersinzichten-databronnen. Deze dashboards zijn bedoeld als sjablonen waarmee u meer dashboards en weergaven kunt bouwen die dieper kunnen gaan en vragen kunnen beantwoorden die uniek zijn voor de implementatie of organisatie van uw site. Zie [De kant-en-klare werkmap verkennen](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm#dashboards) voor meer informatie over de dashboards.
- **Tableau-systeemaccount**: de databronnen in het Beheerdersinzichten-project worden bijgewerkt door het Tableau-systeemaccount. Hoewel gebeurtenissen die door dit account worden uitgevoerd niet zichtbaar zijn in de databronnen, wordt het Tableau-systeemaccount standaard vermeld als de eigenaar van Beheerdersinzichten-inhoud. Dit account bestaat om Beheerdersinzichten-data te verstrekken aan uw Beheerdersinzichten-project.

**Opmerking:** Het project Beheerdersinzichten mag niet worden verplaatst van de standaardlocatie op de pagina Verkennen. Wanneer u het project verplaatst, worden de databronupdates van Tableau stopgezet. Als u het project hebt verplaatst, maak dan een back-up van alle wijzigingen of inhoud die u hebt gepubliceerd en verwijder het Beheerdersinzichten-project om de functionaliteit te herstellen. De volgende dag wordt er een nieuw Beheerdersinzichten-project aangemaakt.

### Over nieuwheid van data

De Beheerdersinzichten-databronnen bevatten standaard maximaal 90 dagen aan data over uw site of 365 dagen met Advanced Management. Zie [Over Tableau Advanced Management in Tableau Cloud](https://help.tableau.com/current/online/nl-nl/itm_intro.htm) voor meer informatie. De databronnen kunnen dagelijks of wekelijks worden bijgewerkt. Ga om de updatefrequentie voor Beheerdersinzichten-databronnen op te geven naar Instellingen en scrol op het tabblad Algemeen naar **Updatefrequentie Beheerdersinzichten**.

Omdat het Beheerdersinzichten-startpakket op deze databronnen is gebaseerd, tonen dashboards in de werkmap altijd actuele informatie. Tableau werkt ook regelmatig de werkmap zelf bij. Zie [Updates krijgen voor het Beheerdersinzichten-startpakket](#updates) verderop in dit onderwerp voor meer informatie.

## Toegang tot Beheerdersinzichten delen

De Beheerdersinzichten-inhoud is in eerste instantie alleen zichtbaar voor sitebeheerders. Overweeg om de toegang uit te breiden naar andere sitegebruikers in uw organisatie, zodat zij unieke inzichten kunnen opbouwen, samenstellen en verkrijgen die specifiek zijn voor hun behoeften en workflows, en ze uiteindelijk hun inhoud effectiever kunnen beheren. Zie [Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm#projectpermissions) voor meer informatie over het uitbreiden van projectmachtigingen naar niet-sitebeheerders.

## Het Beheerdersinzichten-startpakket verplaatsen of hernoemen

Tableau raadt u ten zeerste aan de vooraf opgezette werkmap, het Beheerdersinzichten-startpakket, naar een ander project te verplaatsen of gewoon de naam ervan te wijzigen. Als u dit doet, zorgt u ervoor dat uw wijzigingen behouden worden en niet worden overschreven door periodieke updates die Tableau aanbrengt in de vooraf opgezette werkmap.

Zie [Updates krijgen voor het Beheerdersinzichten-startpakket](#updates) hieronder voor meer informatie.

### Updates krijgen voor het Beheerdersinzichten-startpakket

Tableau werkt het Beheerdersinzichten-startpakket periodiek bij. De updates worden automatisch toegepast op de werkmap Beheerdersinzichten-startpakket in het Beheerdersinzichten-project. De updates worden samengevat in de werkmap Releaseopmerkingen die ook beschikbaar is in het Beheerdersinzichten-project. Updates kunnen nieuwe velden of veldbeschrijvingen, nieuwe weergaven, updates van bestaande weergaven en meer omvatten.

Om er zeker van te zijn dat u de nieuwste updates voor het Beheerdersinzichten-startpakket ontvangt en dat de wijzigingen die u in de werkmap hebt aangebracht niet worden overschreven, volgt u de onderstaande stappen.

**Stap 1: voorbereiden op updates**

Om de wijzigingen die u in uw werkmap aanbrengt te behouden en te voorkomen dat deze wijzigingen door Tableau worden overschreven, raadt Tableau u aan een van de volgende taken uit te voeren:

- De werkmap naar een ander project verplaatsen
- De werkmap hernoemen

Om zowel uw wijzigingen als de nieuwste werkmapverbeteringen van Tableau te behouden, moet u een van de bovenstaande taken herhalen na elke update die Tableau doorvoert.

**Stap 2: controleren op updates**

Als onderdeel van het updateproces maakt Tableau het Beheerdersinzichten-startpakket opnieuw aan en wordt dit vervolgens toegevoegd aan uw Beheerdersinzichten-project.

Als u de werkmap hebt verplaatst of een andere naam hebt gegeven, wordt er een _nieuw_ Beheerdersinzichten-startpakket toegevoegd aan uw Beheerdersinzichten-project. U kunt de nieuwe werkmap verifiëren op basis van de wijzigingsdatum of de publicatiedatum in de revisiegeschiedenis.

**Stap 3: de revisiegeschiedenis gebruiken om wijzigingen ongedaan te maken (optioneel)**

Als u de werkmap niet kon verplaatsen of hernoemen voordat Tableau het Beheerdersinzichten-startpakket verving of als de update niet wilt doorvoeren, kunt u de revisiegeschiedenis gebruiken om de wijzigingen ongedaan te maken. Zie [Werken met inhoudsrevisies](https://help.tableau.com/current/pro/desktop/nl-nl/qs_revision_history.htm) in het onlinehulpsysteem voor Tableau-gebruikers voor meer informatie over de revisiegeschiedenis.

**Stap 4: uw wijzigingen handmatig aanbrengen of deze handmatig verplaatsen naar het nieuwste Beheerdersinzichten-startpakket**

Om ervoor te zorgen dat uw wijzigingen in dezelfde werkmap worden weergegeven als de wijzigingen die door Tableau zijn aangebracht, moet u de onderstaande procedure volgen.

1. In de nieuwste versie van de werkmap Beheerdersinzichten-startpakket kunt u een of beide van de volgende handelingen uitvoeren:
    
    - Breng de wijzigingen die u in uw versie van de werkmap hebt aangebracht handmatig aan in de nieuwste versie van de werkmap.
    - Exporteer het blad vanuit uw versie van de werkmap en sla het op in de nieuwste versie van de werkmap. Zie [Bladen tussen werkmappen exporteren en importeren](https://help.tableau.com/current/pro/desktop/nl-nl/copy_b_wkbks.htm#export-and-import-sheets-between-workbooks) in het onlinehulpsysteem voor Tableau-gebruikers voor meer informatie over het exporteren van bladen.
2. Verplaats of hernoem de nieuwste werkmap opnieuw, zodat eventuele nieuwe updates die Tableau aanbrengt in het Beheerdersinzichten-startpakket uw wijzigingen niet overschrijven.

## Tips voor het beheren van Beheerdersinzichten

Hoewel het Beheerdersinzichten-project net als elk ander project op uw site functioneert, raadt Tableau u aan het volgende in overweging te nemen bij het beheren van het project:

- **Verplaats het Beheerdersinzichten-startpakket naar een andere locatie.** Als u van plan bent updates aan te brengen in het Beheerdersinzichten-startpakket, raadt Tableau u aan om 1) de werkmap naar een ander project te verplaatsen of 2) de naam van de werkmap te wijzigen. Als u een van deze taken uitvoert, zorgt u ervoor dat uw wijzigingen behouden worden en niet worden overschreven door periodieke updates die Tableau automatisch in de werkmap aanbrengt. Zie [Updates krijgen voor het Beheerdersinzichten-startpakket](#updates) voor meer informatie.
- **Wees voorzichtig bij het verplaatsen van databronnen.** Als u een Beheerdersinzichten-databron naar buiten het Beheerdersinzichten-project verplaatst, kan Tableau deze niet vernieuwen. Ook worden de databronnen periodiek bijgewerkt door Tableau. Om ervoor te zorgen dat de databronnen worden vernieuwd en uw wijzigingen behouden worden, bewaart u de databronnen voor TS-gebeurtenissen, TS-gebruikers, groepen, site-inhoud, laadtijden van visualisatie, opdrachtprestaties, machtigingen, abonnementen en tokens in het Beheerdersinzichten-project.
- **Wijs andere gebruikers aan, inclusief gebruikers die geen sitebeheerders zijn, om toegang te krijgen tot inhoud voor het project en deze zelf te maken.** Sta een gebruiker bijvoorbeeld toe nieuwe weergaven te maken op basis van de databronnen TS-gebeurtenissen, TS-gebruikers, groepen, site-inhoud, laadtijden van visualisatie, opdrachtprestaties, machtigingen, abonnementen en tokens. Zie [Machtigingen instellen](https://help.tableau.com/current/online/nl-nl/permissions.htm#setpermissions) voor meer informatie over het wijzigen van projectmachtigingen.