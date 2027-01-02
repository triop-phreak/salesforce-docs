---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c3198d54ad70174c8a52d93f4c815f9fa085f37154f0cdf94bf85f560a8cbb3
title: Amazon S3
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_amazons3.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_amazons3.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ab4b7e313cd5417a4b1c7632c42326642a65ad584c224e5ec00a58513fdaa73
description: Connect Tableau to the driverless Amazon S3 connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Amazon S3

I den här artikeln beskrivs hur du ansluter Tableau till en automatiserad Amazon S3-koppling och konfigurerar datakällan.

## Innan du börjar

Samla in följande kopplingsinformation innan du börjar:

- S3-bucketens AWS-region.
- Namnet på S3-bucketen.
- AWS IAM-åtkomstnyckeln för din S3-bucket (nyckel-ID och hemlig åtkomstnyckel).

### Behörigheter

Se till att AWS IAM-användaren har läsbehörighet för S3-bucketen.

### Rekommendationer

Följande rekommendationer kan bidra till att förbättra prestanda:

- Klienten körs i en AWS-miljö (till exempel Tableau Server installerat på en EC2-instans eller Tableau Cloud).
- Åtkomst inom samma region ger bättre prestanda än stöd för bucket över olika regioner. Stöd för bucket över olika regioner kan medföra extra kostnader på grund av avgifter för utmatning av data.

### Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under **Anslut** väljer du **Amazon S3** från listan över **Ytterligare** **kopplingar.**
2. Välj **Installera och starta om Tableau** för att installera kopplingen.
3. Efter omstart av Tableau går du till **Anslut** och väljer sedan **Amazon S3** från listan över installerade kopplingar.
4. Ange bucketregion, bucketnamn, ID-åtkomstnyckel och hemlig åtkomstnyckel.
5. Välj **Logga in**.
6. I innehållet i din bucket väljer du en fil som du vill ansluta till.
7. Välj **Anslut.**

### Konfigurera datakällan

Utför följande steg för att konfigurera datakällan.

1. (Valfritt) Välj datakällans standardnamn överst på sidan.
2. Ange ett unikt namn för datakällan för användning i Tableau.
3. Dra den fil eller de filer du vill ansluta till från den vänstra rutan till arbetsytan.
4. Starta analysen genom att välja fliken på blad 1.

### Förena dina data

Du kan sammanföra filer från din S3-bucket. Se [Förena dina data](https://help.tableau.com/current/pro/desktop/sv-se/union.htm) för mer information om förening.

**Föreningar med jokertecken**

För att genomföra en förening med jokertecken med filer i undermappar, måste rotmappen eller bucketen ha minst en fil i föreningen som motsvarar strukturen för filerna i undermapparna. Denna fil är den första filen som du kopplar till när du skapar föreningen.

Föreningar med jokertecken kan användas med CSV-filer men stöds inte för Excel-filer.

### Kända problem och begränsningar

Följande avsnitt tar upp kända problem och begränsningar som kan påverka genomförandet när du använder Amazon S3-kopplingen.

**Obs!** Den här kopplingen stöds för närvarande inte i Tableau Prep-webbredigering eller virtuella anslutningar.

**Autentisering av kända problem och begränsningar**

- Det finns endast stöd för autentisering via Amazon IAM användarhemlig nyckel/åtkomstnyckel utan sessionstoken.

**Publicera kända problem och begränsningar**

- Arbetsböcker och datakällor måste publiceras med autentiseringsalternativet "Inbäddat lösenord". "Fråga användare" stöds för närvarande inte.

**Kända problem och begränsningar vid förening**

- Endast Tableau Desktop stöder förening med jokertecken.
- Web Authoring stöder endast användardefinierad manuell förening (dra filer).
- Förening med jokertecken stöder inte Excel-filer.

**Kända problem och begränsningar för filtyper**

- Parquet-,.csv-, komprimerade .gz- och Excel-filer stöds för närvarande.
- Alla data importeras i strängformat.
- Endast UTF-8-kodning stöds.
- Du kan inte förena eller sammanföra olika filtyper i en enkel anslutning (till exempel Parquet och .csv tillsammans).
- Endast kommaavgränsade .csv-filer stöds för närvarande.
- Filstorleksgränsen är 15 GB.
- Den kumulativa resultatuppsättningen för en koppling eller förening får inte vara större än 15 GB.
- Excel-filer kan för närvarande inte överstiga ~100 MB på grund av ett prestandaproblem med Excel-filtolkaren i anslutningen.

**Ytterligare kända problem och begränsningar för Parquet-filer**

- Parquet-filer ska vara i det format som beskrivs i vår [Hyper API-dokumentation](https://tableau.github.io/hyper-db/docs/sql/external/formats/#external-format-parquet).
- Kapslade kolumner stöds inte och därför inte heller de kapslade typerna MAP och LIST.
- Typerna BSON, UUID och ENUM stöds inte.
- Den fysiska typen FIXED\_LEN\_BYTE\_ARRAY utan någon logisk eller konverterad typ stöds inte.
- Typen DECIMAL stöds endast upp till 8 byte (18 decimalsiffror). Överväg att använda en dubbel om du behöver fler än 18 decimalsiffror.
- Typerna TIME\_MILLIS och TIME\_NANOS stöds inte. Överväg att använda TIME\_MICROS istället.
- Den inaktuella BIT\_PACKED-kodningen stöds inte. Inga nya Parquet-filer bör använda denna kodning eftersom den varit inaktuell i över ett halvt decennium.
- DELTA\_LENGTH\_BYTE\_ARRAY-kodningen och den senaste BYTE\_STREAM\_SPLIT-kodningen stöds inte, eftersom de inte är skrivna av något bibliotek.
- Komprimeringar som stöds är SNAPPY, GZIP, ZSTD och LZ4\_RAW.

**Ansluta till data i regioner i Kina**

Från och med version 2.1.4 av Amazon S3-kopplingen går det att ansluta till data i AWS regioner i Kina, med följande begränsningar:

- Tableau Desktop, Tableau Server och Tableau Cloud kan ansluta till Excel-filer utan begränsningar.
- CSV- och parquet-filer är inte tillgängliga i Tableau Desktop och Tableau Cloud.
- Tableau Server kan konfigureras för åtkomst till CSV- och parquet-filer med hjälp av följande TSM-kommando:
    
    tsm configuration set -k hyper.external\_allow\_custom\_endpoints -v 1 --force-keys

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.

- [Optimera din Amazon Redshift- och Tableau-programvarudistribution för bättre prestanda](https://www.tableau.com/sv-se/asset/optimize-tableau-amazon-redshift-deployment-whitepaper) – Tableau-vitbok (registrering eller inloggning krävs)
- [Utforska stordataanalys med Amazon Redshift](https://www.tableau.com/sv-se/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift) – Tableau-webbseminarium på begäran (registrering eller inloggning krävs)