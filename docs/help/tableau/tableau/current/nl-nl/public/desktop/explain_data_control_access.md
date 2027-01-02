---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: efa4b4a5c2da74bd36150fc68f020f1459f19dac2c7b1d63cbc9cdf87fc5fad1
title: Toegang tot Data uitleggen beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/explain_data_control_access.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/explain_data_control_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c26ef71b042ab38203813d08278186882c41c2936bf0b03d1aece60ec65d33c0
description: Control who can access Explain Data and which explanation types and fields appear.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Toegang tot Data uitleggen beheren

Uw toegang tot Data uitleggen is afhankelijk van uw siterol en inhoudsmachtigingen. Data uitleggen is altijd beschikbaar voor auteurs in Tableau Desktop. Auteurs met de juiste machtigingen kunnen Data uitleggen in de bewerkingsmodus uitvoeren in Tableau Cloud en Tableau Server.

Auteurs kunnen ook beheren of Data uitleggen beschikbaar is in de weergavemodus in gepubliceerde werkmappen en welke typen uitleg worden weergegeven.

Houd er rekening mee dat Data uitleggen waarden uit dimensies en meetwaarden in de databron kan weergeven die niet in de weergave worden weergegeven. Als auteur moet u Data uitleggen uitvoeren en de resulterende uitleg testen om er zeker van te zijn dat er geen gevoelige data wordt blootgesteld in uw gepubliceerde werkmappen.

## Wie heeft toegang tot Data uitleggen?

Data uitleggen is standaard ingeschakeld op siteniveau. Serverbeheerders (Tableau Server) en sitebeheerders (Tableau Cloud) kunnen bepalen of Data uitleggen beschikbaar is voor een site. Zie [Data uitleggen voor een site in- of uitschakelen](https://help.tableau.com/current/public/desktop/nl-nl/explain_data_enable.htm) voor meer informatie.

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">Modus</th><th class="table--plain" style="text-align: left;">Wie heeft toegang?</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Weergavemodus</b></p></td><td class="table--plain"><p><b>Viewers</b>, <b>Explorers</b> en <b>Creators</b> in Tableau die de machtiging Data uitleggen uitvoeren hebben, kunnen uitleg van Data uitleggen in de weergavemodus uitvoeren en bekijken.</p></td></tr><tr><td class="table--plain"><p><b>Bewerkingsmodus</b></p><p style="font-weight: bold;">&nbsp;</p></td><td class="table--plain"><p><b>Creators</b> in Tableau kunnen Data uitleggen uitvoeren bij het bewerken van een weergave in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Cloud of Tableau Server. <b>Explorers</b> die de machtiging Data uitleggen uitvoeren en bewerkingsmachtigingen hebben, kunnen Data uitleggen uitvoeren bij het bewerken van een werkmap in Tableau Cloud of Tableau Server.</p><p>Creators en Explorers met bewerkingsmachtigingen kunnen nieuwe werkbladen openen voor verdere analyse.</p><p>Ze kunnen ook Data-instellingen uitleggen gebruiken om te bepalen wie Data uitleggen mag gebruiken en wat ze mogen zien.</p></td></tr></tbody></table>

## Beheren wie Data uitleggen mag gebruiken en wat ze mogen zien

Er moet een combinatie van instellingen worden ingeschakeld om Data uitleggen beschikbaar te maken in de bewerkingsmodus en de weergavemodus in Tableau Cloud en Tableau Server.

### Bewerkingsmodus

Vereisten voor auteurs om Data uitleggen uit te voeren of de instellingen voor Data uitleggen te bewerken in de bewerkingsmodus:

- Site-instelling: Beschikbaarheid van Data uitleggen ingesteld op Inschakelen. Standaard ingeschakeld.
- Siterol: Creator, Explorer (kan publiceren)
- Machtigingen: Data uitleggen uitvoeren ingesteld op Toegestaan. Standaard niet gespecificeerd. Als u een werkmap opent (Tableau-versie 2022.1 of lager) die deze machtiging gebruikte in Tableau-versie 2022.2 of hoger, moet u de mogelijkheid Data uitleggen uitvoeren opnieuw instellen op Toegestaan.

**Opmerking:** de mogelijkheid Volledige data downloaden voor een Creator of Explorer (kan publiceren) bepaalt of ze de optie Volledige data weergeven zien in de uitleg voor Extreme waarden. Viewers krijgen nooit de mogelijkheid Volledige data downloaden. Alle gebruikers kunnen echter details op recordniveau zien wanneer het type uitleg Extreme waarden is ingeschakeld in de instellingen voor Data uitleggen.

Creators en Explorers met bewerkingsmachtigingen en de mogelijkheid Data uitleggen uitvoeren, hebben toegang tot **Data-instellingen uitleggen**, waarbij opties worden geboden voor het beheren van het volgende:

- De [typen uitleg die worden weergegeven](#ControlExpTypes) in het venster Datagids.
- De [velden die zijn opgenomen in of uitgesloten uit](#ControlFields) statistische analyse.

Deze opties worden ingesteld voor de volledige werkmap en kunnen alleen worden ingesteld in het dialoogvenster Data-instellingen uitleggen.

### Weergavemodus

Vereisten voor alle gebruikers om Data uitleggen in de weergavemodus te kunnen uitvoeren:

- Site-instelling: Beschikbaarheid van Data uitleggen ingesteld op Inschakelen. Standaard ingeschakeld.
- Siterol: Creator, Explorer of Viewer
- Machtigingen: Data uitleggen uitvoeren ingesteld op Toegestaan. Standaard niet gespecificeerd. Als u een werkmap opent (Tableau-versie 2022.1 of lager) die deze machtiging gebruikte in Tableau-versie 2022.2 of hoger, moet u de mogelijkheid Data uitleggen uitvoeren opnieuw instellen op Toegestaan.

**Opmerking**: om uitleg over Gedetecteerde uitschieters in de Datagids te kunnen zien, moeten gebruikers van een visualisatie de machtiging Data uitleggen hebben voor de werkmap of weergave. De eigenaar van de werkmap moet de machtigingsinstellingen voor deze werkmap openen in Tableau Server of Tableau Cloud en de machtiging Data uitleggen aan die gebruiker verlenen.

### Het dialoogvenster Data-instellingen uitleggen openen

1. Kies vanuit het menu Analyse Data-instellingen uitleggen. Of klik in het venster Datagids op het instellingenpictogram (rechtsonder).  
      
    ![Het pictogram Data uitleggen, met instellingen, afgebeeld als een tandwiel.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_settingsbutton.png)

### Typen uitleg opnemen or uitsluiten die door Data uitleggen worden weergegeven

Creators en Explorers met bewerkingsmachtigingen kunnen ervoor kiezen om typen uitleg uit te sluiten (of juist op te nemen) die voor alle werkmapgebruikers worden weergegeven.

1. Klik in het dialoogvenster **[Data-instellingen uitleggen](#OpenEXDsettings)** op het tabblad Typen uitleg.  
      
    ![Een lijst met uitleg over de typen van Data uitleggen, met selectievakjes waarmee u elk type kunt selecteren of deselecteren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_explanationtypes.png)
2. Selecteer of wis een type uitleg in de lijst met typen uitleg.
3. Klik op OK.

Test de instelling door de gepubliceerde werkmap op te slaan en te sluiten, en vervolgens een weergave van de werkmap te openen in de weergavemodus. Selecteer een markering die doorgaans een uitleg voor Extreme waarden heeft en voer vervolgens Data uitleggen uit om de uitlegresultaten te controleren.

### Velden opnemen of uitsluiten die worden gebruikt voor statistische analyse

Creators of Explorers met bewerkingsmachtigingen kunnen ervoor kiezen om velden uit te sluiten (of juist op te nemen) die in aanmerking komen voor analyse.

1. Selecteer in het venster Datagids (rechtsonder) het instellingenpictogram. Of selecteer de knop Bewerken in de [weergave van geanalyseerde velden](https://help.tableau.com/current/public/desktop/nl-nl/explain_data_lm_status.htm#ViewAnalyzed).  
      
    ![De knop Bewerken in het deelvenster Geanalyseerde velden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_editfields.png)
2. Klik in het dialoogvenster **[Data-instellingen uitleggen](#OpenEXDsettings)** op het tabblad Velden.
3. Klik in de lijst met velden onder Opnemen op de vervolgkeuzepijl en selecteer Automatisch om elke keer dat Data uitleggen voor die werkmap wordt uitgevoerd een in aanmerking komend veld op te nemen.  
      
    Houd er rekening mee dat velden minder dan 500 unieke waarden mogen bevatten om in de analyse te worden opgenomen.  
      
    ![Het venster met instellingen van Data uitleggen met een geselecteerde meetwaarde en een uitgevouwen vervolgkeuzemenu waarin u opties ziet voor het opnemen of uitsluiten van het veld.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/explaindata_excludefield.png)  
      
    Selecteer Nooit opnemen om het veld expliciet uit te sluiten.  
    Selecteer Geen opnemen om een statistische analyse op de data uit te voeren zonder rekening te houden met velden.  
    Selecteer Opnieuw instellen om terug te keren naar de standaardinstellingen.
4. Klik op OK.

Test de instelling door de gepubliceerde werkmap op te slaan. Selecteer een markering en voer vervolgens Data uitleggen uit om de uitlegresultaten te controleren.

## Tableau configureren zodat gebruikers uitleg kunnen delen via e-mail en Slack

Tableau-beheerders kunnen bepalen of uitleg in de weergavemodus via e-mail of Slack met andere Tableau-gebruikers kan worden gedeeld.

Volg deze stappen om meldingen en delen via e-mail en Slack in Tableau Cloud of Tableau Server toe te staan:

1. Klik op Instellingen.
2. Scrol op het tabblad Algemeen naar beneden naar Meldingen beheren.
3. Selecteer voor samenwerking Delen voor Op Tableau, E-mail en Slack.

Om een uitleg via Slack te delen, moet de Tableau-app zijn geconfigureerd voor uw Slack-werkruimte. Het delen van uitleg via Slack is standaard ingeschakeld in Tableau Cloud.

In Tableau Server moet een beheerder de Tableau-app voor Slack configureren. Zie [Tableau integreren met een Slack-werkruimte](https://help.tableau.com/current/server/nl-nl/slack_admin.htm) voor meer informatie.