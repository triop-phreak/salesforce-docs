---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c2b4553435272b816eadc5fdc5db2568cf2cd2b9b2d9fe62274bdd912788356
title: Snowflake
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_snowflake.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cfd4bc243132642af2fc1550b2d08e10b8e899743ff2cd27096c230307b8087
description: Connect Tableau to a Snowflake data warehouse and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Snowflake

I den här artikeln beskriver vi hur du ansluter Tableau till ett Snowflake-datalager och konfigurerar datakällan.

## Användningsanmärkningar: Nyckelparsautentisering med Snowflake

- Om autentisering med nyckelpar ska användas med Snowflake måste du installera en ODBC-drivrutin från Snowflake av version 3.4.0 eller senare.
- Autentisering med nyckelpar finns för Tableau Desktop, Tableau Prep och Tableau Cloud från och med version 2024.3 samt i Tableau Server version 2025.1.
- Dina sparade inloggningsuppgifter måste matcha exakt (inklusive roll) för att alternativet specific-username ska vara tillgängligt när du publicerar en arbetsbok med en inbäddad Snowflake OAuth-anslutning till Tableau Server. Om du utvecklar en arbetsbok med en anslutning som anger en roll, men de sparade inloggningsuppgifterna på Tableau Server inte innehåller den rollen, så är alternativet specific-username inte tillgängligt.
- Publicering och redigering av arbetsböcker och datakällor med Snowflake-autentisering med nyckelpar stöds inte vid webbredigering. Du måste använda Tableau Desktop för att skapa och redigera arbetsböcker eller datakällor, som sedan kan publiceras på platsen.

**Obs!** Snowflake fasade ut användningen av enfaktorsautentisering (användarnamn och lösenord) i maj 2025.  
– Du kan läsa mer här: [Snowflake kräver flerfaktorsautentisering tidigare än planerat](https://docs.snowflake.com/en/user-guide/security-mfa-rollout#requiring-mfa-ahead-of-schedule "länk till Snowflakes användardokumentation om flerfaktorsautentisering") (på engelska).  
– Läs den här artikeln i Tableaus kunskapsbas för att vidta åtgärder och säkerställa att Snowflake-anslutningarna i Tableau fungerar utan avbrott: [Snowflake fasar ut användningen av enfaktorsautentisering](https://help.salesforce.com/s/articleView?id=004810953&type=1 "länk till kunskapsbasartikel ") (på engelska)

**Viktigt:** I vissa scenarier kan det visas ett fel:  
\[Snowflake\]\[Support\] (40470) Konverteringsfel vid kolumn ... numeriskt värde utanför intervall. Felkod: A3E43C3B  
– Läs den här artikeln i Tableaus kunskapsbas för att vidta åtgärder och säkerställa att Snowflake-anslutningarna i Tableau fungerar utan avbrott: [Snowflake fasar ut användningen av enfaktorsautentisering](https://help.salesforce.com/s/articleView?id=004810953&type=1 "länk till kunskapsbasartikel ") (på engelska)

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på den server som du vill ansluta till
- Autentiseringsmetod:
    
    - **OAuth**: Använd denna metod om du vill aktivera federering från en identitetsprovider.
    - **OAuth-klientinloggningsuppgifter**: Använd ett klient-ID och en hemlighet för att aktivera dator-till-dator-användningsfall. Mer information om Snowflake-klientinloggningsuppgifter finns i [Konfigurera extern OAuth för Snowflake: flöde för klientinloggningsuppgifter](https://help.tableau.com/current/pro/desktop/sv-se/config_oauth_snowflake_client_creds.htm). **Obs!** Det här alternativ lades till i 2026.2.
    - **Användarnamn och lösenord**: Använd denna metod om du vill lagra inloggningsuppgifter för användare i Snowflake.
    - **Användarnamn och lösenord för Okta**: Använd den här metoden om du planerar att använda Okta för att hantera autentisering.
    - Autentisering med nyckelpar: Använd offentliga och privata nyckelpar vid inloggning för säkrare anslutning.
    - Programmatisk åtkomsttoken: Läs Snowflakes [krav](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#prerequisites "Snowflakes krav för att använda programmatiska åtkomsttoken för autentisering") för att kontrollera att det Snowflake-konto du använder uppfyller alla dokumenterade krav för programmatiska åtkomsttoken. Mer information om hur du skapar en programmatisk åtkomsttoken för Snowflake finns i [Generera en programmatisk åtkomsttoken](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#generating-a-programmatic-access-token "Skapa en programmatisk åtkomsttoken i Snowflake") (på engelska).

- De inloggningsuppgifter som krävs för den autentiseringsmetod du väljer.
    
    **Obs!** Om du använder autentisering med nyckelpar måste du använda OpenSSL version 3.x eller senare för att skapa nycklarna.
- (Valfritt) Den inledande SQL-sats som ska köras varje gång Tableau ansluter.
- (Valfritt) Eventuella anpassade drivrutinsparametrar eller en ny VARCHAR-standardstorlek som ska användas med den här anslutningen.

**Obs!** Om du vill använda Tableau Cloud eller Tableau Server med autentisering med nyckelpar måste du också spara inloggningsuppgifterna i Tableau Cloud eller Tableau Server innan du kan publicera arbetsböcker för delning. Mer information finns i [Konfigurera Tableau för Snowflake med nyckelparsautentisering](https://help.tableau.com/current/pro/desktop/sv-se/snowflake_key_pair_auth.htm).

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

**Obs!** Om autentisering med nyckelpar ska användas med Snowflake måste du installera en ODBC-drivrutin från Snowflake av version 3.4.0 eller senare.

## Skapa anslutningen och konfigurera datakällan

När du har valt Snowflake som anslutning visas en dialogruta med tre flikar. Använd fliken Allmänt för att välja server, lager och autentiseringstyp. Du kan använda fliken Inledande SQL för att köra ett SQL-kommando i början av varje anslutning om du vill. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm). Slutligen kan du använda fliken Avancerat om du vill lägga till anpassade drivrutinsparametrar och en standardstorlek för VARCHAR.

Mer information om hur du konfigurerar OAuth för anslutningar mellan Tableau och Snowflake finns i [Konfigurera OAuth för Snowflake-anslutningar](https://help.tableau.com/current/pro/desktop/sv-se/snowflake_oauth.htm) och [Extern OAuth för Snowflake](https://help.tableau.com/current/pro/desktop/sv-se/snowflake_oauth_idp.htm).

### Ansluta Tableau till dina data

1. Under Till en server på skärmen Anslut väljer du Mer och sedan Snowflake.
2. Ange namnet på den server som du vill ansluta till på fliken Allmänt.
3. (Valfritt) Ange Roll och Lager.
4. Välj den autentiseringsmetod du tänker använda: Logga in med OAuth, Användarnamn och lösenord, Användarnamn och lösenord till Okta eller Logga in med nyckelpar.
5. (Valfritt) Välj Inledande SQL om du vill köra ett SQL-kommando i början av varje anslutning. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
6. (Valfritt) För Tableau Desktop och Server anger du eventuella anpassade parametrar som du vill använda för den här anslutningen på fliken Avancerat. (Finns inte för Tableau Cloud.)
7. Slutför inloggningsstegen för den valda autentiseringsmetoden:
    - Logga in med OAuth:
        
        1. Klicka på Logga in.
        2. På webbsidan som öppnas loggar du in på Snowflake genom att ange ditt användarnamn och lösenord. Välj sedan Logga in. Du kan också välja Enkel inloggning om Snowflake har konfigurerats med stöd för enkel inloggning.
        3. Klicka på OK för att bekräfta auktorisering för åtkomst till Snowflake-data.
    - Logga in med OAuth-klientinloggningsuppgifter (detta är ett alternativ från och med 2026.2):
        
        1. Ange klient-ID:t som Användarnamn och klienthemligheten som Lösenord.
        2. Ange URL för begäran om OAuth-token och OAuth-omfattning (dessa krävs i de flesta fall).
        3. Klicka på Logga in.
    - Användarnamn och lösenord:
        
        1. Ange användarnamn och valfritt lösenord.
        2. Klicka på Logga in.
    - Användarnamn och lösenord (med programmatisk åtkomsttoken):
        
        1. Ange det användarnamn som är kopplat till token och tokensträngen i fältet Lösenord.
        2. Klicka på Logga in.
    - Användarnamn och lösenord för Okta:
        
        1. Ange användarnamn och valfritt lösenord.
        2. Ange det valfria SAML IdP (webbadressen för Okta-servern).
        3. Klicka på Logga in.
    - Logga in med nyckelpar:
        
        1. I Server anger du Snowflake-serverns adress.
        2. Ange Lager och Roll, om så önskas.
        3. I Autentisering väljer du Logga in med nyckelpar.
        4. Ange det Användarnamn som är kopplat till de här nycklarna.
        5. I Privat nyckelfil bläddrar du till den .p8-fil som innehåller din privata nyckel.
        6. (Valfritt) Ange Privat nyckelfil för lösenord om den har lösenordsskydd.
8. Följ sedan instruktionerna under Konfigurera datakällan.

Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.

### Tidsgräns för åtkomsttoken: Validera alltid åtkomsttoken med TDC

Snowflake-åtkomsttoken upphör att gälla efter 10 minuter. I vissa extraktuppdateringsprocesser etableras nya anslutningar senare i jobbet, när åtkomsttoken har upphört att gälla. För att lösa det här problemet har vi lagt till en ny funktion, som är aktiverad som standard från och med Tableau 2024.2. Du kan använda följande TDC för att aktivera den här funktionen i äldre versioner.

```
<connection-customization class='snowflake' enabled='true' version='10.0'>    <vendor name='snowflake' />    <driver name='snowflake' />    <customizations>        <customization name='CAP_OAUTH_VALIDATE_ALWAYS' value='yes'/>    </customizations></connection-customization>
```

Den här TDC-filen kan användas med Tableau Desktop eller Tableau Server om du inkludera den i mappen Min Tableau-lagringsplats\\Datakällor. I Tableau Cloud kan du använda Bridge och konfigurera en anpassad TDC-fil genom att ansluta där. Mer information finns i [Anpassa och ställa in en anslutning](https://help.tableau.com/current/pro/desktop/sv-se/connect_customize.htm).

**Obs!** Inbäddade TDC-filer stöds inte med flöden.

### Anpassa anslutningen med hjälp av drivrutinsparametrar

Du kan ändra anslutningen till Snowflake-kopplingen genom att lägga till drivrutinsparametrar i anslutningssträngen på fliken Avancerat.

**Obs!** Det går inte att ändra drivrutinsparametrar som genereras av Tableau. Det går endast att lägga till parametrar.

Den här syntaxen anger till exempel en proxyserver som ska användas när `no_proxy`\-värdena inte uppfylls och vilka värdnamn som är tillåtna att kringgå proxyservern:

Proxy=http://proxyserver.company:80;no\_proxy=.trustedserver.com;

Ytterligare exempel på anpassade drivrutinsparametrar finns i [Använda en proxy för Snowflake](#Use).

Du kan också ange en alternativ storlek för VARCHAR i fältet Standardstorlek för VARCHAR (byte). Mer information om hur du använder det här fältet och hur det påverkar prestanda finns i Snowflakes ODBC-dokumentation.

**Obs!** Om du vill ha anpassning utan att bädda in den i datakällan kan du konfigurera parametrar i registret i Windows (endast parametrar som är markerade som ”Konfigurationsparametrar” är tillgängliga). Mer information om förarparametrar finns i [ODBC konfigurations- och anslutningsparametrar](https://docs.snowflake.com/en/user-guide/odbc-parameters.html) på Snowflake-webbplatsen.

### Konfigurera datakällan

På sidan Datakälla gör du följande:

1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
2. Välj ett lager i listrutan Lager eller använd textrutan för att söka efter ett lager med dess namn.
    
    **Obs!** Om du lämnar rutan tom och inte väljer ett lager använder Tableau ditt virtuella standardlager i Snowflake.
    
    Mer information finns i [Virtuella standardlager i Snowflake](#Default).
3. Välj en databas i listrutan Databas eller använd textrutan för att söka efter en databas med dess namn.
4. Välj ett schema i listrutan Schema eller använd textrutan för att söka efter ett schema med dess namn.
5. Under Tabell väljer du en tabell eller så använder du textrutan för att söka efter ett tabellnamn.
6. Dra en tabell till arbetsytan och välj sedan bladflik för att starta analysen.

**Obs!** Om du publicerar arbetsböcker när du använder autentisering med nyckelpar kontrollerar du att du väljer rätt autentiseringstyp i delen **Hantera datakällor** i fönstret **Publicera arbetsbok**.

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

## Virtuella standardlager i Snowflake

När du skapar en Snowflake-datakälla skapas även ett Snowflake-lager (för beräkningsresurser) och Snowflake-databaser (för dataresurser). Både lager och databaser kräver särskilda åtkomstbehörigheter. Du kan använda olika lager för åtkomst till samma databas, beroende på vilken beräkningskapacitet du behöver, förutsatt att du har behörigheter för varje lager och databas.

När du skapar en datakälla kan du välja ett lager från en listruta. Om du lämnar rutan tom och inte väljer ett lager använder Tableau ditt virtuella standardlager i Snowflake. Om du därefter publicerar den datakällan eller arbetsboken, använder Tableau den anslutna användarens virtuella standardlager i Snowflake.

Alla användare bör tilldelas ett standardlager, så att Tableau kan använda det som standard för att öppna en arbetsbok från en Snowflake-datakälla.

## Använda en proxy för Snowflake

Du kan ansluta från Tableau via en proxy till Snowflake. Om du använder Tableau version 2019.4 eller senare kan anslutningen konfigureras med kopplingens dialogruta genom att ange de nödvändiga parametrarna på fliken **Avancerat**.

Till exempel:

`proxy=http://proxyserver.company:80`

Mer information om vilka parametrar du ska använda finns i [Snowflake-dokumentationen](https://docs.snowflake.net/manuals/user-guide/odbc-parameters.html).

**Obs!** Tableau använder inte en DSN för att ansluta till Snowflake, så du kan ignorera instruktionerna i Snowflake-dokumentationen om att använda en DSN.

Om du använder en tidigare version av Tableau än 2019.4 kan du konfigurera anslutningen genom att ange parametrarna i en TDC-fil med `odbc-connect-string-extras`.

Till exempel:

Kopiera

```
<connection-customization class='snowflake' enabled='true' version='19.1'>        <vendor name='snowflake' />            <driver name='snowflake' />                <customizations>                <customization name='odbc-connect-string-extras' value='proxy=http://proxyserver.company:80' />                </customizations></connection-customization>
```

Mer information finns i [Anpassa anslutningssträngen för inbyggda kopplingar](https://help.tableau.com/current/pro/desktop/sv-se/connect_string_custom.htm).

## Felsökning

Du hittar nyttig information i [Bästa praxis för användning av Tableau med Snowflake](https://resources.snowflake.com/ebooks/best-practices-for-using-tableau-with-snowflake) på Snowflake-webbplatsen (registrering krävs).

### Prestanda och hämtningsstorlek

För att få bästa möjliga prestanda, särskilt för extrakt, måste Tableau fastställa en optimal hämtningsstorlek. Detta kan förbättras genom att ställa in gränser för fält med variabel längd.

Dessutom fortsätter Tableau att göra prestandaförbättringar med hämtningsstorlek för Snowflake-anslutningar från och med Tableau Desktop och Tableau Server version 2024.3 och Tableau Cloud från och med version 2025.1.

#### Fastställa aktuell hämtningsstorlek

Den hämtningsstorlek som används loggas i tabprotosrv-loggarna. Tabprotosrv är drivrutinens isolerade process. Här är ett exempel:

ODBCRowsetSource::ODBCRowsetSource: Attempting to set the row fetch size to 4128 rows, with 254 bytes per row

#### Gränser för fält med variabel längd

När du använder obegränsade VARCHAR- eller VARBINARY-fält returnerar drivrutinen fältstorleken som 16 MB. Detta medför att Tableau tilldelar minne baserat på den deklarerade maxlängden, inte den faktiska datastorleken. Följaktligen använder Tableau en liten hämtningsstorlek för att hålla sig inom minnesgränserna, vilket orsakar avsevärda prestanda- och minnesproblem.

Det finns flera sätt att lösa detta:

- Lägg till en gräns i kolumndefinitionen i databasen, till exempel VARCHAR(256), eller lägg tabellen i en vy som gör samma sak.
- Använd fältet ”Standardstorlek för VARCHAR (byte)” på fliken Avancerat när du ansluter till Snowflake i Tableau Desktop. Detta har bytt namn från ”Max. VARCHAR-storlek” i Tableau 2024.3, men det gör samma sak. Det ställer in `default_varchar_size parameter` för ODBC-drivrutinen, vilket begränsar den fältstorlek som returneras till Tableau. Mer information finns i avsnittet om [konfigurations- och anslutningsparametrar för ODBC](https://docs.snowflake.com/en/developer-guide/odbc/odbc-parameters "extern länk till Snowflake-dokumentation") i Snowflakes dokumentation (på engelska).

### Fel: \[Snowflake\]\[Support\] (40470) Konverteringsfel vid kolumn ... numeriskt värde utanför intervall. Felkod: A3E43C3B

Det här felet har lagts till för att varna kunder när en Snowflake-datakälla har ett fält med datatypen `NUMERIC` som innehåller ett nummervärde som är utanför det tillåtna intervall för `Number (Whole)` som stöds av Tableau.

I Snowflake-anslutningar till Tableau hämtas fält med datatypen `NUMERIC` som `SQL_C_SBIGINT`\-fält när `Number (Whole)` används. Intervallet `Number (Whole)` går från värden på `-9,223,372,036,854,775,808` till `9,223,372,036,854,775,807`. Datatypen `NUMERIC` har en maximal noggrannhet på 38 siffror.

Du kan åtgärda detta genom att ändra datatypen för de problematiska fälten från `Number (Whole)` till `Number (Decimal)` eller `String`.

- Arbeta tillsammans med databasadministratören för att identifiera vilket fält som kan tänkas innehålla ett värde som ligger utanför det tillåtna intervallet.
- Du kan också ändra alla fält med datatypen `Number (Whole)` i dataanslutningen till `Number (Decimal)` eller `String` ett i taget tills felet inte längre visas.

Information om hur du ändrar datatyp för fält i Tableau finns i [Datatyper](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles_datatypes.htm "Ändra fälttyp i Tableau").

### Fel: PROGRAMMATIC\_ACCESS\_TOKEN NO 390422 INCOMING\_REQUEST\_BLOCKED

När du öppnar innehåll som ansluter till Snowflake med en inbäddad programmatisk åtkomsttoken indikerar det här felet att klientens IP-adress inte finns med på godkännandelistan.

Du kan åtgärda det här problemet genom att säkerställa att IP-adressen som anges i felmeddelandet läggs till i Snowflake-godkännandelistan. Mer information finns i Snowflake-dokumentationen [Using programmatic access tokens for authentication](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#label-pat-prerequisites-network) (på engelska).

## Vanliga frågor

Jag har stött på felet ”Fältet XXX finns inte”. Vad ska jag göra?

Det här felet uppstår när du använder ett beräkningsfält, lägger till det i arbetsbladet och ersätter datakällan med Snowflake-data (anpassad SQL).

Använd funktionen **Ersätt fältreferenser** för att lösa felet. Ytterligare information om hur du ersätter fältreferenser finns i [Ersätta fältreferenser](https://help.tableau.com/current/pro/desktop/sv-se/howto_connect.htm).

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.

## Andra artiklar i det här avsnittet