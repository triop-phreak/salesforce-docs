---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aebb2ac5a9d72dc1f0621f7f871303576b752efb08eed5d675a007fef3cb6985
title: Python-scripts in uw flow gebruiken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_scripts_TabPy.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_scripts_TabPy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b344b5ed0cae2f4a76da5bf40bb2c67e659788565a00848a2c9d3ea7ecda7cf3
description: Use Python scripts via TabPy in a Tableau Prep flow.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Python-scripts in uw flow gebruiken

**Vrijwaring:** dit onderwerp bevat informatie over een product van derden. Hoewel we er alles aan doen om verwijzingen naar de inhoud van derden accuraat te houden, kan de informatie die we hier verstrekken zonder voorafgaande kennisgeving veranderen als Python verandert. Raadpleeg voor de meest recente informatie de Python-documentatie en -ondersteuning.

Python is een veelgebruikte, hoogwaardige programmeertaal voor algemene programmering. Als u Python-opdrachten naar een externe service stuurt via Tableau Prep Builder, kunt u uw opties voor datavoorbereiding eenvoudig uitbreiden door acties uit te voeren zoals het toevoegen van rijnummers, het rangschikken van velden, het invullen van velden en het uitvoeren van andere opschoonwerkzaamheden die u anders zou uitvoeren met behulp van berekende velden.

Om Python-scripts in uw flow op te nemen, moet u een verbinding tussen Tableau en een TabPy-server configureren. Vervolgens kunt u Python-scripts gebruiken om ondersteunde functies toe te passen op data uit uw flow met behulp van een pandas-dataframe. Wanneer u een scriptstap aan uw flow toevoegt en opgeeft welke configuratiegegevens, welk bestand en welke functie u wilt gebruiken, worden de data veilig doorgegeven aan de TabPy-server, worden de expressies in het script toegepast en worden de resultaten geretourneerd als een tabel die u naar behoefte kunt opschonen of uitvoeren.

U kunt flows met scriptstappen uitvoeren in Tableau Server, zolang u een verbinding met uw TabPy-server hebt geconfigureerd. Het uitvoeren van flows met scriptstappen wordt momenteel niet ondersteund in Tableau Cloud. Zie [De Tableau Python-server (TabPy) voor Tableau Server configureren](#TabServer_TabPy) voor informatie over het configureren van Tableau Server.

Zie [Verbindingen met analyse-uitbreidingen configureren](https://help.tableau.com/current/server/nl-nl/config_r_tabpy.htm) voor informatie over het configureren van sites op Tableau Server met analyse-uitbreidingen voor werkmappen.

## Vereisten

Voer de volgende stappen uit om Python-scripts in uw flow op te nemen. Het maken of uitvoeren van flows met scriptstappen wordt momenteel niet ondersteund in Tableau Cloud.

1. Download en installeer [Python](https://www.python.org/downloads/). Download en installeer de meest recente versie van Python voor Linux, Mac of Windows.
2. Download en installeer [TabPy](https://github.com/tableau/TabPy) (de Tableau Python-server). Volg de installatie- en configuratie-instructies voor het installeren van TabPy. Tableau Prep Builder gebruikt TabPy om data uit uw flow via TabPy door te geven als invoer, past uw script toe en stuurt de resultaten vervolgens terug naar de flow.
3. Installeer Pandas. Voer `pip3 install pandas` uit. Voor integratie met Tableau Prep Builder moet u een pandas-dataframe in uw scripts gebruiken.

### De Tableau Python-server (TabPy) voor Tableau Server configureren

Als u in Tableau Server flows met scriptstappen wilt publiceren, maken, bewerken en uitvoeren, moet u een verbinding configureren tussen uw TabPy-server en Tableau Server.

- **Versie 2019.3 en later**: u kunt gepubliceerde flows met scriptstappen uitvoeren in Tableau Server.
- **Versie 2020.4.1 en later**: u kunt flows met scriptstappen maken, bewerken en uitvoeren in Tableau Server.
- **Tableau Cloud**: het maken of uitvoeren van flows met scriptstappen wordt momenteel niet ondersteund.

1. Open de TSM-opdrachtregel/-shell.
2. Voer de volgende opdrachten in om het hostadres, de poortwaarden en de verbindingstime-out in te stellen:
    
    `tsm security maestro-tabpy-ssl enable --connection-type {maestro-tabpy-secure/maestro-tabpy} --tabpy-host <TabPy IP address or host name> --tabpy-port <TabPy port> --tabpy-username <TabPy username> --tabpy-password <TabPy password> --tabpy-connect-timeout-ms <TabPy connect timeout>`
    
    - Selecteer `{maestro-tabpy-secure}` om een beveiligde verbinding in te schakelen of `{maestro-tabpy}` om een onbeveiligde verbinding in te schakelen.
    - Als u `{maestro-tabpy-secure}` selecteert, geeft u het certificaatbestand `-cf<certificate file path>` op in de opdrachtregel.
    - Geef het aantal milliseconden voor `--tabpy-connect-timeout-ms <TabPy connect timeout>` op. Bijvoorbeeld `--tabpy-connect-timeout-ms 900000`.
3. Om de TabPy-verbinding uit te schakelen, voert u de volgende opdracht in:
    
    `tsm security maestro-tabpy-ssl disable`

## Uw Python-script maken

Voeg bij het maken van uw script een functie toe die een pd.DataFrame (pandas-dataframe) specificeert als argument van de functie. Hierdoor worden uw data opgeroepen uit Tableau Prep Builder. U moet de resultaten ook retourneren in een pd.DataFrame (pandas-dataframe) met behulp van ondersteunde datatypen.

Om codering toe te voegen aan een set velden in een flow, kunt u bijvoorbeeld het volgende script schrijven:

def encode(input):     
  le = preprocessing.LabelEncoder()
  Return pd.DataFrame({
    'Opportunity Number' : input\['Opportunity Number'\],
    'Supplies Subgroup Encoded' : le.fit\_transform(input\['Supplies Subgroup'\]),
    'Region Encoded' : le.fit\_transform(input\['Region'\]),
    'Route To Market Encoded' : le.fit\_transform(input\['Route To Market'\]),
    'Opportunity Result Encoded' : le.fit\_transform(input\['Opportunity Result'\]),
    'Competitor Type Encoded' : le.fit\_transform(input\['Competitor Type'\]),
    'Supplies Group Encoded' : le.fit\_transform(input\['Supplies Group'\]),
})

De volgende datatypen worden ondersteund:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Datatype in Tableau Prep Builder</th><th>Datatype in&nbsp;Python</th></tr><tr><td>Tekenreeks</td><td>Standaard UTF-8-tekenreeks</td></tr><tr><td>Decimaal</td><td>Dubbel</td></tr><tr><td>Geh.getal</td><td>Geheel getal</td></tr><tr><td>Booleaans</td><td>Booleaanse waarde</td></tr><tr><td>Datum</td><td>Tekenreeks in ISO_DATE-notatie 'JJJJ-MM-DD' met optionele zone-offset. Bijvoorbeeld: '2011-12-03' is een geldige datum.</td></tr><tr><td>DatumTijd</td><td>Tekenreeks in ISO_DATE_TIME-notatie 'JJJJ-MM-DDT:UU:mm:ss' met optionele zone-offset. Bijvoorbeeld: '2011-12-03T10:15:30+01:00' is een geldige datum.</td></tr></tbody></table>

**Opmerking**: Datum en DatumTijd moeten altijd als een geldige tekenreeks worden geretourneerd.

Als u andere velden wilt retourneren dan de velden die u invoert, moet u een get\_output\_schema-functie in uw script opnemen, die de uitvoer en de datatypen definieert. Anders worden in de uitvoer de velden uit de invoerdata gebruikt. Deze zijn afkomstig uit de stap die voorafgaat aan de scriptstap in de flow.

Gebruik de volgende syntaxis bij het opgeven van de datatypen voor uw velden in get\_output\_schema:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Functie in Python</th><th>Resulterend datatype</th></tr><tr><td>prep_string()</td><td>Tekenreeks</td></tr><tr><td>prep_decimal()</td><td>Decimaal</td></tr><tr><td>prep_int()</td><td>Geheel getal</td></tr><tr><td>prep_bool()</td><td>Booleaanse waarde</td></tr><tr><td>prep_date()</td><td>Datum</td></tr><tr><td>prep_datetime()</td><td>DatumTijd</td></tr></tbody></table>

U kunt vierkante haken gebruiken om toegang te krijgen tot rijen in een dataframe. Enkele haken leveren een Pandas Series op, terwijl dubbele haken een Pandas-dataframe opleveren.

def create\_key(df):
return pd.DataFrame({
"Key": \['12345'\]
})

Het volgende voorbeeld toont de functie get\_output\_schema die is toegevoegd aan het Python-script voor veldcodering:

def get\_output\_schema():       
  return pd.DataFrame({
    'Opportunity Number' : prep\_int(),
    'Supplies Subgroup Encoded' : prep\_int(),
    'Region Encoded' : prep\_int(),
    'Route To Market Encoded' : prep\_int(),
    'Opportunity Result Encoded' : prep\_int(),
    'Competitor Type Encoded' : prep\_int(),
    'Supplies Group Encoded' : prep\_int()
})

## Verbinding maken met uw Tableau Python-server (TabPy)

> [!IMPORTANT]
> 
> **Belangrijk**: met ingang van Tableau Prep Builder versie 2020.3.3 kunt u uw serververbinding eenmaal configureren vanuit het bovenste Help\-menu in plaats van uw verbinding per flow in te stellen in de Script-stap door op Verbinding maken met Tableau Python-server (TabPy) te klikken en uw verbindingsgegevens in te voeren. U moet uw verbinding met dit nieuwe menu opnieuw configureren voor alle flows die zijn gemaakt in een oudere versie van Tableau Prep Builder, wanneer u ze opent in versie 2020.3.3.

1. Selecteer Help > Instellingen en prestaties > Verbindingen van analyse-uitbreiding beheren.
2. Selecteer Tableau Python-server (TabPy) in de vervolgkeuzelijst Selecteer een Analytics-extensie.
    
    ![Het aanmeldingsformulier voor de installatie van Analytics Extension Connection.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_scripts_tabpy_signin.png)
3. Voer uw referenties in:
    - Poort 9004 is de standaardpoort voor TabPy.
    - Als de server om referenties vraagt, voer dan een gebruikersnaam en wachtwoord in.
    - Als de server SSL-codering gebruikt, schakelt u het selectievakje 'SSL vereisen' in en klikt u vervolgens op de link Geen aangepast configuratiebestand opgegeven om een certificaat voor de verbinding te selecteren. Dit is het certificaatbestand van uw SSL-server.
        
        **Opmerking**: Tableau Prep Builder biedt geen mogelijkheid om de verbinding te testen. Als er een probleem met de verbinding is, verschijnt er een foutmelding.

## Een script toevoegen aan uw flow

Start uw TabPy-server en voer de volgende stappen uit:

**Opmerking**: TabPy vereist Tornado-pakket versie 5.1.1 om te kunnen draaien. Als bij het starten van TabPy een foutmelding verschijnt waarin wordt meegedeeld dat 'tornado.web' niet het kenmerk 'asynchronous' heeft, voert u `pip list` uit via de opdrachtregel om te controleren welke versie van Tornado is geïnstalleerd. Als een andere versie is geïnstalleerd, download dan het [Tornado-pakket versie 5.1.1](https://pypi.org/project/tornado/5.1.1/#files). Voer vervolgens `pip uninstall tornado` uit om uw huidige versie te verwijderen, gevolgd door `pip install tornado==5.1.1` om de vereiste versie te installeren.

1. Open Tableau Prep Builder en klik op de knop Verbinding toevoegen ![Een knop om een dataverbinding toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addconnection.png).
    
    Ga in webauthoring naar de Startpagina en klik op Maken > Flow, of ga naar de pagina Verkennen en klik op Nieuw > Flow. Klik vervolgens op Verbinding maken met data.
2. Selecteer in de lijst met connectors het bestandstype of de server waarop uw data worden gehost. Voer indien gevraagd de gegevens in die nodig zijn om u aan te melden en toegang te krijgen tot uw data.
3. Klik op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) en selecteer Script toevoegen in het contextmenu.
    
    ![Voeg een script toe aan Tableau Prep.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_script_add.png)
4. Selecteer in de sectie Verbindingstype van het deelvenster Script de optie Tableau Python-server (TabPy).
    
    ![prep\_scripts\_python2.png](/tableau/current/nl-nl/prep/nl-nl/Img/prep_scripts_python2.png)
5. Klik in de sectie Bestandsnaam op Bladeren om uw scriptbestand te selecteren.
6. Voer de Functienaam in en druk op Enter om uw script uit te voeren.
    
    ![Een script om de instellingen voor het verbindingstype in te stellen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_scripts_python_pane.png)