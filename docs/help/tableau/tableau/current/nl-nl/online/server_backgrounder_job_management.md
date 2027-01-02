---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1999cb06fb5a025fce838dc96bb0d20dd98efd8bfda821835db017ad3db2de66
title: Achtergrondjobs beheren in Tableau Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/online/nl-nl/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e84219cd1c2819247c6f9269bed8194bc0bbcfd83b7493aed362db66594085ef
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Achtergrondjobs beheren in Tableau Cloud

In Tableau Cloud kunnen gebruikers plannen dat extractvernieuwingen, abonnementen of flows periodiek worden uitgevoerd. Deze geplande items worden **Taken** genoemd. Het backgrounderproces initieert unieke instanties van deze taken en voert deze op het geplande tijdstip uit. De unieke instanties van de taken die als gevolg daarvan worden gestart, worden **Jobs** genoemd. Er worden ook jobs gemaakt voor uitvoeringen die u handmatig start door **Nu uitvoeren** te selecteren in de webinterface, programmatisch via de REST API of via tabcmd-opdrachten.

Stel bijvoorbeeld dat er een taak voor extractvernieuwing wordt gemaakt die elke dag om 9.00 uur wordt uitgevoerd. Dit is een taak voor extractvernieuwing en elke dag om 9.00 uur wordt er een job aangemaakt die de Backgrounder moet uitvoeren.

Het uitvoeren van al deze jobs kan betekenen dat Backgrounder op verschillende tijdstippen van de dag veel bronnen verbruikt. Met behulp van de functie Jobbeheer kunnen sitebeheerders meer informatie krijgen over deze jobs die op hun site worden uitgevoerd. Ook kunnen ze actie ondernemen op die jobs om het gebruik van de bronnen beter te beheren.

Met de instellingen **Nu uitvoeren** op de pagina **Algemene** instellingen kunt u tevens uw bronnen beheren door gebruikers al dan niet toe te staan om jobs handmatig uit te voeren. Standaard is deze optie geselecteerd zodat gebruikers jobs handmatig kunnen uitvoeren. Deactiveer het selectievakje om te voorkomen dat gebruikers handmatig jobs uitvoeren.

U opent de pagina Jobs met informatie over jobs door naar het menu **Bestaande taken** in het linker navigatiemenu te navigeren.

**Opmerking:** Informatie over jobs kan alleen worden bekeken door sitebeheerders.

## Overzicht

In dit onderwerp wordt beschreven hoe u de informatie op de pagina Jobs kunt weergeven en er inzicht in krijgt.

Uw Tableau Cloud\-site beschikt over de mogelijkheden om aan alle analytische behoeften van uw gebruikers te voldoen. De capaciteit van een site is voldoende voor de opslag en de taken die op de site moeten worden uitgevoerd voor extracten, statistieken, abonnementen en flows. (De verouderde functie Statistieken is in februari 2024 buiten gebruik gesteld voor Tableau Cloud en in Tableau Server versie 2024.2. Zie [Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)](https://help.tableau.com/current/online/nl-nl/metrics_create.htm) voor meer informatie.) Op de pagina Jobs kunt u de taken voor uw Tableau Cloud\-site monitoren. Zie [Tableau Cloud-capaciteit](https://help.tableau.com/current/online/nl-nl/to_site_capacity.htm) voor meer informatie over de capaciteit van de site.

Bovenaan de pagina staan statistieken op hoog niveau over het aantal jobs dat de afgelopen 24 uur is **Mislukt**, **Voltooid** en **Geannuleerd**. Door het toepassen van filters worden deze waarden niet gewijzigd.

![Tabel op de pagina Jobs met job-ID's, statussen, taaktypen en uitvoeringstijden.](/tableau/current/nl-nl/online/nl-nl/Img/jobs_page.png)

Voor elke gegenereerde job ziet u een job-ID, de status van die job, de prioriteit, het type taak op basis waarvan de job is gegenereerd, de inhoud die aan de job is gekoppeld, de huidige uitvoeringstijd (als de job in uitvoering is), de huidige wachtrijtijd (als de job in de wachtrij staat), evenals de gemiddelde uitvoeringstijd en de gemiddelde wachtrijtijd.

Selecteer een naam in de kolom **Inhoud** om naar de pagina van die inhoud te gaan. Als de inhoud is verwijderd, ziet u geen naam of link in de kolom **Inhoud**.

**Opmerking:** de prioriteit voor taken en schema's kan niet worden aangepast in Tableau Cloud.

Tableau registreert historische looptijden en wachtrijtijden om de gemiddelde looptijden en wachtrijtijden te berekenen. Zowel de gemiddelde looptijden als de gemiddelde wachtrijtijden worden met behulp van de volgende formule berekend als gewogen gemiddelden: ((huidige looptijd of gemiddelde wachtrijtijd keer 4) plus de meest recente looptijd of wachtrijtijd) gedeeld door 5.

Voor meer informatie over een job en de bijbehorende taak selecteert u de job-ID om de pagina Taakdetails te openen. U kunt de Job-ID ook gebruiken om de job te zoeken in beheerweergaven.

### Taakdetails

Vanaf oktober 2026 vindt u op de pagina **Taakdetails** informatie over de taak en uitvoeringsgeschiedenis van een job van de afgelopen 30 dagen. Hiermee kunt u controleren of een taak naar behoren wordt uitgevoerd. Als er iets misgaat, kunt u achterhalen waarom een job is mislukt en wie de eigenaar is van de inhoud en kunt u patronen ontdekken zoals herhaalde fouten of langere wachtrijtijden.

U kunt de pagina **Taakdetails** op twee manieren openen vanaf de pagina Jobs:

- Selecteer een Job-ID.
- Selecteer eerst het beletselteken naast de job-ID en vervolgens **Details weergeven**.

**Opmerking:** als de aan een job gekoppelde inhoud is verwijderd, wordt er bij het selecteren van de job-ID een dialoogvenster geopend in plaats van de pagina Taakdetails.

![Een pagina Taakdetails met taakinstellingen en een tabel met de uitvoeringsgeschiedenis van de job.](/tableau/current/nl-nl/online/nl-nl/Img/task_details.png)

Bovenaan de pagina ziet u informatie over de taak:

- **Inhoud**: de inhoud die aan de taak is gekoppeld. Selecteer de naam om naar de pagina van die inhoud te gaan.
- **Inhoudseigenaar**: de gebruiker die eigenaar is van de inhoud.
- **Project**: het project dat de inhoud bevat.
- **Site**: de site die de inhoud bevat.
- **Laatste geslaagde looptijd**: de datum en tijd waarop de taak het laatst succesvol is uitgevoerd.
- **Datum en tijd van volgende uitvoering**: de datum en tijd waarop de taak volgens planning de volgende keer wordt uitgevoerd.
- **Gemiddelde looptijd**: de gemiddelde tijd die nodig is om de jobs van de taak uit te voeren, berekend als een gewogen gemiddelde van de recente jobs van de taak.
- **Gemiddelde wachtrijtijd**: de gemiddelde tijd dat de jobs van de taak in de wachtrij staan voordat ze starten, op dezelfde manier berekend als de gemiddelde looptijd.
- **Taaktype**: het soort taak, zoals een extractvernieuwing, abonnement of flow.
- **Planning**: hoe vaak de taak wordt uitgevoerd, inclusief de tijd en tijdzone.
- **Prioriteit**: de prioriteit van de taak. Lagere cijfers hebben een hogere prioriteit.
- **Creator van taak**: de gebruiker die de taak heeft gemaakt.

In de sectie **Uitvoeringsgeschiedenis van job** wordt elke job weergegeven die de taak de afgelopen 30 dagen heeft gegenereerd, met de meest recente taak eerst. Scrol omlaag om oudere jobs te laden. Voor elke job ziet u het volgende:

- **Job-ID**: het ID-nummer van de job. U kunt dit gebruiken om de job te zoeken in beheerweergaven.
- **Job-LUID**: de unieke identificatiecode van de job. U kunt deze gebruiken om naar de job te verwijzen in de REST API.
- **Status**: de status van de job, zoals Voltooid, Mislukt of Geannuleerd.
- **Details**: berichten over de job. Voor een abonnementsjob wordt bijvoorbeeld aangegeven hoeveel weergaven er zijn verzonden. Andere berichten bevatten onder meer een reden voor mislukking, een vertragingsbericht of de reden waarom de job is geannuleerd.
- **Bridge**: voor Bridge-vernieuwingsjobs ziet u hier de Bridge-pool en -client waarop de job is uitgevoerd
- **Gepland om**: de datum en tijd waarop de job volgens planning moest worden uitgevoerd.
- **Gestart op**: de datum en tijd waarop de job is gestart.
- **Voltooid op**: de datum en tijd waarop de job is voltooid.
- **Wachtrijtijd**: hoe lang de job in de wachtrij heeft gestaan voordat deze werd gestart.
- **Uitvoeringstijd**: hoe lang het duurde om de job uit te voeren.

### Taaktypen

Er zijn verschillende taaktypen:

- Extracten: dit omvat het maken van extracten, incrementele extractvernieuwingen en volledige extractvernieuwingen. Extracten kunnen volgens een planning of handmatig worden uitgevoerd met **Nu uitvoeren**.
    
    - Bridge-vernieuwing: omvat volledige en incrementele extractvernieuwingen die gebruikmaken van Cloud-planningen. Zie [Bridge-vernieuwingsjobs](#bridge) voor meer informatie.
- Abonnementen: omvat abonnementen voor werkmappen en weergaven. Abonnementen kunnen volgens een planning worden uitgevoerd of wanneer data worden vernieuwd. Zie [Een abonnement voor een weergave of werkmap maken](https://help.tableau.com/current/online/nl-nl/subscribe_user.htm) voor meer informatie.
- Flow: dit omvat geplande flows en handmatig uitgevoerde flows. Zie [Capaciteit joblooptijd](https://help.tableau.com/current/online/nl-nl/to_site_capacity.htm) voor informatie over de maximale uitvoeringstijd van flows en [Capaciteit voor gelijktijdige jobs](https://help.tableau.com/current/online/nl-nl/to_site_capacity.htm) voor capaciteitslimieten bij het uitvoeren van gelijktijdige flowjobs. Er kunnen fouten optreden als u meer flows plant dan u resourceblokken hebt. Zie het Knowledgebase-artikel [Flowjob in behandeling](https://kb.tableau.com/articles/Issue/flow-job-pending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=nl-nl) (in het Engels) voor meer informatie.
- Versleuteling: omvat het volgende:
    
    - Extractversleuteling en -ontsleuteling
    - Flowversleuteling en -ontsleuteling
    - Een nieuwe sleutel maken voor extracten en flows

### Filters

U kunt filteren om alleen bepaalde jobs weer te geven. De beschikbare filters zijn: Type jobstatus, Taaktype en Tijdsbereik. Voor het filter Tijdsbereik kunt u kiezen uit de afgelopen één tot en met 24 uur, in stappen van vier uur.

## Jobs annuleren

Jobs voor extractvernieuwing, abonnementen en flowuitvoering kunnen worden geannuleerd. U kunt slechts één job tegelijk annuleren. Het is niet mogelijk om meerdere jobs tegelijk te selecteren voor annulering.

Wanneer u een job annuleert, wordt er een e-mail met het tijdstip waarop de job is geannuleerd, de getroffen inhoud en het tijdstip waarop de job is uitgevoerd voordat deze werd geannuleerd, verzonden naar de ontvangers die u selecteert in het dialoogvenster **Job annuleren**. U kunt bovendien uw eigen notities toevoegen aan de e-mail.

Als u geen ontvangers selecteert, wordt de job geannuleerd, maar wordt er geen e-mail verzonden.

Als u een job wilt annuleren, selecteert u het beletselteken naast de Job-ID en gebruikt u het dialoogvenster om de job te annuleren:

![Knop Annuleren.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_cancel.png)

## Status

Er zijn zeven soorten jobstatussen. Als u met de muis een status aanwijst, wordt er meer relevante informatie weergegeven.

- **Voltooid:** voor deze job wordt de status **Succesvol afgerond** weergegeven en de tijd waarop de job is voltooid wordt weergegeven in de knopinfo wanneer u de status met de muis aanwijst.
    
    ![Er verschijnt een groen vinkje naast het woord 'Voltooid'.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_completed.png)
    
    ![Een bericht geeft aan dat een job succesvol is afgerond op 13 juni 2019 om 10:23 uur.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_completed_tootip.png)
- **In uitvoering:** voor deze job wordt de status **In uitvoering weergegeven**. Wanneer u met de muis de status aanwijst, wordt in de knopinfo aangegeven hoe lang de job al wordt uitgevoerd.
    
    ![Pictogram 'In uitvoering'.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_inprogress.png)
    
    ![Knopinfo die de uitvoeringstijd van de job weergeeft.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_inprogress_tooltip.png)
- **In uitvoering:** deze job is **In uitvoering**, maar **loopt achter op schema**. Tableau houdt de gemiddelde looptijden van dezelfde job bij. Als de huidige looptijd langer is dan de gemiddelde looptijd, wordt deze als achterlopend op schema beschouwd. Wanneer u met de muisaanwijzer de status aanwijst, ziet u in de knopinfo hoe veel langer dan gemiddeld de job al wordt uitgevoerd en wat de gemiddelde looptijd is.
    
    ![Het pictogram 'In uitvoering' geeft aan dat de uitvoering van de job langer duurt dan eerdere uitvoeringen.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_late.png)
    
    ![Knopinfo die de uitvoeringstijd van een lopende job weergeeft die de vorige uitvoeringstijden overschrijdt.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_late_tooltip.png)
- **In behandeling:** deze job is momenteel **In behandeling** en wacht om te worden uitgevoerd zodra er Backgrounder-capaciteit beschikbaar is. Wanneer u met de muis de status aanwijst, wordt in de knopinfo aangegeven hoe lang de job al in de wachtrij staat.
    
    ![Pictogram 'Job in wachtrij'.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_queued.png)
    
    ![Knopinfo die de wachtrijtijd weergeeft.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_queued_tooltip.png)
- **In behandeling:** de flow kan niet worden uitgevoerd omdat het aantal resourceblokken lager is dan het aantal flows dat u hebt gepland en de gelijktijdigheidslimiet van de site is bereikt.
    
    ![Pictogram 'Job in wachtrij'.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_queued.png)
    
    ![Een melding die aangeeft dat een job in de wachtrij niet kan worden uitgevoerd omdat de site de gelijktijdigheidslimiet voor extractvernieuwingen heeft bereikt.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_pending_flow.png)
- **In behandeling:** deze job is momenteel **In behandeling**, maar **loopt achter op schema**. Tableau houdt de gemiddelde wachtrijtijden van dezelfde job bij. Als de huidige wachtrijtijd langer is dan de gemiddelde wachtrijtijd, wordt de job als achterlopend op schema beschouwd. Wanneer u met de muisaanwijzer de status aanwijst, ziet u in de knopinfo hoe veel langer dan gemiddeld de job al in de wachtrij staat.
    
    ![Het pictogram 'Job in wachtrij' geeft aan dat de wachtrijtijd langer is dan bij eerdere uitvoeringen.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_queued_late.png)
    
    ![Knopinfo die de wachtrijtijd weergeeft die de vorige wachtrijtijden overschrijdt.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_queued_late_toolip.png)
- **Geannuleerd:** deze job is **Geannuleerd** door een -sitebeheerder. U ziet het tijdstip waarop de job is geannuleerd en hoe lang de job werd uitgevoerd voordat deze werd geannuleerd in de knopinfo die wordt weergegeven wanneer u met de muis de status aanwijst.
    
    ![Een geel uitroepteken en het woord Geannuleerd.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_canceled.png)
    
    ![Er is een bericht dat een job op 11 juni 2019 om 21:55 uur is geannuleerd nadat deze 29,5 minuten had gedraaid.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_canceled_tooltip.png)
- **Mislukt:** voor deze job wordt de status **Mislukt** weergegeven. U ziet het tijdstip waarop de job is mislukt, hoe lang de job werd uitgevoerd voordat deze is mislukt en de reden waarom de job is mislukt in de knopinfo die wordt weergegeven wanneer u met de muis de status aanwijst.
    
    ![Een rood uitroepteken naast het woord Mislukt.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_failed.png)
    
    ![Het bericht geeft aan dat een job op 11 juni 2019 om 04:23 uur is mislukt nadat deze 51,6 minuten had gedraaid vanwege ongeldige referenties.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_failed_tooltip.png)
- **Opgeschort:** voor deze job wordt de staat **Opgeschort** weergegeven met een pauzepictogram. Als een job vijf keer achter elkaar mislukt, wordt deze opgeschort. Opgeschorte taken zijn nog steeds beschikbaar, maar Backgrounder maakt geen jobs voor deze taken aan totdat ze door de gebruiker worden hervat.
    
    ![Pictogram Job opgeschort.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_suspended.png)
    
    ![Knopinfo waarin wordt uitgelegd dat jobs die zijn opgeschort, niet kunnen worden uitgevoerd.](/tableau/current/nl-nl/online/nl-nl/Img/backgrounder_job_suspended_details.png)

### Bridge-vernieuwingsjobs

Hoewel Bridge-vernieuwingsjobs dezelfde statussen kunnen genereren als andere jobtypen, verschillen Bridge-vernieuwingsjobs in de volgende opzichten:

- **Jobs annuleren:** Bridge-vernieuwingsjobs kunnen niet worden geannuleerd op de pagina Jobs. Zorg dus dat u de juiste time-outlimiet configureert voor Bridge-clients om misbruik van vernieuwingen te voorkomen. Zie [De Bridge client-instellingen wijzigen](https://help.tableau.com/current/online/nl-nl/to_sync_change_computer_site.htm#timeout) voor meer informatie.
- **Jobstatus 'Verzonden naar Bridge'**: Een voltooide Bridge-vernieuwingsjob betekent dat de vernieuwingsjob zonder problemen is verzonden naar een Bridge-client in de pool.
- **Taakstatus 'Voltooid'**: De vernieuwing is succesvol voltooid.
- **Taakstatus 'Mislukt'**: Als een vernieuwing om welke reden dan ook niet slaagt, verandert de status naar 'Mislukt'. De uitgever (eigenaar van de databron) wordt via een accountwaarschuwing en een e-mail op de hoogte gesteld van het mislukken. In beide waarschuwingen staan ook stappen die de uitgever kan uitvoeren om het probleem op te lossen.
- **Abonnementsjobs en Bridge-vernieuwingsjobs:** voltooide Bridge-vernieuwingsjobs kunnen geen abonnementsjobs in gang zetten. Dit komt doordat een voltooide Bridge-vernieuwingsjob alleen aangeeft of de vernieuwingsjob zonder problemen is verzonden naar een Bridge-client in de pool, en niet of de vernieuwingsjob zonder problemen is voltooid.

**Opmerkingen:**

- Vernieuwingsjobs die afkomstig zijn uit (verouderde) Bridge-schema's worden niet vastgelegd op de pagina Jobs. Raadpleeg de beheerweergave van Bridge-extracten voor informatie over het monitoren van vernieuwingsjobs voor (verouderde) Bridge-schema's. Zie [Bridge-extracten](https://help.tableau.com/current/online/nl-nl/adminview_bridge_extract.htm) voor meer informatie.
- Zie [Problemen met pooling oplossen](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm#errors) voor informatie over het oplossen van Bridge-fouten die op de pagina Jobs worden vermeld.

### Monitoringoplossingen voor Data Connect en Tableau Bridge

Er zijn verschillende monitoringoplossingen beschikbaar in Tableau Cloud waarmee u verschillende monitoringscenario's voor Data Connect en Tableau Bridge kunt beheren. Al deze oplossingen zijn standaard beschikbaar voor beheerders. Indien gewenst kunnen Beheerdersinzichten ook aan andere personen beschikbaar worden gesteld.

- De pagina Taken: controleer in realtime de status van taken die in de afgelopen 24 uur zijn uitgevoerd, zoals eerder in dit onderwerp beschreven.
- Beheerweergaven: controleer de status en prestaties van extractietaken in realtime. Met onder meer de recente werkgeschiedenis voor analyses op de langere termijn. Zie [Beheerweergaven zoeken](https://help.tableau.com/current/online/nl-nl/adminview.htm).
- Beheerdersinzichten: controleer de taakstatus en prestaties met behulp van Tableau Cloud-databronnen die in uw omgeving zijn gepubliceerd. Deze data worden dagelijks bijgewerkt en tonen historische data voor analyses op de langere termijn. Indien gewenst kan het worden gedeeld met gebruikers die geen beheerder zijn. Zie [Beheerdersinzichten gebruiken om aangepaste weergaven te maken](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm).

Voor meer informatie over het gebruik van deze tools en andere best practices voor de implementatie van Data Connect en Bridge, downloadt u het whitepaper. [Toegang tot uw privénetwerkdata met Tableau Cloud - Best practices voor Data Connect en Tableau Bridge](https://www.tableau.com/nl-nl/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide).