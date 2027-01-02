---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 915e4ad37f33ed451a2f76e215db0a618f060f3323ec1045f09ed23d297b4f55
title: "Stap 2: flowinstellingen configureren voor Tableau Server"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/prep_conductor_configure_server_site_settings.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_configure_server_site_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12bc8988fd12ae8bac3b8888a01049bf9ed12602b72e296dded3155936026c2c
description: Configure flow publishing, scheduling, and notification settings on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 2: flowinstellingen configureren voor Tableau Server

In dit onderwerp worden de verschillende flowinstellingen beschreven die u voor Tableau Server kunt configureren. Zie [Flows op het web maken en hiermee werken](https://help.tableau.com/current/server-linux/nl-nl/web_author_flows.htm) voor meer informatie over de verschillende instellingen die nodig zijn om webauthoring voor flows in te schakelen.

## Instellingen voor publicatie, planning en referenties

Wanneer u Tableau Prep Conductor activeert met de Data Management-productcode, wordt Tableau Prep Conductor ingeschakeld voor de volledige Tableau Server-installatie. U kunt de instellingen voor sites verder aanpassen en personaliseren.

Gebruik de volgende instructies om instellingen met betrekking tot flows voor al uw sites of voor afzonderlijke sites te configureren:

Gebruik de volgende instructies om u aan te melden bij de beheerpagina's van Tableau Server:

- Windows: [Tableau Server-beheerpagina's](https://help.tableau.com/current/server/nl-nl/sign_in_server_admin.htm).
- Linux: Tableau Server-beheerpagina's.

**Geef op of de publicatie- en planningsflow voor een site is toegestaan:**

1. **Gebruikers in staat stellen om flows te publiceren en te plannen:** deze instelling is standaard ingeschakeld wanneer u Tableau Prep Conductor inschakelt. Als u meerdere sites hebt, kunt u Tableau Prep voor Server selectief uitschakelen voor afzonderlijke sites. Als u deze instelling uitschakelt voor een site die eerder flows toestond, raadpleegt u [Gevolgen van het uitschakelen van Tableau Prep Conductor](#Implicat) voor meer informatie.
    
    Scrol op de pagina **Algemeen** onder **Instellingen** naar de sectie **Tableau Prep Conductor** en schakel het selectievakje **Gebruikers toestaan om flows te plannen en te monitoren** uit.
2. **Gebruikers in staat stellen om flowuitvoeringen aan elkaar te koppelen met behulp van gekoppelde taken (versie 2021.3 en hoger):** stel gebruikers in staat om flowtaken zo in te plannen dat ze achter elkaar worden uitgevoerd. Vanaf versie 2022.1 is deze optie standaard ingeschakeld. In eerdere versies moesten beheerders deze functie eerst inschakelen.
    
    Als u meerdere sites hebt, kunt u Gekoppelde taken selectief uitschakelen voor afzonderlijke sites, maar de optie moet eerst worden ingeschakeld op het niveau van serverinstellingen.
    
    Als de instelling wordt uitgeschakeld nadat gekoppelde taken zijn gepland, worden alle taken in uitvoering voltooid en worden de geplande gekoppelde taken verborgen. Ze worden vervolgens niet meer weergegeven op het tabblad Geplande taken.
3. **Referenties insluiten**
    
    **\- Uitgevers toestaan om referenties in een databron, flow of werkmap in te sluiten**: met deze instelling kunnen uitgevers wachtwoorden aan gepubliceerde flows koppelen, waarmee webgebruikers automatisch worden geverifieerd.
    
    **\- Uitgevers toestaan om flowuitvoeringen en data-extractvernieuwingen te plannen**: deze optie is alleen beschikbaar als de bovenstaande instelling is ingeschakeld. Wanneer deze instelling is ingeschakeld, zien uitgevers planningsopties in het dialoogvenster Publiceren.

### Gevolgen van het uitschakelen van Tableau Prep Conductor

Als u Tableau Prep Conductor uitschakelt nadat u het een tijdje hebt gebruikt, worden de flows, schema's, taken en andere zaken die met flows te maken hebben niet meer weergegeven. In de volgende tabel vindt u meer informatie over wat wel en niet wordt weergegeven wanneer u Tableau Prep voor Server volledig of alleen voor specifieke sites uitschakelt:

<table class="simple-table" style="width: 100%;"><colgroup><col><col><col><col style="width: 139px;"></colgroup><tbody><tr><td>&nbsp;</td><td><b>Prep niet ingeschakeld op serverniveau</b></td><td><b>Prep ingeschakeld op serverniveau, maar uitgeschakeld voor een site</b></td><td><b>Prep ingeschakeld voor zowel server als site</b></td></tr><tr><td><b>Flows tonen</b></td><td>ja</td><td>ja</td><td>ja</td></tr><tr><td><b>Taken/schema's tonen in de serverweergave</b></td><td>Nee</td><td>ja</td><td>ja</td></tr><tr><td><b>Taken/schema's tonen in de siteweergave</b></td><td>Nee</td><td>Nee</td><td>ja</td></tr><tr><td><b>Site-instelling tonen (alleen voor serverbeheerders)</b></td><td>Ja (uitgeschakeld)</td><td>ja</td><td>ja</td></tr><tr><td><b>TSM-status tonen</b></td><td>Ja (Tableau Prep Conductor wordt niet getoond)</td><td>ja</td><td>ja</td></tr><tr><td><b>TSM-instellingen tonen</b></td><td>Ja (uitgeschakeld)</td><td>ja</td><td>ja</td></tr></tbody></table>

> [!IMPORTANT]
> 
> **Belangrijk**: geplande taken worden nog steeds uitgevoerd, zelfs als Tableau Prep Conductor voor die site is uitgeschakeld, maar deze zullen mislukken.

## Meldingen configureren voor mislukte flows

U kunt Tableau Server zo configureren dat e-mailmeldingen worden verzonden bij mislukte flowuitvoeringen. De meldingen worden verzonden voor mislukte flows die plaatsvinden bij het uitvoeren van de flows via een geplande taak, een gekoppelde taak of een handmatige uitvoering met behulp van de menuoptie **Nu uitvoeren**. U moet eerst de instelling die geldt voor de hele server inschakelen en deze vervolgens op siteniveau configureren.

### De e-mailmelding voor de hele server inschakelen

U kunt de webinterface van Tableau Services Manager (TSM) of TSM CLI gebruiken zoals hieronder wordt beschreven:

De TSM-webinterface gebruiken

1. Open TSM in een browser:
    
    https://<tsm-computer-name>:8850.
2. Klik op Meldingen op het tabblad Configuratie en klik op E-mailserver.
3. Voer de gegevens van de e-mailserver in.
4. Klik op het tabblad **Gebeurtenissen**.
5. Selecteer onder **Inhoudupdates** de optie **E-mails verzenden wanneer de flow wordt uitgevoerd, encryptietaken of geplande vernieuwingen mislukken**, als dit nog niet standaard is ingeschakeld.
6. Klik op Lopende wijzigingen opslaan nadat u uw configuratiegegevens hebt ingevoerd.
7. Klik op Wijzigingen toepassen en opnieuw starten.

De TSM CLI gebruiken

De meldingswaarden kunnen afzonderlijk worden ingesteld met de opdracht tsm configuration set:

Windows: [tsm-configuratie](https://help.tableau.com/current/server/nl-nl/cli_configuration_tsm.htm#tsm-configuration-set).

Linux: [tsm-configuratie.](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration_tsm.htm#tsm-configuration-set)

#### Meldingswaarden instellen

Gebruik de opdracht tsm configuration set met de volgende syntaxis om

meldingen over mislukte flows in te schakelen en voer de opdracht uit:

`tsm configuration set -k backgrounder.notifications_enabled -v true`

**Opmerking:** hiermee worden e-mailmeldingen ingeschakeld voor zowel mislukte extractvernieuwingen als mislukte flows.

Nadat u klaar bent met het instellen van de waarden, moet u de volgende opdracht uitvoeren:

`tsm pending-changes apply`

Met de opdracht pending-changes apply wordt een prompt weergegeven waarin staat dat Tableau Server opnieuw wordt opgestart als de server actief is. De prompt wordt zelfs weergegeven als de server is gestopt, maar in het geval er geen herstart plaatsvindt. U kunt de prompt onderdrukken met de optie --ignore-prompt, maar dit verandert niets aan het herstartgedrag.

### U configureert als volgt meldingen voor een site:

Scrol op de pagina **Algemeen** onder **Instellingen** naar de instellingen Meldingen beheren en selecteer de meldingstypen die u wilt dat gebruikers van de site ontvangen.

U kunt meldingen als e-mail ontvangen, op de Tableau-site, of in uw Slack-werkruimte als uw beheerder uw site heeft verbonden met Slack. Zie [Referentie voor site-instellingen](https://help.tableau.com/current/server/nl-nl/sites_add.htm) voor meer informatie.

![Meldingscentrum voor siteconfiguratie](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_notification_center22_1.png)

**Opmerking:** configureer uw meldingsinstellingen opnieuw wanneer u een upgrade uitvoert van 2020.4 of lager naar 2021.1 en hoger. Oudere instellingen voor meldingen worden niet automatisch verplaatst naar de instelling Meldingen beheren.

## Volgende stap

[Stap 3: schema's voor flowtaken maken](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_create_schedule_definitions.htm)

### Wie kan dit doen?

Tableau Server-beheerders kunnen instellingen op server- en siteniveau configureren. Tableau-sitebeheerders kunnen instellingen op siteniveau configureren.