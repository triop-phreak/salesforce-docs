---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 272bcde2c4b57699b20b6764b5bc550f081b4420f43a2ecf1da598c5401f10a0
title: Amazon Athena
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_amazonathena.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_amazonathena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6de551a02085033d46d3780191d36de5f0d4f25098e37240c4548b10f2da313b
description: Connect Tableau to Amazon Athena data and set up the data source, including OAuth options.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Amazon Athena

I den här artikeln beskrivs hur du ansluter Tableau till Amazon Athena-data och konfigurerar datakällan.Mer information om hur du använder OAuth/OIDC med Amazon Athena finns i [Konfigurera OAuth för Amazon Athena IAM](https://help.tableau.com/current/pro/desktop/sv-se/amazon_athena_idp.htm).

**Obs!** Port 443 (ssl) och 444 måste vara öppna för att ansluta till Amazon Athena.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på servern som fungerar som värd för den databas som du vill ansluta till.Använd följande format: athena.\[region\].amazonaws.com.Exempel: `athena.us-east-1.amazonaws.com`
- Namn på S3-uppsamlingskatalogen.Exempel: `s3://aws-athena-query-results-123456785678-us-eastexample-2/`
- Amazon Web Services-åtkomstnycklar (AWS) (åtkomstnyckel-ID och hemlig åtkomstnyckel).Mer information finns i [Access keys](http://docs.aws.amazon.com/general/latest/gr/aws-sec-cred-types.html#access-keys-and-secret-access-keys) (åtkomstnycklar) på AWS-webbplatsen.
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

> [!TIP]
> 
> **Tips:** För att stödja flera användare och arbetsgrupper kan du lägga till en arbetsgrupp i serverfältet.Exempel: `athena.us-east-1.amazonaws.com:443;Workgroup=Name`

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du Amazon Athena.För en fullständig lista över dataanslutningar väljer du Mer under Till en server.Gör sedan följande:
    
    1. Ange namnet på servern.
    2. Ange ett namn på S3-uppsamlingskatalogen.
    3. Ange ID för AWS-åtkomstnyckel i fältet Användarnamn.
    4. Ange hemlig AWS-åtkomstnyckel i fältet Lösenord.
    5. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
    6. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standarddatakällan under **Anslutningar**.
    2. Välj den katalog och databas du vill arbeta med.
    3. Dra en eller flera tabeller till din arbetsyta.
    4. Välj bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

> [!TIP]
> 
> **Tips**: Om du bara ser den vanliga **AwsDataCatalog** i listrutemenyn Katalog kan du lägga till raden `MetadataRetrievalMethod=ProxyAPI` till en athena.properties-fil för att kringgå problemet.Mer information finns i[Anpassa JDBC-anslutningar med hjälp av en egenskapsfil](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file).

## Anpassa JDBC-anslutningar

Amazon Athena använder en JDBC-anslutning som du kan anpassa med hjälp av en egenskapsfil.Mer information finns i [Customize JDBC Connections Using a Properties File](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file) i Tableau Community.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.

- [Connect to your S3 data with the Amazon Athena connector in Tableau 10.3](https://www.tableau.com/sv-se/about/blog/2017/5/connect-your-s3-data-amazon-athena-connector-tableau-103-71105) – Tableau blogginlägg med länkar till Amazon-resurser.
- [Tableau Desktop kan inte ansluta till Amazon Athena via proxy med felkoden 37CE01A3](https://kb.tableau.com/articles/Issue/Tableau-Desktop-Fails-To-Connect-to-Amazon-Athena-through-Proxy-With-Error-Code-37CE01A3?lang=sv-se) – artikel i Tableaus kunskapsbas med steg för att lösa problemet.

## Andra artiklar i det här avsnittet