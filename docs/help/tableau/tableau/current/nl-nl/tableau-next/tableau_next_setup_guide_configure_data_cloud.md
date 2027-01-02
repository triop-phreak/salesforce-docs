---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c720795ef114643e13a47314dbd83aa11559d295624ac7d576a7e46dfc7196bd
title: "Ga door naar stap 2: Data Cloud configureren en Tableau Next inschakelen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/tableau-next/tableau_next_setup_guide_configure_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_setup_guide_configure_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c2427f871b2d1351469f2e3f4b72f25325a2038196e215974ecb21659f890eb
description: "Step 2 of Tableau Next setup: configure Data 360 and enable Tableau Next."
products:
  - Tableau Next
---
[Doorgaan naar hoofdinhoud](#main-content)

# Ga door naar stap 2: Data Cloud configureren en Tableau Next inschakelen

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

**Wie voert deze stap uit?** Salesforce-beheerder of gebruikers met machtigingssets voor Tableau Next\-beheerder.

**Over deze stap:** Tableau Next gebruikt Data 360 om alle data te hosten en beheren. Nadat Data 360 is geconfigureerd en Tableau Next ingeschakeld, moeten de machtigingen van beide tools aan de gebruikers worden toegewezen.

**Opmerking:** Met deze stap configureert u alleen Data 360, er worden geen data toegevoegd. Data zijn nodig om Tableau Next te kunnen gebruiken. Deze worden later in deze handleiding toegevoegd.

## Tableau Next inschakelen in de Salesforce-configuratie

**Waarom:** met deze stap schakelt u Tableau Next in. Dit is vereist voordat u Tableau Next\-machtigingen, functies en data kunt toevoegen.

Hoe u dit doet

1. Ga naar het vak Snel zoeken in Instellingen, typ `Tableau Next` en selecteer vervolgens Tableau Next instellen.
2. Schakel Tableau Next in.
3. Kies vanuit Tableau Next de optie Beheer in de linkerbenedenhoek.
4. Klik op Instellingen.
5. Schakel de bètaconnectoren in.

Als Tableau Next al is ingeschakeld, is het mogelijk dat iemand in uw organisatie al de optie Marketing Performance voor Marketing Cloud heeft ingesteld.

## Data 360- en Tableau Next\-machtigingssets toewijzen aan gebruikers

**Waarom:** Gebruikers hebben zowel Data 360- als Tableau Next\-machtigingen nodig om toegang te krijgen tot data in Tableau Next. De verschillende machtigingssets voor Tableau Next worden toegewezen aan een vereiste machtigingsset voor Data 360. Hiermee wordt bepaald wat gebruikers kunnen doen in Tableau Next en Data 360. In deze stap wijst u zowel Tableau Next\- als Data 360-machtigingssets toe aan gebruikers.

Zie [Tableau Next\-machtigingssets en licenties](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5) voor informatie over de vereiste licenties voor deze machtigingssets.

<table style="width: 100%;border-top-left-radius: ;border-top-right-radius: ;border-bottom-right-radius: ;border-bottom-left-radius: ;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">De <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-machtigingsset</td><td style="font-weight: bold;">Beschrijving van de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-machtigingsset</td><td style="font-weight: bold;">Vereiste voor Data 360-machtigingsset</td></tr><tr><td>Tableau-beheerder - Onbeperkt</td><td>Geeft toegang tot de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-configuratie en toegang om <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-functies te bewerken in de productieomgeving. Inclusief onbeperkte toegang tot Analytical Insights- en Agentic Analytics-workloads.</td><td>Data Cloud-architect</td></tr><tr><td>Tableau-platformanalist - Onbeperkt</td><td>Staat bewerkingstoegang toe tot <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-functies in productieorganisaties. Inclusief onbeperkte toegang tot Analytical Insights- en Agentic Analytics-workloads.</td><td>Data Cloud-architect</td></tr><tr><td>Tableau-selfservice-analist - Onbeperkt</td><td>Geeft bewerkingstoegang tot <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-functies in persoonlijke organisaties en alleen-lezentoegang in de productieorganisatie. Inclusief onbeperkte toegang tot Analytical Insights- en Agentic Analytics-workloads.</td><td>Data Cloud-gebruiker</td></tr><tr><td>Tableau-selfserviceconsument - Onbeperkt</td><td>Biedt alleen-lezentoegang tot <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-functies. Inclusief onbeperkte toegang tot Analytical Insights- en Agentic Analytics-workloads.</td><td>Data Cloud-gebruiker</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-consument (onbeperkt)</td><td>De gebruiker kan <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-dashboards, werkmappen en statistieken bekijken. Inclusief onbeperkte toegang tot Analytical Insights- en Agentic Analytics-workloads.</td><td>Data Cloud-gebruiker</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-beheerder</td><td>De gebruiker kan <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> instellen en gebruikersmachtigingen toewijzen en heeft bewerkingsrechten voor <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-functies in de productieomgeving.</td><td>Data Cloud-architect</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-platformanalist</td><td>De gebruiker heeft bewerkingsrechten voor <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-functies in de productieomgeving.</td><td>Data Cloud-architect</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-selfservice-analist</td><td>De gebruiker kan <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-dashboards, werkmappen en statistieken bekijken.</td><td>Data Cloud-gebruiker</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-consument</td><td>De gebruiker kan <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-dashboards, werkmappen en statistieken bekijken.</td><td>Data Cloud-gebruiker</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-consument - Beperkt</td><td>De gebruiker heeft alleen-lezentoegang tot de intelligente apps van <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Data Cloud-gebruiker</td></tr><tr><td>Opgenomen <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-app</td><td>. De gebruiker kan vooraf samengestelde <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-analyses bekijken.</td><td>Data Cloud-gebruiker</td></tr></tbody></table>

Hoe u dit doet

Maak een lijst met gebruikers voordat u machtigingen toewijst. Met de bovenstaande tabel kunt u om in kaart brengen welke Tableau Next\-machtigingsset en bijbehorende Data Cloud-machtigingsset elke gebruiker nodig heeft.

1. Ga naar het vak Snel zoeken van de configuratiefunctie, typ `Users` en selecteer Gebruikers.
2. Selecteer een gebruiker en klik op Toewijzingen van machtigingssets.
3. Klik op Toewijzingen bewerken.
4. Selecteer een Tableau Next\-machtigingsset voor die gebruiker in de bovenstaande tabel.
5. Selecteer de machtigingsset Data Cloud-architect en klik op Toevoegen.
6. Selecteer de machtigingsset Tableau Next\-beheerder of Tableau Next\-beheerder - Onbeperkt en klik op Toevoegen.
7. Sla uw werk op.

Herhaal deze stap voor elke gebruiker op uw lijst.

### Gebruikers toevoegen via een machtigingsset

Als u machtigingen aan een groot aantal gebruikers moet toewijzen, kunt u meerdere gebruikers tegelijk aan een machtigingsset toevoegen. Hiervoor moet u gebruikers groeperen op basis van de machtigingssets die ze nodig hebben in Tableau Next en Data 360. Vervolgens moet u deze gebruikers toevoegen aan de machtigingssets van Tableau Next\-platformanalist en Data Cloud-architect.

1. Ga naar het vak Snel zoeken in Instellingen, typ `Permission` en selecteer Machtigingensets.
2. Selecteer de juiste Tableau Next\-machtigingsset.
3. Klik op Toewijzingen beheren.
4. Klik op Toewijzingen toevoegen.
5. Selecteer een of meer gebruikers door het vakje naast hun naam aan te vinken.
6. Klik op Toewijzen.
7. Voer deze stappen nogmaals uit voor dezelfde gebruikers en selecteer daarbij de juiste Data Cloud-machtigingsset.

## U bent klaar!

Gefeliciteerd! U hebt nu Data Cloud en Tableau Next in uw Salesforce-organisatie geïnstalleerd en gebruikers voorzien van Data Cloud- en Tableau Next\-machtigingen. In een vervolgstap gaat u data toevoegen aan Data Cloud. Ga door naar de volgende stap om de functies te configureren die Tableau Next zo bijzonder maken.

_Ga door naar_ [Stap 3: Generatieve AI inschakelen](https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_setup_guide_enable_gen_ai.htm)

## Bronnen

- [Machtigingssets voor Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Databronconfiguratie in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5)
- [Tableau Next\-machtigingssets en licenties](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) en [Een Tableau Next\-machtigingsset toevoegen aan een gebruiker](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)
- Video: [Tableau Next\-beheerdersconfiguratie](https://salesforce.vidyard.com/watch/2uKhbtkYpmmxQ67zkZhGjV)