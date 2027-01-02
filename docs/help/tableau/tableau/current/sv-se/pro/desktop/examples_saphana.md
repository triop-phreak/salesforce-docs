---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98ec81332e57c580ac80923650337742dc801c3bd466878ad9be822a10a51d13
title: SAP HANA
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_saphana.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_saphana.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a22996453ad1d3864cd79edf535f41c693c58a55ac47ec5b607181afd19ae2e
description: Connect Tableau to an SAP HANA database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# SAP HANA

I den här artikeln beskrivs hur du ansluter Tableau till en SAP HANA-databas och konfigurerar datakällan.

**Obs!** Denna anslutning använder JDBC-drivrutiner för Mac, Linux och Windows.Använd JDBC-drivrutin version 2.7.15 eller senare för att undvika anslutningsproblem.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Gör du en enkel-nods- eller fler-nods-anslutning?
    - SingleNode: Databasservernamn och portnummer.
    - MultiNode: Databasservernamn, värdnamn och portnummer.

- Autentisering:
    - Windows-autentisering (endast Windows)
    - Kerberos (endast Mac)
    - Användarnamn och lösenord
    - OAuth 2.0/OIDC.Mer information om hur du konfigurerar detta finns i [Konfigurera extern OAuth för SAP HANA](https://help.tableau.com/current/pro/desktop/sv-se/config_oauth_hana.htm).
- Ansluter du till en SSL-server?
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du SAP HANA.
    
    1. Välj typ av anslutning:
        
        - SingleNode: Ange namnet på servern som är värd för databasen du vill ansluta till och, om du använder en port som inte är standard, portnumret.
        - MultiNode: Ange värdnamn och portnummer för varje server, åtskilda av ett kommatecken.Till exempel:
            
            `host1:30015,host2:30015,host3:30015`
    2. Välj hur du vill logga in på servern.
        
        **Windows**:
        
        - Välj Använd Windows-autentisering om din miljö stöder SSO (Single Sign-on).
        - Välj Använd ett specifikt användarnamn och lösenord, och om servern är lösenordsskyddad och du inte befinner dig i en Kerberos-miljö måste du ange användarnamnet och lösenordet.
        - Välj Logga in med OAuth för att använda OAuth 2.0/OIDC för att federera identitet från en extern identitetsprovider till HANA, och välj den OAuth-leverantör som du har konfigurerat.Mer information om hur du konfigurerar detta finns i [Konfigurera extern OAuth för SAP HANA](https://help.tableau.com/current/pro/desktop/sv-se/config_oauth_hana.htm).
        
        **Mac:**
        
        - Välj Kerberos
        - Välj Använd ett specifikt användarnamn och lösenord.
        - Välj Logga in med OAuth för att använda OAuth 2.0/OIDC för att federera identitet från en extern identitetsprovider till HANA, och välj den OAuth-leverantör som du har konfigurerat.Mer information om hur du konfigurerar detta finns i [Konfigurera extern OAuth för SAP HANA](https://help.tableau.com/current/pro/desktop/sv-se/config_oauth_hana.htm).
    3. Välj alternativet Kräv SSL när du ansluter till en SSL-server.
    4. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
    5. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Från listrutan Schema trycker du på sökikonen eller anger schemanamnet i textrutan och trycker på sökikonen. Sedan väljer du schema.
    3. I textrutan Tabell trycker du på sökikonen eller anger tabellnamnet och trycker på sökikonen. Sedan väljer du tabell.
        
        Tableau Desktop har också stöd för anslutning till SAP HANA-tabellfunktioner, som visas under Lagrade procedurer i den vänstra rutan på sidan Datakälla.
    4. Dra tabellen till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Standardvisningen är kolumnetiketter.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).
        
        Obs! När du skapar en självkoppling med en analytisk vy, och en av tabellerna har variabler, se till att tabellen med variabler är till vänster.Annars kan det hända att kopplingen inte returnerar de förväntade resultaten.

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

## Konvertera en SAP HANA-nivåhierarki till en användarhierarki

När du skapar en SAP HANA datakälla eller arbetsbok kan du skapa din egen hierarki för användning i Tableau.Tableau stöder nivåhierarkier som skapats i SAP HANA från och med version 2019.4.När du ansluter Tableau till en beräkningsvy med nivåhierarki i SAP HANA visas strukturen för SAP HANA-nivåhierarkin i rutan Data.Om du vill ändra SAP HANA-nivåhierarkin i Tableau måste du konvertera SAP HANA-nivåhierarkin till en användarhierarki.

> [!WARNING]
> 
> **Varning:** När du har konverterat en SAP HANA-nivåhierarki till en användarhierarki, kan du inte vända det.Om du bestämmer dig för att använda SAP HANA-nivåhierarkin istället för användarhierarkin måste du börja om från början.

Om du vill konvertera till en användarhierarki utför du följande steg:

1. Markera hierarkin i rutan Data.
2. I rullgardinsmenyn väljer du Konvertera till användarhierarki.

![En fältgrupp under Dimensioner med alternativ för att konvertera till användarhierarki.](/tableau/current/sv-se/pro/desktop/sv-se/Img/sap_hana_hierarchy.png)

## Anpassa JDBC-anslutningar

På Mac och Linux använder SAP HANA en JDBC-anslutning.Du kan anpassa JDBC-anslutningen med hjälp av en egenskapsfil.Mer information finns i [Anpassa JDBC-anslutningar med hjälp av en egenskapsfil](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file) i Tableau Community.

## Installera pålitliga SSL-certifikat på en Mac

Om du vill använda SSL/TLS för att kryptera kommunikationen mellan Tableau Desktop och din databas måste du lägga till certifikat i Java-certifikatets förtroendelagring.Detta krävs om din databas använder egensignerade certifikat.För att ansluta Tableau Desktop till din databas med SSL/TLS, utför följande steg:

1. Starta Terminal-programmet och navigera till din Java Home-katalog.Detta finns på /Library/Internet Plug-Ins/JavaAppletPlugin.plugin/Contents/Home, såvida du inte har installerat JDK eller ställt in miljövariabeln JAVA\_HOME.
2. Kör följande kommando:
    
    bin/keytool -importcert -keystore cacerts -alias <certificate name>  -file <path to certificate file>

**Obs!** Från och med Tableau version 2020.2 kan du importera ett anpassat certifikat till nyckelringen ”System”.För mer information, se [Enkelriktad SSL för JDBC-anslutningar](https://help.tableau.com/current/pro/desktop/sv-se/jdbc_ssl_config.htm).

## Välj variabler och indataparametrar

Om tabellen du använder inkluderar obligatoriska eller valfria variabler eller parametrar, öppnas dialogrutan Variabler och indataparametrar.I Tableau Prep måste du ange dessa data i avsnittet Variabler och parametrar på fliken Inställningar i inmatningssteget för att ställa in de här värdena.Mer information finns i avsnittet ”Ansluta till SAP HANA-data” i [Anslut till data](https://help.tableau.com/current/prep/sv-se/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

![Ett fönster för att ange värden för variabler och parametrar eller lägga till en ny variabel.](/tableau/current/sv-se/pro/desktop/sv-se/Img/example_variables_input_parameters.png)

- Obligatoriska variabler och parametrar visar det aktuella värdet eller **\*Obligatorisk**.
- Valfria variabler och parametrar visar det aktuella värdet eller är tomma.
- Visa en dialogruta för variabeln när arbetsboken öppnas genom att markera kryssrutan under Prompt.

Välj en variabel eller parameter och ange eller välj ett värde för den.Upprepa för alla obligatoriska värden och alla eventuella valfria värden som du vill inkludera, och tryck sedan på **OK**.

Obs! Du kan använda SQL frågebaserade SAP HANA-meddelanden.

## Stöd för SAP HANA enkel inloggning (SSO)

Du kan komma åt data, publicera datakällor och publicera arbetsböcker till Tableau Server, utan att behöva ange ditt användarnamn och lösenord genom att konfigurera SAP HANA för att stödja enkel inloggning (SSO).För att använda SSO måste du publicera datakällor och arbetsböcker på Tableau Server med autentisering enligt Inloggningsuppgifter för Viewer.För att aktivera autentisering via Inloggningsuppgifter för Viewer måste du ansluta till SAP HANA med Windows-autentisering på en Windows-dator eller Kerberos på en Mac.Mer information finns i [Publicera på servern](#hana_publish_sso).

- Tableau Desktop kräver SAP HANA-drivrutin version 1.00.85 eller senare.
- Du måste ställa in Tableau Server för att stödja SSO för SAP HANAFör information, se [Konfigurera SAP HANA för enke inloggning](https://help.tableau.com/current/server/sv-se/help.htm#config_sap_hana_sso.htm "Enkel inloggning med SAP HANA") i Tableau Server-hjälpen.

### Logga in på servern

Du kan logga in på SAP HANA-servern genom att ange servernamnet.Du kan också välja Använd Windows-autentisering på en Windows-dator eller Kerberos på en Mac.Avsluta genom att välja Logga in.

### Publicera på servern

Du behöver inte ange inloggningsuppgifter för att komma åt en datakälla eller en arbetsbok om du publicerar den till Tableau Server med SSO aktiverat.Gör så här för att aktivera SSO när du publicerar en datakälla eller arbetsbok till Tableau Server:

1. Välj Server, Publicera datakälla eller server, Publicera arbetsbok.
2. Under **Datakällor** väljer du Redigera.
3. I dialogrutan Hantera datakällor gör du följande:
    
    - Välj Publiceringstyp: Inbäddad i arbetsbok eller Publicerad separat.
    - Välj Inloggningsuppgifter för Viewer för autentisering.
4. Välj Publicera.

## Så här uppdaterar du HANA-extrakt när du använder SSO

Du kan använda verktyget Tableau-dataextrakt för att automatisera extraktuppdateringen.Följande kommando uppdaterar till exempel ett publicerat SAP HANA-extrakt med namnet ”mydatasource.”Det här kommandot anger följande:

- Namnet på din Tableau-server
- Namnet på den datakälla som ska uppdateras

`C:\Program Files\Tableau\Tableau 10.2\bin>tableau refreshextract --server https://mytableauserver --datasource mydatasource`

Mer information om verktyget finns i [Tableau Data Extract Command-Line Utility](https://help.tableau.com/current/pro/desktop/sv-se/extracting_TDE.htm).

## Prestandatips

### Använd insamling av kolumnmetadata

Tableau stöder insamling av kolumnmetadata, vilket kan förbättra laddningstiden för vissa vyer.

När Tableau läser kolumnmetadata för en tabell eller vy använder den som standard en förinställd sökning i tabellen.

**Obs!** Insamling av kolumnmetadata är oftast det mest exakta alternativet, men det kan ta längre tid att bearbeta.

Du kan inaktivera förberedda metadata för sökningar med en TDC-fil.När du använder insamling av kolumnmetadata använder Tableau ODBC API, SQLColumns.Även om denna metod är snabbare, kanske den inte är lika korrekt.Använd det här alternativet försiktigt och endast när det verkar vara ett bra tillvägagångssätt för dina data.Använd följande funktioner för att aktivera kolumnmetadata via SQLColumns:

- CAP\_ODBC\_METADATA\_SUPPRESS\_EXECUTED\_QUERY
- CAP\_ODBC\_METADATA\_SUPPRESS\_PREPARED\_QUERY

**Obs!** För att tillämpa dessa funktioner på tillfälliga tabeller måste du installera Tableau Server 2019.3.6 eller senare.

### TDC-exempel för SAP HANA

Din TDC-fil ska se ut som i följande exempel.

<?xml version='1.0' encoding='utf-8' ?>
<connection-customization class='saphana' enabled='true' version='9.3'>
<vendor name='saphana' />
<driver name='saphana' />
<customizations>
<customization name='CAP\_ODBC\_QUERY\_USE\_PREPARE\_PARAMETER\_MARKER' value='yes' />
</customizations>
</connection-customization>

Mer information om hur du använder TDC-filer finns i ”Skapa en TDC-fil” i avsnittet [Anpassa och justera ODBC-anslutningar](https://help.tableau.com/current/pro/desktop/sv-se/odbc_customize.htm).

> [!IMPORTANT]
> 
> **Viktigt:** Se till att du inkluderar enabled=’true’ i din linje för anpassning av anslutningen.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.

- [Konfigurera extern OAuth för SAP HANA](https://help.tableau.com/current/pro/desktop/sv-se/config_oauth_hana.htm) - Konfigurera din anslutning för att använda en extern identitetsprovider.
- [Konfigurera SSL för JDBC-anslutningar](https://help.tableau.com/current/pro/desktop/sv-se/jdbc_ssl_config.htm) - Allmän information om installation av pålitliga SSL-certifikat för JDBC-anslutningar.
- [Anpassa SAP HANA-anslutningar för att aktivera SAML-kryptering](https://community.tableau.com/s/question/0D54T00000G54siSAB/customize-sap-hana-connections-to-enable-saml-encryption) - Artikel om att aktivera kryptering genom att skapa en TDC-fil.
- [Tableau och JDBC](https://help.tableau.com/current/pro/desktop/sv-se/jdbc_tableau.htm) - Tips för att använda och felsöka JDBC-drivrutiner med Tableau.
- [Anpassa och ställa in en anslutning](https://help.tableau.com/current/pro/desktop/sv-se/connect_customize.htm) – Beskriver hur du använder TDC- och egenskapsfiler för att anpassa anslutningar.
- [Använda en TDC-fil med Tableau Server](https://kb.tableau.com/articles/howto/using-a-tdc-file-with-tableau-server?lang=sv-se) - Tableau Knowledge Base-artikel om att använda en TDC-fil med Tableau Server.

## Andra artiklar i det här avsnittet