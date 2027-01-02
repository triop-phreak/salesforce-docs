---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53d22f29c2add5e26da9a313fb2a52fdf9e434c10029b80c733d506bc24fd850
title: Uitvoerbestanden van een flow vernieuwen vanaf de opdrachtregel
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_run_commandline.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9fa54e0511bfaeb3f495156bd7a649cc19ad184c4e29596b5509338225b9266
description: Refresh flow output files from the command line in Tableau Prep Builder.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uitvoerbestanden van een flow vernieuwen vanaf de opdrachtregel

_Alleen ondersteund in Tableau Prep Builder._

Als u de uitvoer van een flow wilt vernieuwen, kunt u de flow uitvoeren vanaf de opdrachtregel, in plaats van vanuit Tableau Prep Builder. Met deze methode kunt u één flow tegelijk uitvoeren. Deze optie is beschikbaar op zowel Windows- als Mac-computers waarop Tableau Prep Builder is geïnstalleerd.

Zie [Tableau Prep-opdrachtregelreferentie](https://help.tableau.com/current/prep/nl-nl/prep_command_line_reference.htm) voor een lijst met alle opdrachtregelopties die in Tableau Prep worden ondersteund.

**Opmerking**: Als u Licentiebeheer op basis van inloggen (LBLM) gebruikt, zorg er dan voor dat u Tableau Prep regelmatig opent en u aanmeldt bij de Tableau Server-omgeving of Tableau Cloud-site die u hebt gebruikt om te activeren. Anders kan de lease verlopen en kunnen de flows die via de opdrachtregel worden uitgevoerd, mislukken. U kunt ook contact opnemen met uw beheerder om de leaseduur te wijzigen naar de maximale lengte. Zie [Licentiebeheer op basis van inloggen](https://help.tableau.com/current/server/nl-nl/license_lblm.htm) voor meer informatie.

**Beperkingen van de connector:**

- **JDBC- of ODBC-connectors**: Flows die deze connectors bevatten, kunnen vanaf versie 2019.2.3 vanaf de opdrachtregel worden uitgevoerd.
- **Cloudconnectors**: Flows die cloudconnectors bevatten, zoals Google BigQuery, kunnen niet vanaf de opdrachtregel worden uitgevoerd. Voer in plaats daarvan de flow handmatig uit, of volgens een schema in Tableau Server of Tableau Cloud met behulp van Tableau Prep Conductor. Zie [Flowdata actueel houden](https://help.tableau.com/current/prep/nl-nl/prep_conductor_overview.htm) voor meer informatie.
- **Authenticatie via eenmalige aanmelding**: U kunt geen flows vanaf de opdrachtregel uitvoeren als u authenticatie via eenmalige aanmelding toepast. In plaats daarvan kunt u de flows uitvoeren vanaf Tableau Prep Builder.
- **Multi-factor authenticatie**: De Tableau Prep-CLI (Command Line Interface) biedt geen ondersteuning voor Tableau met multi-factor authenticatie (MFA). Zie [Kan Tableau Prep-flow niet publiceren via de opdrachtregel nadat MFA in Tableau Cloud is ingeschakeld](https://help.salesforce.com/s/articleView?id=001534203&type=1) in de Tableau-knowledgebase voor meer informatie.

Bij Windows-computers kunt u dit proces ook plannen met behulp van Windows Task Scheduler. Zie [Task Scheduler](https://docs.microsoft.com/en-us/windows/desktop/taskschd/task-scheduler-start-page) in de online Help-functie van Microsoft voor meer informatie.

Wanneer u flows uitvoert vanaf de opdrachtregel, vernieuwt Tableau Prep Builder alle uitvoer voor de flow op basis van de instellingen voor de uitvoerstappen die zijn opgegeven in Tableau Prep Builder. Zie [Data-extractbestanden en gepubliceerde databronnen maken](https://help.tableau.com/current/prep/nl-nl/prep_save_share.htm#Extract) voor informatie over hoe u uw uitvoerlocaties kunt specificeren. Zie [Schrijfopties configureren](https://help.tableau.com/current/prep/nl-nl/prep_incremental_refresh.htm#flow-writeoptions) voor informatie over het instellen van uw schrijfopties (versie 2020.2.1 en later).

## Voordat u de flow uitvoert

Als u de flow vanaf de opdrachtregel wilt uitvoeren, hebt u beheerdersrechten nodig op de computer waarop u de flow uitvoert. Ook hebt u de volgende informatie nodig:

- Het pad waar Tableau Prep Builder is geïnstalleerd.
- Als u verbinding maakt met databases en uitvoerbestanden publiceert naar een server of een database (versie 2020.3.1 en later), maak dan een .json-bestand met alle vereiste referenties.
- Het pad waar het Tableau Flow-bestand (.tfl) zich bevindt.

### Vereisten voor het .json-bestand voor referenties

**Opmerking:** Er zijn geen .json-bestanden met referenties vereist als de flow verbinding maakt met en uitvoer levert naar lokale bestanden, bestanden die zijn opgeslagen op een netwerkshare of invoerbestanden die gebruikmaken van Windows-verificatie (SSPI). Zie [SSPI-model](https://docs.microsoft.com/en-us/windows/desktop/SecAuthN/sspi-model) in de online-Help van Microsoft voor meer informatie over Windows-verificatie.

Tableau Prep Builder gebruikt informatie uit het flowbestand en uit het .json-bestand met referenties om de flow uit te voeren wanneer u externe verbindingen hebt. De databasenaam voor uw externe verbindingen en de projectnaam voor uw uitvoerbestanden komen bijvoorbeeld uit de flow, terwijl de servernaam en de aanmeldingsgegevens uit het .json-bestand met referenties komen.

- Als u het bestand opnieuw wilt kunnen gebruiken, plaats het dan in een map waar het niet wordt overschreven door het installatieproces van Tableau Prep Builder.
- Als u een flow uitvoert die een van de volgende elementen bevat, moet u een .json-bestand opnemen met de referenties die nodig zijn om verbinding te maken.
    - Maakt verbinding met databasebestanden of gepubliceerde databronnen.
    - De uitvoer wordt op een server of in een database gepubliceerd (versie 2020.3.1 en later).
    - De flow bevat scriptstappen voor Rserve of TabPy. Het .json-bestand moet de referenties bevatten die nodig zijn om verbinding te maken met deze services. Raadpleeg de onderstaande matrixvereisten voor uw versie voor meer informatie.
- De referenties die u in uw flow hebt opgegeven, moeten overeenkomen met de referenties in uw .json-bestand. Anders kan de flow niet worden uitgevoerd.
- Wanneer u het proces uitvoert, worden de hostnaam, poort en gebruikersnaam gebruikt om de overeenkomende verbinding te vinden in het Tableau-flowbestand (.tfl). Deze worden bijgewerkt voordat het proces wordt uitgevoerd. De poort-ID en site-ID zijn optioneel als uw verbindingen deze informatie niet nodig hebben.
- Als u verbinding maakt met een gepubliceerde databron, moet u de hostnaam, contentUrl en poort (80 voor http en 443 voor https) opnemen in de invoerverbindingen. De hostnaam is vereist om de overeenkomende verbinding in het Tableau-flowbestand (.tfl) te vinden, en de contentUrl en poort worden gebruikt om de verbinding met de server tot stand te brengen.
- Als u verbinding maakt met Tableau Cloud, moet u de poort (80 of 443) opnemen in de invoerverbindingen voor de pod waarmee u verbinding maakt. Zorg ervoor dat u in de URI voor serververbindingen het bijbehorende pod-voorvoegsel opneemt, samen met online.tableau.com. Zie [Tableau Bridge-verbindingen met Tableau Cloud](https://help.tableau.com/current/online/nl-NL/to_keep_data_fresh.htm#tableau-bridge-connections-to-tableau-online) in de Help van Tableau Cloud voor meer informatie over Tableau Cloud.
- (versie 2021.4.1 en later) Als u parameters in uw flow opneemt, kunt u een .json-bestand voor het overschrijven van parameters maken en dat opnemen in de opdrachtregel. Zo kunt u de huidige standaardwaarden voor parameters wijzigen. Zie [Flows uitvoeren die parameterwaarden bevatten](#flow_parameters) voor meer informatie.

Afhankelijk van uw Tableau Prep Builder\-versie, is de notatie voor uw referenties mogelijk anders. Klik op het onderstaande tabblad om de juiste referentie-indeling voor uw Tableau Prep Builder\-versie te bekijken.

Geef uw server- of databasereferenties op (of beide), afhankelijk van uw verbindingen. Wanneer uw flow verbinding maakt met dezelfde server of database en daar ook uitvoer naar levert, hoeft u slechts één blok op te nemen in het .json-bestand. Als u verbinding maakt met een server of database die andere referenties gebruikt, gebruikt u een door komma's gescheiden matrix.

<table class="simple-table"><colgroup><col style="width: 264px;"><col><col></colgroup><tbody><tr><th>Serververbindingen</th><th>Dataverbindingen</th><th>Rserver- of Tableau Python-verbindingen</th></tr><tr><td><p>Naam van verbindingsblok: 'tableauServerConnections'</p><p>Neem de volgende data op in de matrix:</p><ul><li>serverUrl (servernaam) Voor Tableau Cloud voegt u het bijbehorende pod-voorvoegsel toe, samen met online.tableau.com. Bijvoorbeeld 'https://10az.online.tableau.com'</li><li>contentUrl (Site-ID. Dit staat na /site/ in de URL voor Tableau Server of Tableau Cloud. Bijvoorbeeld 'https://my.server/#/site/mysite' ingesteld <code>"contentUrl": "mysite"</code>.))</li><li>port (poort-ID)</li><li>username (gebruikersnaam)</li><li>password (wachtwoord)</li></ul></td><td><p>Naam van verbindingsblok: 'databaseConnections'</p><p>Neem de volgende data op in de matrix:</p><ul><li>hostname (servernaam)</li><li>port (poort-ID)</li><li>username (gebruikersnaam)</li><li>password (wachtwoord)</li></ul></td><td><p>Voeg deze matrix alleen toe als uw flow scriptstappen voor R of TabPy bevat.</p><p>Naam van verbindingsblok: 'extensions'</p><p>Neem de volgende data op in de matrix:</p><ul><li>extensionName: Specificeer <code>"rSupport"</code> of <code>"pythonSupport"</code></li><li>regulier: Voeg 'host' en 'port' toe. Indien van toepassing kunt u ook 'username' of 'sslCertificate' opnemen (inhoud van uw openbare .pem-bestand gecodeerd als base64-tekenreeks).</li><li>gevoelig: Voeg 'password' toe als u er een gebruikt. Anders moet u een lege matrix toevoegen.</li></ul></td></tr></tbody></table>

**Opmerking**: ContentURL is altijd vereist in het .json-bestand voor serververbindingen. Als u verbinding maakt met een standaardsite, bijvoorbeeld 'https://my.server/#/site/', stelt u ContentUrl in op leeg. Bijvoorbeeld: `"contentUrl": ""`

### Flows uitvoeren die parameterwaarden bevatten

_Ondersteund in Tableau Prep Builder-versie 2021.4.1 en hoger._

Als u flows die parameterwaarden bevatten, wilt uitvoeren vanaf de opdrachtregel, kunt u een (.json)-bestand voor het overschrijven van parameters maken met daarin de parameterwaarden die u wilt toepassen. Deze waarden overschrijven de huidige (standaard)waarden die voor de parameters zijn gedefinieerd.

Dit is een afzonderlijk bestand van uw credentials.json-bestand met de namen en waarden van uw parameters.

**Opmerking**: Vanaf versie 2022.1.1 hoeven parameterwaarden niet meer tussen aanhalingstekens te worden geplaatst. In eerdere versies moeten alle namen en waarden van parameters aanhalingstekens bevatten.

**Voorbeeld**:

{
    "Parameter 1": Value 1,
    "Number Parameter": 40,
    "Boolean Parameter": True
}				

Wanneer u de flow uitvoert, voegt u -p --parameters en de naam van uw bestand toe aan de opdrachtregel.

**Voorbeelden:**

**Windows**

```
 "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl" -p|--parameters parameters.override.json
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl -p|--parameters parameters.override.json
```

### Voorbeelden

In dit gedeelte worden verschillende voorbeelden van referentiebestanden weergegeven die u kunt maken met behulp van de .json-referentievereisten.

#### Verbinding maken met een server

In dit voorbeeld ziet u een .json-referentiebestand dat verbinding maakt met en uitvoer levert naar een serververbinding die dezelfde referenties gebruikt:

{
 "tableauServerConnections":\[
   {
    "serverUrl":"https://my.server",
    "contentUrl": "mysite",
    "port":443,
    "username": "jsmith",
    "password": "passw0rd$"
   }
 \]
}				

#### Verbinding maken met een serververbinding en uitvoer naar een databaseverbinding

In dit voorbeeld ziet u een .json-referentiebestand dat verbinding maakt met een serververbinding en uitvoer levert naar een databaseverbinding:

{
 "tableauServerConnections":\[
   {
    "serverUrl":"https://my.server",
    "contentUrl": "mysite",
    "port":443,
    "username": "jsmith",
    "password": "passw0rd$"
   }
\],
 "databaseConnections":\[
   {
    "hostname":"example123.redshift.amazonaws.com",
    "port":"5439",
    "username":"jsmith",
    "password":"p@s$w0rd!"
   }
 \]
}

#### Flow omvat Rserve- en TabPy-scriptverbindingen en uitvoer naar een databaseverbinding

In dit voorbeeld ziet u een .json-referentiebestand met Rserve- en Tabpy-referenties en uitvoer naar een databaseverbinding:

{
 "extensions": \[
    {
	  "extensionName": "rSupport",
	  "regular": {
		"host": "localhost",
		"port": "9000",
		"username": "jsmith"
	},
	"sensitive": {	
	  "password": "pwd"	
	}
   },
   {
	"extensionName": "pythonSupport",
	"regular": {
	  "host": "localhost",
	  "port": "9000"
	},
	"sensitive": {
	}
   }
 \],										
 "databaseConnections":\[
   {
    "hostname":"example123.redshift.amazonaws.com",
    "port": "5439",
    "username": "jsmith",
    "password": "p@s$w0rd!"
   },
   {
    "hostname":"mysql.mydb.tsi.lan",
    "port": "3306",
    "username": "jsmith",
    "password": "mspa$$w0rd"
   }
 \]
}			

#### Verbinding maken met en uitvoeren naar verschillende databaseverbindingen

In dit voorbeeld ziet u een .json-referentiebestand dat verbinding maakt met en uitvoer levert naar verschillende databaseverbindingen:

{
 "databaseConnections":\[
{
  "hostname":"example123.redshift.amazonaws.com",
  "port": "5439",
  "username": "jsmith",
  "password": "p@s$w0rd!"
 },
 {
   "hostname":"mysql.mydb.tsi.lan",
   "port": "3306",
   "username": "jsmith",
   "password": "mspa$$w0rd"
  }
 \]
}			

Voer een matrix in voor uw invoer- en uitvoerverbindingen.

**Opmerking**: Als u Tableau Prep Builder versie 2018.2.2 tot en met 2018.3.1 gebruikt, moet u altijd de matrixen 'inputConnections' en 'outputConnections' opnemen, zelfs als de flow geen externe verbindingen voor invoer of uitvoer heeft. Laat deze matrixen gewoon leeg. Als u Tableau Prep Builder versie 2018.3.2 en hoger gebruikt, hoeft u de lege matrixen niet op te nemen.

<table class="simple-table"><colgroup><col style="width: 260px;"><col><col></colgroup><tbody><tr><th>Invoerverbindingen</th><th>Uitvoerverbindingen</th><th>Rserver- of Tableau Python-verbindingen</th></tr><tr><td><ul><li>hostname (servernaam)</li><li>contentURL (altijd vereist voor gepubliceerde databronnen.) Zie <span class="uicontrol">Uitvoerverbindingen</span> (voor beschrijving.)</li><li>port (poort-ID)</li><li>username (gebruikersnaam)</li><li>password (wachtwoord)</li></ul></td><td><ul><li>serverUrl</li><li>contentUrl (Site-ID. Dit staat na /site/ in de URL voor Tableau Server of Tableau Cloud. Bijvoorbeeld 'https://my.server/#/site/mysite' ingesteld <code>"contentUrl": "mysite"</code>.)</li><li>username (gebruikersnaam)</li><li>password (wachtwoord)</li></ul></td><td><p>Voeg deze matrix alleen toe als uw flow scriptstappen voor R of TabPy bevat waarvoor een wachtwoord vereist is.</p><ul><li>extensionName: Specificeer <code>"rSupport"</code> of <code>"pythonSupport"</code></li><li>referenties: Inclusief 'password'.</li></ul></td></tr></tbody></table>

### Voorbeelden

In dit gedeelte worden twee verschillende voorbeelden van referentiebestanden weergegeven die u kunt maken met behulp van de .json-referentievereisten.

#### Verbinding maken met een gepubliceerde databron

Dit voorbeeld toont een .json-referentiebestand dat verbinding maakt met een gepubliceerde databron en data naar een server stuurt die een site-ID bevat

**Opmerking**: Als de inputConnection of outputConnection de standaardsite gebruikt, bijvoorbeeld 'https://my.server/#/site/', stelt u ContentUrl in op leeg. Bijvoorbeeld: `"contentUrl": ""`

{ 
  "inputConnections":\[
    {
     "hostname":"https://my.server",
     "contentUrl": "mysite",
     "port":443,								
     "username": "jsmith",
     "password": "passw0rd$"
    }
 \],
  "outputConnections":\[
    {
     "serverUrl":"https://my.server",
     "contentUrl":"mysite",
     "username":"jsmith",
     "password":"passw0rd$"
    }
 \]
}

#### Verbinding maken met twee databases

In dit voorbeeld ziet u een .json-referentiebestand dat verbinding maakt met MySQL en Oracle en data met een site-ID naar een server stuurt.

{ 
  "inputConnections":\[
    {
     "hostname":"mysql.example.lan",
     "port":1234,
     "username": "jsmith",				
     "password": "passw0rd"
  },
    {
     "hostname":"Oracle.example.lan",
     "port":5678,
     "username": "jsmith",				
     "password": "passw0rd" 
  }
\], 
  "outputConnections":\[
    {
     "serverUrl":"http://my.server",
     "contentUrl":"mysite",
     "username":"jsmith",
     "password":"passw0rd$"
    } 
  \]
}

#### Flow bevat scriptstappen voor Rserve en TabPy en maakt verbinding met een database

In dit voorbeeld ziet u een .json-referentiebestand met het wachtwoord voor de services Rserve en TabPy, dat verbinding maakt met MySQL.

{ 
  "inputConnections":\[
    {
     "hostname":"mysql.example.lan",
     "port":1234,
     "username": "jsmith",				
     "password": "passw0rd"
  }
\], 
  "extensions":\[
    {
     "extensionName":"rSupport",
     "credentials":{
     "password":"pwd",
    }
  },
   {
	"extensionName" : "pythonSupport",
	"credentials": {
	"password": "pwd"
	}
   } 
  \]
}

### Tips voor het maken van uw referentiebestand

Om fouten bij het uitvoeren van de flow te voorkomen, moet u ervoor zorgen dat uw referentiebestand aan de volgende richtlijnen voldoet:

- Als u Tableau Prep Builder versie 2018.2.2 tot en met 2018.3.1 gebruikt, moet u altijd de matrixen 'inputConnections' en 'outputConnections' opnemen, zelfs als de flow geen externe verbindingen voor invoer of uitvoer heeft. Laat deze matrixen gewoon leeg.
    
    Als u Tableau Prep Builder versie 2018.3.2 en hoger gebruikt, hoeft u de lege matrix niet op te nemen.
    
    - Geen externe verbinding voor invoer? Voeg deze syntaxis toe bovenaan het .json-bestand
        
        {
         "inputConnections":\[
          \],
    - Geen externe verbinding voor uitvoer? Voeg deze syntaxis toe onderaan het .json-bestand
    
    "outputConnections":\[
      \]
    }
- Er is geen poort-ID voor uw invoerverbinding, of de poort is opgegeven als onderdeel van de servernaam.
    
    Als er geen poort-ID voor uw verbinding is, neem dan geen`"port":xxxx,`\-referentie op in het .json-bestand, zelfs niet `"port": ""`. Als de poort-ID is opgenomen in de servernaam, neem de poort-ID dan op in de hostnaam. Bijvoorbeeld: `"hostname": "mssql.example.lan,1234"`
- Als u verwijst naar de `"serverUrl":` moet u geen '/' opnemen aan het einde van het adres. Gebruik bijvoorbeeld `"serverUrl": "http://server"`, maar niet `"serverUrl": "http://server/"`.
- Als u meerdere invoer- of uitvoerverbindingen hebt, moet u de referenties voor elke verbinding in het bestand opnemen.
- Als u verbinding maakt met gepubliceerde databronnen, zorg er dan voor dat u de hostnaam en contentUrl in de invoerverbindingen opneemt.

## De flow uitvoeren

> [!IMPORTANT]
> 
> **Belangrijk**: De onderstaande voorbeelden bevatten de naamswijziging voor 'Tableau Prep' versie 2019.1.2 naar 'Tableau Prep Builder'. Als u een eerdere versie van het product gebruikt, gebruikt u in plaats daarvan 'Tableau Prep'.

1. Open de opdrachtprompt of terminalopdrachtprompt (MacOS) als beheerder.
2. Voer een van de volgende opdrachten uit met de onderstaande syntaxis.
    
    - De flow maakt verbinding met lokale bestanden of bestanden die zijn opgeslagen op een netwerkshare en publiceert naar lokale bestanden, bestanden die zijn opgeslagen op een netwerkshare, of de flow maakt gebruik van Windows-verificatie:
        
        **Opmerking**: Als u verbinding maakt met of uitvoer uitvoert naar bestanden die zijn opgeslagen op een netwerkshare, gebruikt u de UNC-indeling voor het pad: \\\\server\\pad\\bestandsnaam. Er kan geen wachtwoordbeveiliging worden toegepast.
        
        **Windows**
        
        ```
         "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl"
        ```
        
        **Mac**
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl
        ```
    - De flow maakt verbinding met databases of publiceert op een server:
        
        **Windows**
        
        ```
        "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -c "path\to\[your credential file name].json" -t "path\to\[your flow file name].tfl"
        ```
        
        **Mac**
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl
        ```
    - Het flowbestand of het referentiebestand wordt opgeslagen op een netwerkshare (gebruik de UNC-indeling voor het pad: \\\\server\\pad\\bestandsnaam):
        
        **Windows**
        
        ```
        "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -c "\server\path\[your credential file name].json" -t "\server\path\[your flow file name].tfl"
        ```
        
        **Mac:** Koppel de netwerkshare aan /Volumes in Finder zodat deze permanent is en gebruik vervolgens `/Volumes/.../[your file]` om het pad op te geven:
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c /Volumes/.../[your credential file name].json -t path/to/[your flow file name].tfl
        ```

Zie [Veelvoorkomende fouten bij gebruik van de opdrachtregel om flows uit te voeren](https://help.tableau.com/current/prep/nl-nl/prep_troubleshoot.htm#cli_common_errors) voor meer informatie over veelvoorkomende fouten en oplossingen.

## De flow uitvoeren met incrementeel vernieuwen ingeschakeld

_Ondersteund in Tableau Prep Builder versie 2020.2.1 en later, en op internet vanaf versie 2020.4. Incrementele vernieuwing wordt momenteel niet ondersteund bij het schrijven van flowuitvoer naar Microsoft Excel._

Als Tableau Prep Conductor niet is ingeschakeld op uw server om uw flow-uitvoeringen te plannen, kunt u uw flow uitvoeren met behulp van incrementele vernieuwing vanaf de opdrachtregel. Voeg eenvoudig de parameter `--incrementalRefresh` toe aan uw opdrachtregel zoals in het onderstaande voorbeeld.

**Windows**

```
 "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat --incrementalRefresh -t "path\to\[your flow file name].tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --incrementalRefresh -t path/to/[your flow file name].tfl
```

Als incrementele vernieuwing is ingeschakeld in de invoerstappen in uw flow en de parameters voor incrementele vernieuwing correct zijn geconfigureerd, doet Tableau Prep Builder het volgende:

- Alle invoerflows in de flow waarvoor incrementele vernieuwing is ingeschakeld, voeren alle bijbehorende uitvoerflows uit met incrementele vernieuwing.
- Als er geen invoer in de flow is waarvoor incrementele vernieuwing is ingeschakeld, worden alle uitvoerdata uitgevoerd met volledige vernieuwing. Er verschijnt een bericht met de details van de vernieuwingsmethode.
- Als incrementele vernieuwing is ingeschakeld voor sommige invoerdata in de flow, worden de bijbehorende uitvoerdata uitgevoerd met incrementele vernieuwing. De overige uitvoer wordt uitgevoerd met volledige vernieuwing en er verschijnt een bericht met de details van de vernieuwingsmethode.

Zie [Flowdata vernieuwen met incrementele vernieuwing](https://help.tableau.com/current/prep/nl-nl/prep_incremental_refresh.htm) voor meer informatie over het configureren van flows om incrementele vernieuwing te gebruiken[Flowdata vernieuwen met incrementele vernieuwing](https://help.tableau.com/current/prep/nl-nl/prep_incremental_refresh.htm)

## Opdrachtopties

Als u de Help-opties wilt bekijken, voegt u `-h` toe in de opdrachtregel.

<table class="simple-table"><tbody><tr><th style="text-align: left;">Opdrachtopties</th><th style="text-align: left;">Beschrijving</th><th style="text-align: left;">Opmerkingen</th></tr><tr><td><code>-c</code> , <code>--connections &lt;arg&gt;</code></td><td>Het verbindingspad naar het referentiebestand.</td><td>Vereist het pad naar de locatie waar het referentiebestand zich bevindt.</td></tr><tr><td><code>-d</code>, <code>--debug</code></td><td>Debug het flowproces.</td><td>Voeg deze optie toe om meer informatie te bekijken en zo een probleem met het vernieuwen van de flow te verhelpen. Logbestanden worden opgeslagen in: <code>My Tableau Prep Builder Repository\Command Line Repository\Logs</code></td></tr><tr><td><code>-dsv</code>,<code> --disableSslValidation</code></td><td>SSL-validatie uitschakelen</td><td>Voer de flow uit zonder certificaatvalidatie uit te voeren. Wanneer u deze optie uitvoert op MacOS, kan er een dialoogvenster verschijnen waarin u wordt gevraagd om de gebruikersnaam en het wachtwoord van de sleutelketen in te voeren. Vanaf Tableau Prep Builder versie 2019.3.2 kunt u deze extra parameter doorgeven om dit dialoogvenster uit te schakelen. Bijvoorbeeld: /<code>Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -dsv -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></td></tr><tr><td><code>-h</code>, <code>--help</code></td><td>Bekijk de Help-functie voor syntaxisopties.</td><td><p>De Help-optie of een syntaxisfout geeft de volgende informatie weer:</p><pre xml:space="preserve">usage: tableau-prep-cli [-c &lt;arg&gt;] [-d]  [-h] [-t &lt;arg&gt;]</pre><pre xml:space="preserve">-c,--connections &lt;arg&gt;        Path to a file with all connection information</pre><pre xml:space="preserve">-d,--debug                    This option is for debugging</pre><pre xml:space="preserve">-dsv,--disableSslValidation   Disable SSL validation</pre><pre xml:space="preserve">-h,--help                     Print usage message</pre><pre xml:space="preserve">-inc,--incrementalRefresh     Run incremental refresh for all outputs that are configured to support it</pre><pre xml:space="preserve">-t,--tflFile &lt;arg&gt;            The Tableau Prep Builder flow file	</pre></td></tr><tr><td><code>-inc</code>, <code>--incrementalRefresh</code></td><td>Voer een incrementele vernieuwing uit voor alle uitvoer die hiervoor geconfigureerd is.</td><td><p>Voeg deze optie toe om incrementele vernieuwing uit te voeren voor alle invoer die hiervoor is geconfigureerd. Dankzij incrementele vernieuwing kan Tableau Prep Builder alleen nieuwe rijen ophalen en verwerken in plaats van alle rijen in een flow.</p><p>De configuratie-instellingen voor incrementele vernieuwing in de invoerstappen bepalen welke flowuitvoer incrementeel kan worden uitgevoerd. Alle andere uitvoer wordt uitgevoerd met een volledige vernieuwing en er verschijnt een bericht met de details van de vernieuwingsmethode.</p><p>Zie <a href="https://help.tableau.com/current/prep/nl-nl/prep_incremental_refresh.htm" class="xref">Flowdata vernieuwen met incrementele vernieuwing</a> voor meer informatie over het uitvoeren van flows met behulp van incrementele vernieuwing.</p></td></tr><tr><td><code>-t</code>, <code>--tflFile &lt;arg&gt;</code></td><td>Het .tfl-flowbestand</td><td>Vereist het pad naar de locatie waar het .tfl-flowbestand zich bevindt.</td></tr><tr><td><code>-p</code>, <code>--parameters	</code></td><td>De parameters overschrijven het .json-bestand</td><td>Voeg dit bestand toe als u de huidige (standaard)waarden voor de parameters die op uw flow worden toegepast, wilt overschrijven. Zie <a href="https://help.tableau.com/current/prep/nl-nl/prep_parameters.htm" class="xref">Parameters in flows maken en gebruiken</a> voor meer informatie over het gebruik van flowparameters.</td></tr></tbody></table>

## Syntaxis: voorbeelden

De onderstaande opdrachtregels tonen vier verschillende voorbeelden voor het uitvoeren van een flow met behulp van de volgende criteria:

- **Tableau Prep Builder-versie**: 2022.1.1
    
    > [!IMPORTANT]
    > 
    > **Belangrijk**: De onderstaande voorbeelden omvatten de naamswijziging voor Tableau Prep versie 2019.1.2 naar Tableau Prep Builder. Als u een eerdere versie van het product gebruikt, gebruikt u in plaats daarvan 'Tableau Prep'.
- **Flownaam**: Flow1.tfl
- **Flowlocatie**: C:\\Users\\jsmith\\Documents\\My Tableau Prep Builder Repository\\Flows
- **Naam van referentiebestand**: Flow 1.json
- **Locatie van referentiebestand**: C:\\Users\\jsmith\\Desktop\\Flow credentials
- **Locatie van referentiebestand dat is opgeslagen op een netwerkshare**: \\tsi.lan\\files\\Flow credentials

#### De flow maakt verbinding met en wordt gepubliceerd naar lokale bestanden

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### De flow maakt verbinding met en publiceert naar lokale bestanden en gebruikt de korte vorm voor incrementele vernieuwing

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -inc -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -inc -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### De flow maakt verbinding met databases en wordt gepubliceerd op een server

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -c "\C:\Users\jsmith\Desktop\Flow credentials\Flow1.json" -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -c /Users/jsmith/Desktop/Flow\ credentials/Flow1.json -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### De flow wordt gepubliceerd op een server en het referentiebestand wordt opgeslagen op een netwerkshare

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -c "\\tsi.lan\files\Flow credentials\Flow1.json" -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -c /Volumes/files/Flow\ credentials/Flow1.json -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```