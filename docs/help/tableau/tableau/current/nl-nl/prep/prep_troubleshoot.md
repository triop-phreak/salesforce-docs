---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4ca20169db978538d323f767658b8581248b7f897a2bbff926b58e25f7c7ca5
title: Problemen in Tableau Prep Builder oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_troubleshoot.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8036ca569d6676438ebf13f2163012cc173c072b507f0b695e6d1a4d5a7488aa
description: Troubleshoot Tableau Prep Builder issues and collect logs and crash dumps.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen in Tableau Prep Builder oplossen

In dit artikel worden de problemen beschreven die u kunt tegenkomen bij het gebruik van Tableau Prep Builder. Ook worden suggesties voor het oplossen van deze problemen gegeven.

Wanneer u problemen met uw flow oplost, of u nu zelf fouten oplost of contact opneemt met de ondersteuning, moet u doorgaans de crashdump- en logboekbestanden verzamelen voor analyse en de stappen documenteren die nodig zijn om de fout te reproduceren. De beste manier om de ontwikkelaar of het ondersteuningsteam te helpen bij het vaststellen van het probleem is door de exacte stappen op te geven die u hebt uitgevoerd voordat de fout optrad en het flowbestand te verschaffen.

## Logboek- en crashdumpbestanden verzamelen

De Tableau Prep-logboekbestanden zijn opgeslagen in de map Mijn Tableau Prep-opslagplaats. Dit is de standaardlocatie:

**Windows**: `C:\Users\<username>\Documents\My Tableau Prep Repository\Logs`.

**MacOS**: `/users/<username>/Documents/My Tableau Prep Repository/Logs`

U dient alle logboekbestanden te verzamelen om het probleem goed te kunnen diagnosticeren. Als u Tableau Prep Builder gebruikt, hebt u alles in de map Mijn Tableau Prep-opslagplaats/Logboekbestanden nodig. Als u Tableau Prep uitvoert vanaf de opdrachtregel, voeg dan de logboekbestanden toe vanaf Mijn Tableau Prep-opslagplaats/Opdrachtregelopslagplaats/Logboeken.

In de volgende tabel worden de verschillende logboekbestanden beschreven die worden gegenereerd.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Naam logboekbestand</th><th>Proces dat het logboekbestand genereert</th><th>Beschrijving</th></tr><tr><td>app.log</td><td>Tableau Prep.exe</td><td>Logboekbestand van de gebruikersinterface. Dit wordt geproduceerd door de JavaScript-code die in het Electron-proces wordt uitgevoerd.</td></tr><tr><td>backendProcessManager.log</td><td>Tableau Prep.exe</td><td>Dit wordt geproduceerd door de JavaScript-code die het Java-proces opstart en monitort.</td></tr><tr><td><p>preprestapi.log</p></td><td><p>Java.exe</p></td><td><p>Dit is het logboekbestand dat door de Java-code wordt geproduceerd. Hier vindt u logboekvermeldingen met betrekking tot het gebruik van de REST API, compilatie, cachebeheer en het opstarten en afsluiten van het tabminerva-proces (voorheen prepservice).</p></td></tr><tr><td>log.txt</td><td><p>prepservice.exe</p><p>tabminerva.exe</p></td><td><p>Dit is het logboekbestand dat door de C++-code wordt geproduceerd.</p><p>Dit logboekbestand bevat alle interactie met de gedeelde Tableau-technologiestack, zoals verbindingen met databases, query's, uitvoering, externe cachegeheugens, querypipeline, protocollen en meer.</p></td></tr><tr><td>tdeserver.txt</td><td>tdeserver64.exe</td><td><p>Dit is het logboekbestand dat door de oude Tableau-data-engine is gemaakt. Tableau Prep maakt nog steeds gebruik van Tableau-data-engine.</p></td></tr><tr><td>tabprotosrv.txt</td><td>tabprotosrv.exe</td><td><p>Het logboekbestand voor de protocolserver. Alle activiteiten waarvoor u een gehost databasestuurprogramma gebruikt, resulteren in logboekregels in dit bestand.</p></td></tr><tr><td>hyperd.log</td><td>hyperd.exe</td><td><p>Het hyperlogboekbestand. Hier vindt u query's en fouten met betrekking tot query's.</p></td></tr></tbody></table>

### Vastleggen van query's inschakelen

Vanaf Tableau Prep Builder versie 2026.2 kunt u de instelling Vastleggen van query's inschakelen in het menu Help > Instellingen en prestaties inschakelen zonder dat u de toepassing opnieuw moet opstarten. Wanneer deze instelling is ingeschakeld, wordt er voor elke query die Tableau Prep Builder uitvoert een XML-querybestand gegenereerd. Dit kan handig zijn bij het diagnosticeren van problemen met uw flow. De logboekbestanden worden gegenereerd en opgeslagen in de map Query.

![Help-menu in Tableau Prep met de opties in het menu Instellingen en prestaties.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_enable_query_logging.png)

U vindt deze querylogbestanden in de volgende directory's:

**Windows**: `C:\Users\<username>\Documents\My Tableau Prep Repository\Query`

**MacOS**: `/users/<username>/Documents/My Tableau Prep Repository/Query`

### LogShark uitvoeren

LogShark is een gratis opensource-opdrachtregelprogramma waarmee u informatie uit Prep-logboekbestanden kunt extraheren om problemen op te lossen en inzicht te krijgen in fouten en gebruik. Met de plugin `Prep.twbx` van LogShark kunt u werkmappen genereren met een fout- en flowdashboard waarmee u Prep-problemen kunt analyseren en visualiseren.

Zie [Uw computer instellen voor LogShark](https://tableau.github.io/Logshark/docs/logshark_prefunc) (in het Engels) voor informatie over het installeren en uitvoeren van LogShark.

### Crashdumpbestanden maken

Naast de logboekbestanden is het ook verstandig om crashdumpbestanden te verzamelen. Hier vindt u wellicht zaken die niet in de logboekbestanden staan en kunnen helpen bij het oplossen van problemen met het opstarten van de toepassing, met uitzonderingen of met het uitvoeren van query's op .hyper.

Het is nuttig om crashdumpbestanden te maken voor de volgende processen.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Proces</th><th>Beschrijving</th></tr><tr><td>tabminerva.exe (voorheen prepservice.exe)</td><td>Dit is het systeemeigen proces dat de rest van de Tableau Prep-bedrijfslogica host. Het is ook het proces dat de gedeelde systeemeigen Tableau-technologie bevat, zoals databaseconnectors.</td></tr><tr><td>hyperd.exe</td><td>Dit is het hyperdatabaseproces. Elke keer dat een query mislukt. Crashdumps van hyper kunnen handig zijn wanneer er een fout optreedt, omdat veel Tableau Prep-activiteiten te maken hebben met query's naar hyper.</td></tr></tbody></table>

Ga als volgt te werk om crashdumpbestanden te maken, afhankelijk van uw besturingssysteem.

#### Windows

1. Open Taakbeheer.
2. Klik met de rechtermuisknop op de kolomkop en selecteer Procesnaam en Opdrachtregel. Dan worden de verschillende processen weergegeven en kunt u het proces selecteren dat u wilt gebruiken om een crashdumpbestand te maken.
3. Klik met de rechtermuisknop op het proces tabminerva.exe (voorheen prepservice.exe).
4. Selecteer Dumpbestand maken.
    
    Er verschijnt een dialoogvenster waarin de locatie van het crashdumpbestand in uw systeem wordt weergegeven.

#### MacOS

Op MacOS zijn er twee soorten diagnostische bestanden die handig zijn voor het oplossen van problemen met Tableau Prep:

- Crashrapport: registreert de aanroepstack op het moment van de crash, vergelijkbaar met een stacktrace.
- Kernbestand: een volledige momentopname van het geheugen van het proces op het moment van beëindiging.

In beide gevallen moet het Tableau Prep-proces worden beëindigd. Nadat u deze bestanden hebt verzameld, moet u Tableau Prep opnieuw starten.

**Vereiste**: u hebt beheerderstoegang nodig om kernbestanden te kunnen verzamelen.

**Stap 1**: maak een crashrapport

1. Open Terminal.
2. Voer deze opdracht uit: `pgrep tabminerva | xargs kill -SEGV`
    
    Hiermee beëindigt u het tabminerva.exe-proces door er een signaal betreffende een segmentatiefout naartoe te sturen, waardoor MacOS automatisch een crashrapport genereert.
3. U vindt het opgeslagen crashrapport in: `~/Library/Logs/DiagnosticReports/`
    
    De bestandsnaam heeft de volgende indeling: tabminerva\_JJJJ-MM-DD-UUMMSS\_machinename.crash of tabminerva\_JJJJ-MM-DD-UUMMSS\_machinename.ips

Als u dit bestand naar de Tableau-ondersteuning of naar het ontwikkelingsteam verzendt, dient u te vermelden dat u opzettelijk een signaal betreffende een segmentatiefout hebt verzonden om het rapport te genereren. Dit onderscheidt dit rapport van een echte crash.

**Stap 2**: maak een kernbestand

Maak op een van de volgende manieren een kernbestand:

**Een kernbestand maken en de Tableau Prep-sessie beëindigen**

1. Open Terminal.
2. Voer de opdracht `sudo chmod 1777 /cores` uit om schrijftoegang te verlenen tot de directory met het kernbestand.
3. Voer de opdracht `ulimit -c unlimited` uit om de limiet voor de grootte van kernbestanden op te heffen voor de huidige Terminal-sessie.
4. Voer de opdracht `pgrep tabminerva | xargs kill -SEGV` uit om het proces te beëindigen en het kernbestand te genereren.
5. Zoek het kernbestand in `/cores/` met de naam `core.<process_id>`.

**Een kernbestand maken en zorgen dat Tableau Prep actief blijft**

Deze optie benut een gcore-hulpprogramma om een kerndump van een actief proces vast te leggen zonder het proces te beëindigen. Voor dit proces moet de opdrachtregeltool Xcode zijn geïnstalleerd. Open uw Terminal en voer `Bash xcode-select --install` uit om te controleren of u deze optie hebt geïnstalleerd.

1. Open Terminal.
2. Voer deze opdracht uit: `sudo gcore -o /tmp/tabminerva.core $(pgrep tabminerva)`
    
    Hiermee wordt het kernbestand opgeslagen in `/tmp/tabminerva.core`. Tableau Prep blijft normaal werken.

## Veelvoorkomende fouten bij gebruik van de opdrachtregel om flows uit te voeren

U kunt flows vanaf de opdrachtregel uitvoeren om uw uitvoerbestanden te vernieuwen in plaats van Tableau Prep Builder te openen om elke flow handmatig uit te voeren. Hoewel dit proces de efficiëntie van uw flowproces vergroot, ontvangt u bij het uitvoeren van dit proces foutmeldingen als uw syntaxis onjuist is of als er referenties voor uw verbindingen of uitvoerlocaties ontbreken.

Zie [Tableau Prep-opdrachtregelreferentie](https://help.tableau.com/current/prep/nl-nl/prep_command_line_reference.htm) voor een lijst met alle opdrachtregelopties die in Tableau Prep worden ondersteund.

In de onderstaande tabel worden veelvoorkomende fouten beschreven, en de manier waarop u deze kunt oplossen. Zie [Uitvoerbestanden van een flow vernieuwen vanaf de opdrachtregel](https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm) voor informatie over het uitvoeren van flows vanaf de opdrachtregel.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Fout</th><th>Oorzaak</th><th>Oplossing</th></tr><tr><td>'Ontbrekende argumenten'</td><td>Een van de vereiste opdrachtregelargumenten ontbreekt.</td><td>Gebruik 'tableau-prep-cli -help' om een lijst met argumenten voor de opdrachtregel te weer te geven.</td></tr><tr><td>'Kan het verbindingenbestand niet lezen.'</td><td>Er zitten fouten in de syntaxis of indeling van het bestand credentials.json voor de invoerverbindingen.</td><td>Controleer de syntaxis voor de invoerverbindingen in het .json-bestand. Zie <a href="https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm" target="_blank" class="xref">Uitvoerbestanden van een flow vernieuwen vanaf de opdrachtregel</a> voor meer informatie en voorbeelden.</td></tr><tr><td><p>'De flow bevat fouten. Kan de flow niet uitvoeren.</p><p>Controleer of het .json-bestand met referenties alle vereiste referenties bevat. Open de flow in Tableau Prep Builder om foutgegevens te bekijken.'</p></td><td><p>Er ontbreken referenties in het bestand credentials.json voor de invoerverbindingen, of de flow bevat fouten.</p></td><td><p>Controleer of het .json-bestand de referenties voor alle verbindingen bevat en open het flowbestand in Tableau Prep Builder om te zien of er fouten in de flow staan.</p><p>Als de flow fouten bevat, moet u deze oplossen en de flow opnieuw publiceren naar Tableau Server. Probeer vervolgens nogmaals om het proces uit te voeren.</p></td></tr><tr><td>'Kan geen overeenkomst vinden voor &lt;hostnaam van invoerverbindingen&gt;'</td><td>Er ontbreekt een vermelding voor de hostnaam (servernaam) in het bestand credentials.json.</td><td><p>Zorg ervoor dat het bestand credentials.json de juiste referenties voor de hostnaam (servernaam) bevat.</p><p>Zie <a href="https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm" target="_blank" class="xref">Uitvoerbestanden van een flow vernieuwen vanaf de opdrachtregel</a> voor meer informatie en voorbeelden.</p></td></tr><tr><td>'We hebben geen referenties voor alle verbindingen in het tfl-/tflx-bestand. De volgende verbindingen zijn niet gevonden: &lt;hostnaam van invoerverbindingen&gt;'</td><td>Het bestand credentials.json ontbreekt of bevat onjuiste referenties voor de hostnaam (servernaam) die in het foutbericht wordt weergegeven.</td><td><p>Zorg ervoor dat het bestand credentials.json de juiste referenties voor de hostnaam (servernaam) in het foutbericht bevat.</p><p>Zie <a href="https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm" class="xref">Uitvoerbestanden van een flow vernieuwen vanaf de opdrachtregel</a> voor meer informatie en voorbeelden.</p></td></tr><tr><td>'Fout bij het aanmelden bij server &lt;server-URL&gt; als gebruiker &lt;gebruikersnaam&gt;. Controleer de referenties.'</td><td>Het bestand credentials.json bevat onjuiste referenties voor Tableau Server.</td><td><p>Zorg ervoor dat het bestand credentials.json alle juiste referenties en elementen voor de uitvoerverbinding bevat.</p><p>Zie <a href="https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm" class="xref">Uitvoerbestanden van een flow vernieuwen vanaf de opdrachtregel</a> voor meer informatie en voorbeelden.</p></td></tr><tr><td>'Kan niet aanmelden als &lt;gebruikersnaam&gt; op server &lt;server-URL&gt; (&lt;inhoud-URL&gt;)'</td><td>Het bestand credentials.json bevat onjuiste referenties voor Tableau Server.</td><td><p>Zorg ervoor dat het bestand credentials.json alle juiste referenties en elementen voor de uitvoerverbinding bevat.</p><p>Zie <a href="https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm" class="xref">Uitvoerbestanden van een flow vernieuwen vanaf de opdrachtregel</a> voor meer informatie en voorbeelden.</p></td></tr><tr><td>'We beschikken niet over de referenties voor Tableau Server om een extract te publiceren voor een of meer uitvoerknooppunten in het tfl-/tflx-bestand.'</td><td>Het bestand credentials.json is niet doorgegeven als opdrachtregelargument of bevat geen referenties voor de uitvoerverbinding.</td><td><p>Zorg ervoor dat het pad naar het bestand credentials.json is opgenomen in de opdrachtregel en controleer of het bestand credentials.json alle juiste referenties en elementen voor de uitvoerverbinding bevat.</p><p>Zie <a href="https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm" class="xref">Uitvoerbestanden van een flow vernieuwen vanaf de opdrachtregel</a> voor meer informatie en voorbeelden.</p></td></tr><tr><td>'Loom REST API-server niet gestart'</td><td>De installatie of omgevingsconfiguratie is onjuist.</td><td><p>Zorg ervoor dat Tableau Prep Builder correct is geïnstalleerd en dat u de opdracht uitvoert als beheerder.</p><p>Zie <a href="https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_download_and_install.htm" target="_blank">Tableau Desktop of Tableau Prep Builder installeren via de gebruikersinterface</a> (in het Engels) voor informatie over het installeren van Tableau Prep Builder.</p></td></tr><tr><td>'Fout. Flowbestand bestaat niet.'</td><td>Het pad naar het flowbestand is onjuist.</td><td>Zorg ervoor dat het juiste pad naar het flowbestand in de opdrachtregel is opgenomen.</td></tr><tr><td>'Fout. Verbindingenbestand bestaat niet.'</td><td>Het pad naar het bestand credentials.json is onjuist.</td><td>Zorg ervoor dat het juiste pad naar het bestand credentials.json in de opdrachtregel is opgenomen.</td></tr><tr><td>'Kan geen overeenkomst vinden voor &lt;mapr01:5181&gt;,&lt;mapr02:5181&gt;,&lt;mapr03:5181&gt;'</td><td>U moet een specifieke poort-ID opgeven wanneer u verbinding maakt met Apache Drill via ZooKeeper.</td><td>Voeg een credentials.json-bestand toe aan de opdrachtregel die "port": 31010 specificeert voor de invoerreferenties.</td></tr></tbody></table>

## Veelvoorkomende Tableau Prep-fouten

In de volgende tabel vindt u een beschrijving van enkele veelvoorkomende fouten die kunnen optreden als u Tableau Prep gebruikt en van de oplossingen die u kunt proberen.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Fout</th><th>Oorzaak</th><th>Oplossing</th><th>Kennisartikel</th></tr><tr><td>Kan niet verbinden met Tableau Server. Controleer of de server actief is en of de URL correct is. <code>tableauErrorCode=0xD5A9A6F9; tableauStatusCode=UNAUTHENTICATED; exceptionName=VizportalAuthenticationException</code></td><td>Een proxy of firewall blokkeert de ingesloten browser van Tableau Prep Builder, zodat de Tableau Cloud-inloghandshake niet kan worden voltooid.</td><td><p>Vraag de IT-afdeling om Tableau Cloud-URL's via de proxy op een toelatingslijst te zetten.</p><p>Meld u af en weer aan vanuit Tableau Prep Builder.</p><p>Als u een automatisch script voor proxyconfiguratie hebt, controleer dan of dit verificatie verwerkt zonder om referenties te vragen.</p></td><td><a href="https://kb.tableau.com/articles/issue/Unable-to-sign-in-to-Tableau-Online-from-Tableau-Prep-Builder-in-an-authentication-required-Proxy-environment?lang=nl-nl" target="_blank">Kan niet aanmelden bij Tableau Online vanuit Tableau Prep Builder in een proxy-omgeving waarvoor verificatie vereist is (in het Engels)</a></td></tr><tr><td><p>Het vereiste SSL-certificaat ontbreekt mogelijk of komt niet overeen met het Tableau Server-certificaat voor [serverhostname].</p><p>Wordt ook wel weergegeven als Unable to find requested certificate path for flow ID (Kan aangevraagd certificaatpad voor flow-ID niet vinden) bij het uitvoeren van flows op de server.</p></td><td>Er ontbreekt een SSL-certificaatketenbestand in Tableau Server of het ketenbestand is niet geïnstalleerd op de computer waarop Tableau Prep Builder wordt uitgevoerd. Soms wordt het probleem veroorzaakt doordat een AWS-loadbalancer gebruikmaakt van incompatibel TLS-beleid.</td><td><p>Controleer of het SSL-certificaatketenbestand is geüpload naar Tableau Server.</p><p>Installeer het certificaat op de computer waarop Prep Builder wordt uitgevoerd (als na dubbelklikken op en selectie van Certificaat installeren het bericht 'The file is invalid for use as the following: Security Certificate' (Het bestand is ongeldig voor gebruik als het volgende: Beveiligingscertificaat) wordt geretourneerd, is het certificaatbestand zelf wellicht corrupt. Exporteer in samenwerking met de IT-afdeling een geldig ketenbestand.</p><p>Als u achter een AWS loadbalancer werkt, downgrade het beleid dan naar ELBSecurityPolicy-TLS-1-2-2017-01.</p></td><td><a href="https://kb.tableau.com/articles/issue/error-the-required-ssl-certificate-might-be-missing-or-doesn-t-match-the-tableau-server-certificate-for-serverhostname-signing-in-from-tableau-prep?lang=nl-nl" target="_blank">Fout: Het vereiste SSL-certificaat ontbreekt mogelijk of komt niet overeen met het Tableau Server-certificaat - aanmelden vanuit Tableau Prep (in het Engels)</a></td></tr><tr><td><p>Tableau Prep Builder wordt niet uitgevoerd omdat een onderliggend proces onverwachts is gestopt. Installeer het product opnieuw als het probleem aanhoudt.</p></td><td><p>Dit kan worden veroorzaakt door meerdere factoren: VPN-/netwerkconfiguratie (bevestigd met Cato Network VPN die localhost-communicatie blokkeert), interferentie door antivirussoftware of een beschadigd poortbestand bij het openen van een specifiek .tfl-bestand.</p><p><b>Opmerking</b>: Tableau Prep Builder mag nooit op een Tableau Server-knooppunt worden geïnstalleerd. Dat is een bekende oorzaak van deze fout.</p></td><td><p>Installeer het programma opnieuw, controleer AV-uitsluitingen, controleer localhost IPv4/IPv6-communicatie</p><p>Als het om een VPN-specifiek probleem gaat, test dan met een alternatief VPN om het probleem te isoleren. Vraag het netwerkteam om te controleren op localhost-blokkades</p><p>Als het probleem optreedt bij een specifiek .tfl-bestand, verzamelt u de Prep-logboekbestanden en IPS-dumps om gecrashte tabminerva-processen te onderzoeken</p><p>Controleer of Tableau Prep Builder niet op een Tableau Server-knooppunt is geïnstalleerd.</p></td><td><a href="https://kb.tableau.com/articles/issue/error-tableau-prep-stopped-running-because-an-underlying-process-stopped-unexpectedly-when-starting-tableau-prep?lang=nl-nl" target="_blank">Fout: Tableau Prep is beëindigd omdat een onderliggend proces onverwachts is gestopt bij het starten van Tableau Prep (in het Engels)</a></td></tr><tr><td>'AqlProcessor evaluation failed: Canceled' (AqlProcessor-evaluatie mislukt: Geannuleerd): flow mislukt na een stap voor draaien</td><td>Bekend probleem bij het wijzigen van de waarde van een gedraaide kolom na de stap voor draaien.</td><td><p>Opmerking: deze correctie is van toepassing op versie 2022.2 en later.</p><p>Voer een upgrade uit naar een versie waarop deze correctie van toepassing is.</p><p>Als tijdelijke oplossing voor oudere versies laat u de waarden van gedraaide kolommen in stappen downstream van het draaipunt ongewijzigd.</p></td><td><a href="https://kb.tableau.com/articles/Issue/error-system-error-an-error-occurred-while-communicating-with-data-source-loomdatasource-occurs-when-changing-the-value-of-a-pivoted-column-after-the-pivot-step?lang=nl-nl" target="_blank">Fout: Systeemfout - Er treedt een fout op tijdens de communicatie met de databron (LoomDataSource) wanneer de waarde van een gedraaide kolom na de stap voor draaien wordt gewijzigd (in het Engels)</a></td></tr><tr><td>Deze flow vereist meer geheugen dan momenteel is toegewezen om deze actie uit te voeren. Overweeg het filteren van uw data of het opsplitsen van de flow in kleinere delen.</td><td>De omvang of complexiteit van de flow vereist meer geheugen dan beschikbaar is om de flowtaak in Tableau Cloud te voltooien.</td><td><p>Vereenvoudig de flow. Probeer ongebruikte velden te verwijderen, filters toe te passen of om filters of aggregaties te verplaatsen vóór een join om de tabel te verkleinen.</p><p>Probeer de flow op te splitsen in kleinere flows en gebruik de flowuitvoer als invoer voor een uiteindelijke flow.</p><p>Zie <a href="https://www.tableau.com/nl-nl/blog/best-practices-authoring-data-preparation-flow" target="_blank">Best practices om de prestaties van uw datavoorbereidingsflows te verbeteren</a> voor meer ideeën.</p></td><td><a href="https://help.salesforce.com/s/articleView?id=001474406&amp;type=1" target="_blank">De fout 'Kan ###### bytes aan geheugen niet toewijzen: de limiet van ###### bytes voor 'globaal geheugen' is overschreden' bij een poging om een flow uit te voeren</a></td></tr><tr><td>'Unable to publish the data source' (Kan de databron niet publiceren): de flow wordt lokaal of bij uitvoer naar een .hyper-bestand probleemloos uitgevoerd, maar mislukt bij het publiceren naar Tableau Cloud.</td><td>De flow mislukt omdat de grootte van het tijdelijke bestand de Tableau Cloud-limieten overschrijdt. Dit komt ook voor wanneer een flow mislukt vanwege geheugengerelateerde SQL-fouten (bijv. grote JOIN-bewerkingen) die alleen in Tableau Cloud en niet lokaal voorkomen.</td><td><p>Schakel de uitvoer over naar een lokaal .hyper-bestand om te bevestigen dat het probleem alleen voorkomt in Cloud.</p><p>Verlaag de complexiteit van de flow, splits deze op in kleinere flows, verwijder ongebruikte kolommen of gebruik liveverbindingen.</p></td><td>N.v.t.</td></tr><tr><td>Prep Builder kan niet worden geopend in Windows. In de foutopsporingslogboeken wordt een fout vermeld die verband houdt met een relatief pad naar een tijdelijke map.</td><td><p>De Windows TEMP-omgevingsvariabele is ingesteld op een relatief pad (bijvoorbeeld <code>%USERPROFILE%\AppData\Local\Temp</code>) of bevat een dubbele padvermelding.</p><p>Voor Tableau Prep Builder is een absoluut pad vereist.</p></td><td><p>Controleer of de Windows TEMP-omgevingsvariabele is ingesteld op een absoluut pad (bijvoorbeeld <code>C:\Users[username]\AppData\Local\Temp</code>)</p><p>Verwijder eventuele dubbele vermeldingen uit de TEMP-variabele.</p></td><td>N.v.t.</td></tr></tbody></table>

## Andere artikelen in deze sectie