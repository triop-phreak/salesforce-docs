---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89df28e9964702172419ff6108ec05d31ba494fab011ec0ea12470c78ca3eec2
title: Uppdatera flödesutdatafiler från kommandoraden
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_run_commandline.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_run_commandline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9261c041d2160a3148b8d11642dd6dbf13cae15f294190bef0db02c4751983ab
description: Refresh flow output files from the command line in Tableau Prep Builder.
---
[Hoppa till huvudinnehåll](#main-content)

# Uppdatera flödesutdatafiler från kommandoraden

_Stöds endast i Tableau Prep Builder._

Du kan köra ditt flöde från kommandoraden för att uppdatera flödet i stället för att köra flödet från Tableau Prep Builder. Med denna metod kan du köra ett flöde i taget. Detta alternativ är tillgängligt både på Windows- och Mac-datorer med Tableau Prep Builder installerat.

En lista över alla kommandoradsalternativ som stöds i Tableau Prep finns i [Kommandoradsreferens för Tableau Prep](https://help.tableau.com/current/prep/sv-se/prep_command_line_reference.htm).

**Obs!** Om du använder inloggningsbaserad licenshantering (LBLM) ser du till att du öppnar Tableau Prep regelbundet och loggar in på Tableau Server-miljön eller Tableau Cloud-platsen som du använde för aktivering. Annars kan leasingavtalet löpa ut, vilket gör att flöden som körs via kommandoraden inte fungerar. Du kan även kontakta din administratör och ändra din leasingperiod till maximal längd. Mer information finns i [Inloggningsbaserad licenshantering](https://help.tableau.com/current/server/sv-se/license_lblm.htm).

**Anslutningsbegränsningar:**

- **JDBC- eller ODBC-anslutningar**: Flöden som innehåller dessa anslutningar kan från och med version 2019.2.3 köras från kommandoraden.
- **Molnanslutningar**: Flöden som innehåller molnanslutningar, till exempel Google BigQuery, kan inte köras från kommandoraden. Kör istället flödet manuellt eller kör flödet enligt ett schema i Tableau Server eller Tableau Cloud med Tableau Prep Conductor. Mer information finns i [Håll flödesdata uppdaterade](https://help.tableau.com/current/prep/sv-se/prep_conductor_overview.htm).
- **Enkel inloggningsautentisering:** Flöden som körs från kommandoraden stöds inte om du använder enkel inloggningsautentisering. Du kan köra flöden från Tableau Prep Builder istället.
- **Flerfaktorsautentisering**: Tableau Prep Command Line Interface (CLI) stöder inte Tableau med flerfaktorsautentisering (MFA). Mer information finns i [Det gick inte att publicera Tableau Prep Flow med kommandoraden efter aktivering av MFA i Tableau Cloud](https://help.salesforce.com/s/articleView?id=001534203&type=1) i Tableau-kunskapsbasen.

För Windows-datorer kan du även schemalägga den här processen med Windows schemaläggaren. Mer information finns i [Schemaläggaren](https://docs.microsoft.com/en-us/windows/desktop/taskschd/task-scheduler-start-page) i Microsoft Online-hjälpen.

När du kör flöden från kommandoraden uppdaterar Tableau Prep Builder alla utmatningar för flödet med hjälp av inställningarna för de utmatningssteg som anges i Tableau Prep Builder. Information om hur du anger dina utmatningsplatser finns i [Skapa dataextraktfiler och publicerade datakällor](https://help.tableau.com/current/prep/sv-se/prep_save_share.htm#Extract). Mer information om hur du ställer in dina skrivalternativ (version 2020.2.1 och senare) finns i [Anpassa skrivalternativ](https://help.tableau.com/current/prep/sv-se/prep_incremental_refresh.htm#flow-writeoptions).

## Innan flödet körs

För att köra flödet från kommandoraden behöver du administratörsbehörighet för den dator du kör flödet på och du behöver följande information:

- Sökvägen där Tableau Prep Builder är installerad.
- Om du ansluter till databaser och publicerar utmatningsfiler till en server eller en databas (version 2020.3.1 och senare) skapar du en .json-fil som innehåller alla nödvändiga inloggningsuppgifter.
- Sökvägen där filen Tableau Flow (.tfl) finns.

### Krav på .json-inloggningsfilen

**Obs!** Det krävs inga .json-inloggningsfiler om flödet ansluter till och matar ut till lokala filer, filer som lagras i en nätverksresurs eller inmatningsfiler som använder Windows-autentisering (SSPI). Mer information om Windows-inloggning finns i [SSPI-modell](https://docs.microsoft.com/en-us/windows/desktop/SecAuthN/sspi-model) i Microsoft Online-hjälpen.

Tableau Prep Builder använder information från flödesfilen och från .json-filen för att köra flödet vid fjärranslutningar. Till exempel databasnamnet för dina fjärranslutningar och projektnamnet för dina utmatningsfiler kommer från flödet och servernamnet och inloggningsuppgifterna kommer från .json-filen.

- Om du planerar att återanvända filen placerar du den i en mapp där den inte kommer att skrivas över av Tableau Prep Builder-installationsprocessen.
- Om du kör ett flöde som innehåller något av följande måste du inkludera en .json-fil som innehåller de inloggningsuppgifter som krävs för att ansluta.
    - Ansluter till databasfiler eller publicerade datakällor.
    - Utmatningen publiceras på en server eller i en databas (version 2020.3.1 och senare).
    - Flödet innehåller skriptsteg för Rserve eller TabPy. .json-filen måste innehålla de inloggningsuppgifter som krävs för att ansluta till dessa tjänster. Om du vill ha mer information, se matriskraven för din version nedan.
- De inloggningsuppgifter som anges i ditt flöde och de inloggningsuppgifter som ingår i din .json-fil måste matcha, annars kommer flödet inte att köras.
- När du kör processen används och uppdateras värddatornamnet, porten och användarnamnet för att hitta den matchande anslutningen i Tableau-flödesfilen (.tfl) innan du kör processen. Port-ID och webbplats-ID är valfria om denna information inte krävs av dina anslutningar.
- Om du ansluter till en publicerad datakälla inkluderar du värdnamn, contentUrl och port (80 för http och 443 för https) i indataanslutningarna. Värdnamnet krävs för att hitta den matchande anslutningen i Tableau-flödesfilen (.tfl) och contentUrl och port används för att upprätta anslutningen till servern.
- Om du ansluter till Tableau Cloud inkluderar du porten (80 eller 443) i indataanslutningarna för det datacenter som du ansluter till. Se även till att du inkluderar motsvarande datacenterprefix med online.tableau.com i serveranslutningens URI. Mer information om Tableau Cloud finns i [Tableau Bridge-anslutningar till Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm#tableau-bridge-connections-to-tableau-online) i Tableau Cloud-hjälpen.
- (version 2021.4.1 och senare) Om du inkluderar parametrar i ditt flöde kan du skapa och inkludera en .json-fil med parameteråsidosättning i kommandoraden för att ändra parametervärden från de aktuella standardvärdena. Mer information finns i [Kör flöden som innehåller parametervärden](#flow_parameters).

Beroende på din Tableau Prep Builder\-version kan dina inloggningsuppgifter formateras på olika sätt. Klicka på fliken nedan för att se inloggningsformatet för din Tableau Prep Builder version.

Beroende på dina anslutningar inkluderar du dina server- eller databasuppgifter eller båda. När ditt flöde ansluter till och matar ut till samma server eller databas behöver du bara inkludera ett enda block i .json-filen. Använd en kommaseparerad matris om du ansluter till en server eller till en databas som använder olika inloggningsuppgifter.

<table class="simple-table"><colgroup><col style="width: 264px;"><col><col></colgroup><tbody><tr><th>Serveranslutningar</th><th>Databasanslutningar</th><th>Rserver- eller Tableau Python-anslutningar</th></tr><tr><td><p>Anslutningsblockets namn: ”tableauServerConnections”</p><p>Inkludera följande data i matrisen:</p><ul><li>serverUrl (servernamn) För Tableau Cloud inkluderar du motsvarande poddprefix med online.tableau.com. Till exempel ”https://10az.online.tableau.com”</li><li>contentUrl (webbplats-ID. Detta visas efter /site/ i URL:en för Tableau Server eller Tableau Cloud. Till exempel ”https://my.server/#/site/mysite” anges till <code>"contentUrl": "mysite"</code>.))</li><li>port (port-ID)</li><li>användarnamn</li><li>lösenord</li></ul></td><td><p>Anslutningsblockets namn: ”databaseConnections”</p><p>Inkludera följande data i matrisen:</p><ul><li>värdnamn (servernamn)</li><li>port (port-ID)</li><li>användarnamn</li><li>lösenord</li></ul></td><td><p>Inkludera endast den här matrisen om flödet innehåller skriptsteg för R eller TabPy.</p><p>Anslutningsblockets namn: ”extensions”</p><p>Inkludera följande data i matrisen:</p><ul><li>extensionName: Specificera <code>"rSupport"</code> or <code>"pythonSupport"</code></li><li>vanlig: Inkludera ”host” och ”port”. Du kan också inkludera ”användarnamn” eller ”sslCertificate” (innehållet i din offentliga .pem-fil kodad som base64 sträng) om tillämpligt.</li><li>känslig: Inkludera ”lösenord” om du använder ett. Annars inkludera en tom matris.</li></ul></td></tr></tbody></table>

**Obs!** ContentUrl krävs alltid i .json-filen för serveranslutningar. Om du ansluter till en standardwebbplats, till exempel ”https://my.server/#/site/” anger du ContentUrl till tomt. Exempel: `"contentUrl": ""`

### Kör flöden som innehåller parametervärden

_Stöds i Tableau Prep Builder version 2021.4.1 och senare._

Om du vill köra flöden från kommandoraden som innehåller parametervärden kan du skapa en .json-fill för parameteråsidosättning som innehåller de parametervärden du vill använda. Dessa värden åsidosätter de aktuella (standard) värden som definierats för parametrarna.

Detta är en separat fil från din credentials.json-fil och innehåller dina parameternamn och värden.

**Obs!** Från och med version 2022.1.1 behöver parametervärden inte längre vara inom citationstecken. I tidigare versioner måste alla parameternamn och värden innehålla citationstecken.

**Exempel**:

{
    "Parameter 1": Value 1,
    "Number Parameter": 40,
    "Boolean Parameter": True
}				

När du kör flödet inkluderar du -p --parametrar och namnet på din fil på kommandoraden.

**Exempel:**

**Windows**

```
 "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl" -p|--parameters parameters.override.json
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl -p|--parameters parameters.override.json
```

### Exempel

Det här avsnittet visar olika exempel på inloggningsfiler som du kan skapa med hjälp av krav på .json-inloggningsfilen.

#### Ansluta till en serveranslutning

Det här exemplet visar en .json-inloggningsfil som ansluter till och matar ut till en serveranslutning som använder samma inloggningsuppgifter:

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

#### Ansluta till en serveranslutning och mata ut till en databasanslutning

Det här exemplet visar en .json-inloggningsfil som ansluter till och matar ut till en databasanslutning:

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

#### Flödet inkluderar Rserve- och TabPy-skriptanslutningar och matar ut till en databasanslutning

Det här exemplet visar en .json-inloggningsfil som inkluderar Rserve- och TabPy-inloggningsuppgifter och matar ut till en databasanslutning:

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

#### Ansluta till och mata ut till olika databasanslutningar

Det här exemplet visar en .json-inloggningsfil som ansluter till och matar ut till olika databasanslutningar:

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

Ange en matris för dina in- och utmatningsanslutningar.

**Obs!** Om du använder Tableau Prep Builder version 2018.2.2 till och med 2018.3.1 ska du alltid inkludera matriserna ”inputConnections” och ”outputConnections” även om flödet inte har fjärranslutningar för inmatning eller utmatning. Lämna matriserna tomma. Om du använder Tableau Prep Builder version 2018.3.2 och senare behöver du inte inkludera de tomma matriserna.

<table class="simple-table"><colgroup><col style="width: 260px;"><col><col></colgroup><tbody><tr><th>Inmatningsanslutningar</th><th>Utdataanslutningar</th><th>Rserver- eller Tableau Python-anslutningar</th></tr><tr><td><ul><li>värdnamn (servernamn)</li><li>contentUrl (krävs alltid för publicerade datakällor. Se <span class="uicontrol">Utmatningsanslutningar</span> för beskrivning.)</li><li>port (port-ID)</li><li>användarnamn</li><li>lösenord</li></ul></td><td><ul><li>serverUrl</li><li>contentUrl (webbplats-ID. Detta visas efter /site/ i URL:en för Tableau Server eller Tableau Cloud. Till exempel ”https://my.server/#/site/mysite” anges till <code>"contentUrl": "mysite"</code>.)</li><li>användarnamn</li><li>lösenord</li></ul></td><td><p>Inkludera endast den här matrisen om flödet innehåller skriptsteg för R eller TabPy som kräver ett lösenord.</p><ul><li>extensionName: Specificera <code>"rSupport"</code> or <code>"pythonSupport"</code></li><li>inloggningsuppgifter: Inkludera ”lösenord”.</li></ul></td></tr></tbody></table>

### Exempel

Det här avsnittet visar två olika exempel på inloggningsfiler som du kan skapa med hjälp av krav på .json-inloggningsfilen.

#### Ansluta till en publicerad datakälla

Det här exemplet visar en .json-inloggningsfil som ansluter till en publicerad datakälla och matar ut data till en server som innehåller ett plats-ID

**Obs!** Om inputConnection eller outputConnection använder standardwebbplatsen, till exempel ”https://my.server/#/site/” anger du ContentUrl till tomt. Exempel: `"contentUrl": ""`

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

#### Ansluta till två databaser

Det här exemplet visar en .json-inloggningsfil som ansluter till MySQL och Oracle och matar ut data till en server som innehåller ett plats-ID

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

#### Flödet innehåller skriptsteg för Rserve och TabPy och ansluter till en databas

Det här exemplet visar en .json-inloggningsfil som innehåller lösenordet för Rserve- och TabPy-tjänster och ansluter till MySQL.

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

### Tips när du skapar din inloggningsfil

För att undvika fel när flödet körs ska du se till att din inloggningsfil följer dessa riktlinjer:

- Om du använder Tableau Prep Builder version 2018.2.2 till och med 2018.3.1 ska du alltid inkludera matriserna ”inputConnections” och ”outputConnections” även om flödet inte har fjärranslutningar för inmatning eller utmatning. Lämna matriserna tomma.
    
    Om du använder Tableau Prep Builder version 2018.3.2 och senare behöver du inte inkludera den tomma matrisen.
    
    - Har du ingen fjärranslutning för inmatning? Inkludera den här syntaxen längst upp i .json-filen
        
        {
         "inputConnections":\[
          \],
    - Har du ingen fjärranslutning för utmatning? Inkludera den här syntaxen längst ned i .json-filen
    
    "outputConnections":\[
      \]
    }
- Inget port-ID för inmatningsanslutningen eller porten anges som en del av servernamnet.
    
    Om det inte finns något port-ID för din anslutning, inkludera inte `"port":xxxx,` referensen i .json-filen, inte ens `"port": ""`. Om port-ID ingår i servernamnet, inkludera port-ID i värdnamnet. Exempel: `"hostname": "mssql.example.lan,1234"`
- När du refererar till `"serverUrl":` ska du inte inkludera ”/” i slutet av adressen. Använd till exempel `"serverUrl": "http://server"` och inte `"serverUrl": "http://server/"`.
- Om du har flera inmatnings- eller utmatningsanslutningar inkluderar du inloggningsuppgifterna för var och en av dem i filen.
- Om du ansluter till publicerade datakällor ska du se till att du inkluderar värdnamnet och contentUrl i inmatningsanslutningarna.

## Kör flödet

> [!IMPORTANT]
> 
> **Viktigt**: Exemplen nedan inkluderar namnändringen för ”Tableau Prep” version 2019.1.2 till ”Tableau Prep Builder”. Om du använder en tidigare version av produkten bör du använda "Tableau Prep” istället.

1. Öppna kommandotolken eller terminalkommandotolken (MacOS) som administratör.
2. Kör ett av följande kommandon med hjälp av syntaxen som visas nedan.
    
    - Flödet ansluter till lokala filer eller till filer som lagras i en nätverksresurs och publicerar till lokala filer, filer lagrade på en nätverksresurs eller använder Windows-autentisering:
        
        **Obs!** Om du ansluter till eller matar ut filer som är lagrade i en nätverksresurs använder du UNC-formatet för sökvägen: namnet \\\\server\\path\\file. Det får inte vara lösenordsskyddat.
        
        **Windows**
        
        ```
         "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl"
        ```
        
        **Mac**
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl
        ```
    - Flödet ansluter till databaser eller publicerar till en server
        
        **Windows**
        
        ```
        "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -c "path\to\[your credential file name].json" -t "path\to\[your flow file name].tfl"
        ```
        
        **Mac**
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl
        ```
    - Flödesfilen eller inloggningsfilen lagras på en nätverksresurs (använd UNC-formatet för sökvägen: \\\\server\\path\\file-namn):
        
        **Windows**
        
        ```
        "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat -c "\server\path\[your credential file name].json" -t "\server\path\[your flow file name].tfl"
        ```
        
        **Mac:** Mappa nätverksresursen till /Volumes i Sökaren så att den är beständig och använd sedan `/Volumes/.../[your file]` för att ange sökvägen:
        
        ```
        /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c /Volumes/.../[your credential file name].json -t path/to/[your flow file name].tfl
        ```

För vanliga fel och lösningar se [Vanliga fel när kommandoraden används för att köra flöden](https://help.tableau.com/current/prep/sv-se/prep_troubleshoot.htm#cli_common_errors).

## Kör flödet med inkrementell uppdatering aktiverad

_Stöds i Tableau Prep Builder version 2020.2.1 och senare och webben från och med version 2020.4. Inkrementell uppdatering stöds för närvarande inte vid skrivning av flödesutdata till Microsoft Excel._

Om du inte har Tableau Prep Conductor aktiverat på din server för att schemalägga dina flödeskörningar kan du köra flödet med inkrementell uppdatering från kommandoraden. Inkludera bara parametern `--incrementalRefresh` i din kommandorad som visas i exemplet nedan.

**Windows**

```
 "\[Tableau Prep Builder install location]\Tableau Prep Builder <version>\scripts"\tableau-prep-cli.bat --incrementalRefresh -t "path\to\[your flow file name].tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --incrementalRefresh -t path/to/[your flow file name].tfl
```

Om inmatningsstegen i ditt flöde har inkrementell uppdatering aktiverad och de inkrementella uppdateringsparametrarna är rätt konfigurerade gör Tableau Prep Builder följande:

- Alla inmatningar i flödet som har inkrementell uppdatering aktiverad kommer att köra alla motsvarande utmatningar med inkrementell uppdatering.
- Om ingen inmatning i flödet har inkrementell uppdatering aktiverad kommer alla utmatningar att köras med fullständig uppdatering. Ett meddelande visar information om uppdateringsmetoden.
- Om vissa inmatningar i flödet har inkrementell uppdatering aktiverad kommer motsvarande utmatningar att köras med inkrementell uppdatering. De andra utmatningarna kommer att köras med fullständig uppdatering och ett meddelande visar information om uppdateringsmetoden.

För information om hur du konfigurerar flöden för att använda inkrementell uppdatering, se [Uppdatera flödesdata med inkrementell uppdatering](https://help.tableau.com/current/prep/sv-se/prep_incremental_refresh.htm).[Uppdatera flödesdata med inkrementell uppdatering](https://help.tableau.com/current/prep/sv-se/prep_incremental_refresh.htm)

## Kommandoalternativ

Om du vill visa hjälpalternativen inkluderar du `-h` i kommandoraden.

<table class="simple-table"><tbody><tr><th style="text-align: left;">Kommandoalternativ</th><th style="text-align: left;">Beskrivning</th><th style="text-align: left;">Anmärkningar</th></tr><tr><td><code>-c</code> , <code>--connections &lt;arg&gt;</code></td><td>Anslutningssökvägen till inloggningsfilen.</td><td>Kräver sökvägen till var inloggningsfilen finns.</td></tr><tr><td><code>-d</code>, <code>--debug</code></td><td>Felsök flödesprocessen.</td><td>Inkludera det här alternativet för att visa mer information för att hjälpa till att felsöka ett problem vid uppdatering av flödet. Loggfiler lagras i: <code>My Tableau Prep Builder Repository\Command Line Repository\Logs</code></td></tr><tr><td><code>-dsv</code>,<code> --disableSslValidation</code></td><td>Inaktivera SSL-validering</td><td>Kör flödet utan att utföra certifikatvalidering. När du kör det här alternativet på MacOS kan det visas en dialogruta som frågar efter nyckelringens användare och lösenord. Från och med Tableau Prep Builder version 2019.3.2 kan du gå in i denna ytterligare parameter för att inaktivera denna dialogruta för nyckelkedja. Till exempel: /<code>Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -dsv -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></td></tr><tr><td><code>-h</code>, <code>--help</code></td><td>Visa hjälp för syntaxalternativ.</td><td><p>Hjälpalternativet eller ett syntaxfel visar följande information:</p><pre xml:space="preserve">usage: tableau-prep-cli [-c &lt;arg&gt;] [-d]  [-h] [-t &lt;arg&gt;]</pre><pre xml:space="preserve">-c,--connections &lt;arg&gt;        Path to a file with all connection information</pre><pre xml:space="preserve">-d,--debug                    This option is for debugging</pre><pre xml:space="preserve">-dsv,--disableSslValidation   Disable SSL validation</pre><pre xml:space="preserve">-h,--help                     Print usage message</pre><pre xml:space="preserve">-inc,--incrementalRefresh     Run incremental refresh for all outputs that are configured to support it</pre><pre xml:space="preserve">-t,--tflFile &lt;arg&gt;            The Tableau Prep Builder flow file	</pre></td></tr><tr><td><code>-inc</code>, <code>--incrementalRefresh</code></td><td>Kör inkrementell uppdatering för alla utmatningar som har konfigurerats att använda den.</td><td><p>Inkludera detta alternativ för att köra inkrementell uppdatering för alla inmatningar som har konfigurerats att använda den. Inkrementell uppdatering gör att Tableau Prep Builder endast kan hämta och bearbeta nya rader istället för alla rader i ett flöde.</p><p>Inställningarna för inkrementell uppdateringskonfiguration på inmatningsstegen avgör vilka flödesutmatningar som kan köras stegvis. Alla andra utmatningar kommer att köras med fullständig uppdatering och ett meddelande visar information om uppdateringsmetoden.</p><p>Mer information om hur du kör flöden med inkrementell uppdatering finns i <a href="https://help.tableau.com/current/prep/sv-se/prep_incremental_refresh.htm" class="xref">Uppdatera flödesdata med inkrementell uppdatering</a>.</p></td></tr><tr><td><code>-t</code>, <code>--tflFile &lt;arg&gt;</code></td><td>.tfl-flödesfilen</td><td>Kräver sökvägen där .tfl-flödesfilen finns.</td></tr><tr><td><code>-p</code>, <code>--parameters	</code></td><td>Parametrarna åsidosätter .json-filen</td><td>Inkludera den här filen om du vill åsidosätta de aktuella (standard) parametervärdena som tillämpas på flödet. Mer information om hur du använder flödesparametrar finns i <a href="https://help.tableau.com/current/prep/sv-se/prep_parameters.htm" class="xref">Skapa och använd parametrar i&nbsp;flöden</a>.</td></tr></tbody></table>

## Syntaxexempel

Kommandoraderna nedan visar fyra olika exempel för att köra ett flöde med följande kriterier:

- **Tableau Prep Builder version**: 2022.1.1
    
    > [!IMPORTANT]
    > 
    > **Viktigt**: Exemplen nedan inkluderar namnändringen för Tableau Prep version 2019.1.2 till Tableau Prep Builder. Om du använder en tidigare version av produkten bör du använda "Tableau Prep” istället.
- **Flödesnamn**: Flow1.tfl
- **Flödesplats**: C:\\Users\\jsmith\\Documents\\My Tableau Prep Builder Repository\\Flows
- **Inloggningsfilens namn**: Flow 1.json
- **Inloggningsfilens plats**: C:\\Users\\jsmith\\Desktop\\Flow credentials
- **Inloggningsfilens plats lagrad på en nätverksresurs**: \\tsi.lan\\files\\Flow credentials

#### Flödet ansluter till och publicerar till lokala filer

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### Flödet ansluter till och publicerar till lokala filer och använder det korta formuläret för inkrementell uppdatering

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -inc -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -inc -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### Flödet ansluter till databaser och publicerar till en server

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -c "\C:\Users\jsmith\Desktop\Flow credentials\Flow1.json" -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -c /Users/jsmith/Desktop/Flow\ credentials/Flow1.json -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```

#### Flödet publiceras till en server och inloggningsfilen lagras på en nätverksresurs

**Windows**

```
"\Program Files\Tableau\Tableau Prep Builder 2022.1.1\scripts"\tableau-prep-cli.bat -c "\\tsi.lan\files\Flow credentials\Flow1.json" -t "\C:\Users\jsmith\Documents\My Tableau Prep Builder Repository\Flows\Flow1.tfl"
```

**Mac**

```
/Applications/Tableau\ Prep\ Builder\ 2022.1.1.app/Contents/scripts/./tableau-prep-cli -c /Volumes/files/Flow\ credentials/Flow1.json -t /Users/jsmith/Documents/My\ Tableau\ Prep\ Builder\ Repository/Flows.Flow1.tfl
```