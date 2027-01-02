---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f674694b5c4d2a194ec8bfa3550d5b4535810ccea120cad02a9bd57ea2e14b43
title: Problemen met uw Tableau Desktop- of Tableau Prep Builder-installatie oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/desktopdeploy/desktop_deploy_troubleshoot.md
canonical_url: https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6a5bf388bc4f245497d2845520ed84a7498ed911403e2cf65a9e47716c555b0
description: Troubleshoot Tableau Desktop and Prep Builder installation issues like internet and memory errors.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met uw Tableau Desktop- of Tableau Prep Builder-installatie oplossen

De installatie van Tableau Desktop of Tableau Prep Builder verloopt mogelijk niet altijd precies zoals gepland. In dit artikel vindt u informatie over het oplossen van eventuele problemen en suggesties voor het oplossen ervan.

## De knowledgebase doorzoeken voor ondersteuning

Om u te helpen snel een antwoord op uw vragen te vinden, kunt u zoeken in de Tableau-knowledgebase. De knowledgebase bevat methoden voor het oplossen van problemen die u kunt gebruiken om problemen op te lossen. Bovendien vindt u hier beschrijvingen van oplossingen voor bekende problemen en antwoorden op veelgestelde vragen.

1. Ga naar de [Knowledgebase](https://www.tableau.com/nl-nl/support/knowledgebase) om te zoeken naar artikelen over het oplossen van problemen.
2. Typ een beschrijving.
3. Kies Knowledgebase op het tabblad Bron van de ondersteuningspagina.

![Een formulier met velden voor het filteren van resultaten op product, versie, bron en onderwerp.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_kb_choose.png)

## Een installatie repareren (alleen Windows)

Een reparatie van een installatie is het proces waarbij een nieuwe release van dezelfde versie over de bestaande installatie wordt geïnstalleerd. Door een installatie te repareren, blijft de software in werkende staat door gewijzigde bestanden te overschrijven en ontbrekende bestanden opnieuw te installeren.

Een reparatie van een installatie uitvoeren:

1. Ga naar Controlepaneel > Programma's \> Programma's en functies.
2. Selecteer een Tableau-programma in de lijst.
3. Klik met de rechtermuisknop op Verwijderen/Wijzigen.
4. Klik op Repareren in het venster Configuratie aanpassen en laat het reparatieproces afronden.

## Een installatielogboek maken

Als u met de ondersteuning van Tableau werkt, kunnen zij logboekbestanden van uw installatie opvragen. Tableau Desktop of Tableau Prep Builder kan een logboek bijhouden van het installatieproces. Het bijhouden van logboeken is standaard ingeschakeld voor het Tableau-installatieprogramma voor zowel Windows als Mac. Standaard worden de logboekbestanden opgeslagen in de tijdelijke map van de gebruiker (de locatie die is opgegeven in de omgevingsvariabele `%temp%`) voor Windows en in `/private/var/log` voor de Mac. Het is een goed idee om de logboekbestanden voor het installatieproces te bewaren, zodat u problemen kunt oplossen als er iets misgaat. Als dat het geval is, kunt u het logboekbestand bekijken en zoeken naar vermeldingen die `Error` of `Fail` bevatten om u te helpen het probleem op te sporen.

**Opmerking:** bij het registreren op het niveau `DEBUG` wordt er volledige omgevingsinformatie verzameld wanneer Tableau start. Dit betekent dat gevoelige informatie in een omgevingsvariabele kan worden opgenomen in een logboek. Registreren op het standaardniveau `INFO` verzamelt alleen veilige informatie over de omgeving.

Als u de locatie of naam van de logboekbestanden wilt wijzigen of als u niet zeker weet of het bijhouden van logboeken is ingeschakeld, voert u de volgende stappen uit. Het bijhouden van logboeken moet zijn ingeschakeld voordat u met de installatie begint.

1. Download het installatieprogramma (`.exe`\-bestand).
2. Open een opdrachtvenster als beheerder.
3. Navigeer naar de directory waar u het installatieprogramma-bestand hebt gedownload.
4. Voer de volgende opdracht uit:
    
    `_<installer>_ /log "_<log_file_path_and_name>_"`
    
    Vervang `_installer_` met de naam van het Tableau-installatieprogramma-bestand en vervang `_log_file_path_and_name_` met het pad en de naam van het bestand waarin u het installatielogboekbestand wilt opslaan.
    
    Bijvoorbeeld:
    
    `tableauDesktop-64bit-2021-3-1.exe /log "C:\Users\henryw\Desktop\install.txt"`.

## Problemen met internetfouten oplossen

Tableau Desktop en Tableau Prep Builder vereisen bepaalde firewall- en proxy-instellingen om kaartweergaven te laden, webpagina's te laden en licentieaanvragen te verwerken. Als u een van de volgende fouten tegenkomt, moet de beheerder van het netwerk van de organisatie wijzigingen aanbrengen in de configuratie-instellingen van de webproxy en de firewall van het netwerk.

- Het licentieproces vereist offline activering.
- Kaartweergaven verschijnen leeg in Tableau Desktop.
- Webpagina's in dashboards kunnen niet worden geladen.
- De online kaart kan niet worden geladen.

Zie [Vereiste adressen, proxy's en poorten](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_proxy.htm) voor informatie over het configureren van internettoegang voor Tableau Desktop.[Vereiste adressen, proxy's en poorten](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_proxy.htm)

## Geheugenfouten oplossen

Als Tableau onvoldoende geheugen op de computer heeft, wordt er een Onvoldoende geheugen-fout weergegeven. De volgende factoren kunnen van invloed zijn op het geheugen bij het gebruik van Tableau Desktop of Tableau Prep Builder.

- De Tableau Desktop\-versie.
    
    - Als u 64-bit Tableau Desktop op een 64-bit Windows-besturingssysteem installeert, heeft Tableau toegang tot maximaal 8 TB systeemgeheugen.
- De grootte en het type data dat u analyseert. Een grote kruistabel met veel kolommen en miljoenen rijen met waarden, of een weergave met veel markeringen, kan bijvoorbeeld het geheugen snel uitputten.
- Andere toepassingen die op de computer draaien.
- Het besturingssysteem op de computer.

### Mogelijke oplossingen

Om geheugenproblemen op te lossen, kunt u overwegen om uw besturingssysteem of Tableau-versie te upgraden naar een 64-bit computer. Hierdoor heeft Tableau toegang tot een grotere hoeveelheid systeemgeheugen.

U kunt ook de data in uw werkmappen bekijken om te zien hoe u die data aggregeert wanneer u deze in weergaven weergeeft. In plaats van veel rijen met waarden weer te geven, waarvoor u mogelijk veel moet scrollen om de data te bekijken, kunt u overwegen om samenvattingsdata weer te geven. Tableau Desktop is effectiever en gebruikt minder geheugen wanneer de data in de weergave het grotere geheel weergeven en andere gebruikers en u zich in de weergave van meer details van specifieke gebieden kunnen verdiepen.

Zie [Werkmapprestaties optimaliseren](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#performance_tips.htm) in de helpsectie van Tableau voor meer informatie over het optimaliseren van uw werkmapprestaties.

## Problemen met de installatie van Tableau Desktop Free Edition oplossen

Als u Tableau Desktop Free Edition installeert op een computer waarop eerder een gelicentieerde versie van Tableau Desktop was geïnstalleerd met gebruik van licentiebeheer op basis van inloggen (LBLM), ziet u mogelijk de optie 'Tableau gratis gebruiken' niet na de installatie. Als dit het geval is, kunt u LBLM op de computer uitschakelen, waarna de optie zou moeten verschijnen.

## Problemen met het openen of opslaan van bestanden op een Dell-computer oplossen (alleen Tableau Desktop)

Als u Tableau Desktop op een Dell-computer hebt geïnstalleerd en op die computer een oudere versie van de toepassing Dell Backup and Recovery (DBAR) is geïnstalleerd, kan Tableau onverwacht worden afgesloten wanneer u een werkmap probeert te openen of op te slaan of wanneer u een databron probeert te openen. Dit komt doordat de Dell Backup and Recovery-software de bewerkingen voor openen en opslaan van de 64-bitversie van Tableau Desktop verstoort. Zie het artikel [Fout "Tableau werkt niet meer" Een bestand openen of opslaan op een Dell-computer](https://help.tableau.com/current/desktopdeploy/nl-nl/%3Chttp://kb.tableau.com/articles/issue/error-tableau-has-stopped-working-opening-or- saving-file-on-a-dell?lang=nl-nl>) in de Tableau-knowledgebase voor informatie over het oplossen van dit probleem.

## Problemen met onderhoudsupdates oplossen (alleen Tableau Desktop)

Tableau biedt met regelmatige tussenpozen onderhoudsupdates voor alle momenteel ondersteunde versies van Tableau Desktop. In de volgende tabel worden redenen vermeld waarom onderhoudsupdates mogelijk niet worden geïnstalleerd voor een specifieke geïnstalleerde versie van Tableau Desktop.

<table class="simple-table"><tbody><tr><th>Reden</th><th>Beschrijving</th><th>Oplossing</th></tr><tr><td>Het onderhoud van uw product is mogelijk verlopen.</td><td>U kunt ervoor kiezen om ondersteunings- en onderhoudsservices te kopen om doorlopend toegang te hebben tot productupdates, technische ondersteuning enzovoort, maar deze service moet wel worden verlengd.</td><td>Zie de <a href="https://www.tableau.com/nl-nl/support/product-renewal-faqs" target="_blank">Veelgestelde vragen over productverlenging</a> op de Tableau-website voor informatie over het verlengen van uw productonderhoud.</td></tr><tr><td>De onderhoudsdatum voor uw productcode is niet actueel.</td><td>Als u weet dat uw onderhoudsservices actueel zijn, moet u mogelijk de vervaldatum voor onderhoud van uw productcode bijwerken.</td><td>Als u de productcode wilt vernieuwen met de datum waarop uw huidige onderhoudsperiode afloopt, opent u <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> en selecteert u <span class="uicontrol">Help</span> &gt; <span class="uicontrol">Productcodes beheren</span>.<p>Selecteer de productcode en klik vervolgens op <span class="uicontrol">Vernieuwen</span>. Sluit <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> en start het weer op.</p><p>Als het probleem hiermee niet is opgelost of als de onderhoudsdatum niet correct is, neem dan contact op met de ondersteuning van Tableau.</p></td></tr><tr><td>Er is een vertraging tussen de onderhoudsrelease en de prompt om bij te werken.</td><td>Er kan een vertraging van enkele dagen zitten tussen het moment waarop een onderhoudsrelease voor het eerst beschikbaar komt en het moment waarop deze beschikbaar is via het productupdateproces. Dit geeft gebruikers en beheerders de tijd om de release in hun omgeving te evalueren en te testen voordat deze wordt geïnstalleerd.</td><td>Als u niet wilt wachten op het automatische productupdateproces, kunt u zich aanmelden bij het <a href="http://customer.tableau.com/" target="_blank">Klantenportaal</a> van Tableau om de nieuwste onderhoudsverklaring te downloaden. Zie <a href="https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_download_and_install.htm#installer" target="_blank" class="xref">Installeren via de gebruikersinterface</a> in deze gids voor informatie over het downloaden van producten.</td></tr><tr><td>Productupdates zijn uitgeschakeld.</td><td>Als gebruiker of als beheerder kunt u automatische productupdates uitschakelen. Hierdoor kunt u bepalen wanneer productupdates naar de computers worden gedistribueerd. Als u deze optie uitschakelt, wordt de menuoptie <span class="uicontrol">Automatische productupdates inschakelen</span> uitgeschakeld. Hiermee wordt ook de menuoptie <span class="uicontrol">Controleren op productupdates</span> uitgeschakeld.</td><td>Als u een gebruiker bent, opent u <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, gaat u naar <span class="uicontrol">Help</span> &gt; <span class="uicontrol">Instellingen en prestaties</span> en wist u het vinkje naast <span class="uicontrol">Automatische productupdates inschakelen</span>. Vervolgens start u Tableau opnieuw op. Als uw beheerder productupdates voor uw instantie van <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> heeft uitgeschakeld, is deze optie niet beschikbaar.<p>Als u een beheerder bent, kunt u productupdates in- of uitschakelen voor uw gebruikers. Zie <a href="https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_product_updates_admin.htm" class="xref">Productupdates beheren voor Tableau Desktop</a> in deze gids voor details.</p></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> is nog geopend op de computer.</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> controleert alleen bij het opstarten op updates.</td><td>Sluit <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> en start het weer op. Wanneer <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> opnieuw wordt opgestart, wordt gecontroleerd op productupdates.</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> kan geen verbinding maken met de Tableau-server voor productupdates.</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> moet toegang hebben tot het bestand TableauAutoUpdate.xml om te kunnen controleren op productupdates.</td><td>Zorg ervoor dat de computer toegang heeft tot het bestand TableauAutoUpdate.xml en dat het bestand geen foutbericht bevat in plaats van de update-informatie van Tableau. Zie <a href="https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_product_updates_admin.htm" class="xref">Productupdates beheren voor Tableau Desktop</a> in deze gids voor details.</td></tr></tbody></table>