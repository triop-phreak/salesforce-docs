---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 091159c1fca4519db89e057c375c6ef23d6aabc510c37a4e1fad2e174cfa074b
title: Teradata
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/examples_teradata.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/examples_teradata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7d88213b54e96d6d39ef5b7bac4fcd082585ffc44a46eac31ceae26130f4435
description: Connect Tableau to a Teradata database or Unity server and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Teradata

Detta ämne beskriver hur du ansluter Tableau till en Teradata-databas eller en Teradata Unity-server och ställer in datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- För Teradata-databas: Ange namnet på den server som du vill ansluta till
- För Teradata Unity-server: Ange namnet på den server som du vill ansluta till
- Autentiseringsmetod: Teradata-databas, LDAP eller integrerad autentisering
- Användarnamn och lösenord beroende på miljön
- Behöver du en krypterad anslutning?
- (Valfritt) Frågemärkning och inledande SQL-sats körs varje gång Tableau ansluter

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du Teradata. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange namnet på servern som fungerar som värd för den databas som du vill ansluta till.
        
        Obs! Du kan ansluta till en Teradata Unity-server genom att ange rätt URL i textrutan Server.
    2. Välj hur du vill logga in på servern. Ange om du vill använda den inbyggda autentiseringen av Teradata-databas, LDAP eller Integrerad autentisering.
        
        Om servern är lösenordsskyddad och du inte befinner dig i en Kerberos-miljö, måste du välja Teradata-databas eller LDAP och ange användarnamn och lösenord.
    3. Markera kryssrutan Kräv kryptering om du behöver en krypterad anslutning.
    4. (Valfritt) Välj Frågemärkning och inledande SQL.
    5. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Från listrutan Databas trycker du på sökikonen eller anger schemanamnet i textrutan och trycker på sökikonen. Sedan väljer du schema.
    3. I textrutan Tabell trycker du på sökikonen eller anger tabellnamnet och trycker på sökikonen. Sedan väljer du tabell.
        
        Du kan även specificera en lagrad procedur i databasen. Mer information och en lista över begränsningar som är specifika för Teradata-databaser finns i [Använda en lagrad procedur](https://help.tableau.com/v0.0/pro/desktop/sv-se/connect_basic_stored_procedures.htm).
    4. Dra tabellen eller den lagrade proceduren till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/v0.0/pro/desktop/sv-se/customsql.htm).

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

## Använd frågemärkningar för att öka prestandan

När du ansluter till en Teradata-databas kan du välja att definiera frågemärkningssatser som körs under anslutningen. Dessa satser kan öka prestandan och de utnyttjar de inbyggda säkerhetsreglerna i databasen.

Med hjälp av frågemärkningar kan du överföra parametrar till Teradata-miljön. Du kan använda dessa för att skapa en arbetsbok för att filtrera data baserat på säkerhetsregler som finns i databasen. Du kan till exempel skicka in den aktuella användarens användarnamn för Tableau Server så att endast de data som är specifika för den användaren visas vid inläsning av vyn. Frågemärkning kan även användas för att förbättra prestandan. När du ansluter till Teradata kan du definiera en karta mellan namnet på de attribut som skickas till frågemärkningen och motsvarande värden från Tableau.

**Obs!** Den här funktionen stöds för närvarande inte för webbredigering.

**Så här ställer du in frågemärkning:**

1. På sidan Datakälla väljer du Data > Frågemärkning och Inledande SQL.
2. I den efterföljande dialogrutan anger du namn/värdepar i den översta textrutan etiketterad frågemärkning. Du kan använda listrutan Infoga för att lägga till Tableau-värden. Tableau-värdena beskrivs i tabellen nedan.<table class="FormatA" style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-collapse: collapse;"><colgroup><col title="1" style="width: 25%;"><col title="2" style="width: 50%;"><col title="3" style="width: 25%;"></colgroup><thead><tr><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Värde</th><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Beskrivning</th><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Exempel</th></tr></thead><tbody><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;TableauMode&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Läget Tableau används vid generering av frågor. Detta värde kommer antingen att vara ”Ansluts” vid hämtning av metadata eller ”Analytisk” vid hämtning av faktiska data.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Ansluta eller analytisk</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;LoginUser&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Användarnamnet på den person som är inloggad i databasen.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">jjohansson</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;ServerUser&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>Den inloggade serveranvändaren. Inkluderar inte domännamn.</p><p class="note"><strong>Obs!</strong>&nbsp;<code>ProxyUser</code> visar samma värde som <code>ServerUser</code>. <code>ProxyUser</code> konfigurerar dock impersonering och lagrar Tableau Server-användaren i frågemärkningsparametern. Om du använder frågemärkning av säkerhetsskäl, bör du använda <code>ProxyUser</code> i&nbsp;stället. Detta säkerställer att frågeresultaten inte delas mellan olika användare. <code>ServerUser</code> bör endast användas i granskningssyfte.</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">jjohansson</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;ServerUserFull&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>Den inloggade serveranvändaren inklusive domännamnet (om servern använder Active Directory).</p><p class="note"><strong>Obs!</strong>&nbsp;<code>ProxyUserFull</code> visar samma värde som <code>ServerUserFull</code>. <code>ProxyUserFull</code> konfigurerar dock impersonering och lagrar Tableau Server-användaren i frågemärkningsparametern. Om du använder frågemärkning av säkerhetsskäl, bör du använda <code>ProxyUserFull</code> i&nbsp;stället. Detta säkerställer att frågeresultaten inte delas mellan olika användare. <code>ServerUserFull</code> bör endast användas i granskningssyfte.</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">domän.johan\jjohansson</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;ProxyUser&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>Används vid konfiguration av impersonering på servern. Anger användarnamnet för den aktuella serveranvändaren.</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">jjohansson</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;ProxyUserFull&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>Används vid konfiguration av impersonering på servern. Anger användarnamnet och domännamnet för den aktuella serveranvändaren.</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">domän.johan\jjohansson</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;TableauApp&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Namnet på Tableau-programmet.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Professional eller Tableau Server</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;TableauVersion&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Versionen av Tableau-programmet</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">6100.11.0428,0300</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;WorkbookName&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Namnet på arbetsboken. Observera att detta endast fungerar för datakällor som är inbäddade i arbetsboken.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Ekonomisk-analys</td></tr></tbody></table>

Nedan visas ett exempel på en frågemärkningssats. Det här exemplet skickar användarnamnet för den aktuella serveranvändaren.

ApplicationName=<TableauApp>Version=<TableauVersion>ProxyUser=<ProxyUser>TableauMode=<TableauMode>

Tableau kontrollerar satsen för fel när du skriver. När den är giltig visas en grön bockmarkering längst ner i textrutan.

![En dialogruta för att validera frågemärkning och ange din initiala SQL.](/tableau/next/sv-se/pro/desktop/sv-se/Img/connectionex_teradata2.png)

## Använd initiala SQL-kommandon

När du ansluter till en Teradata-databas kan du eventuellt ange ett SQL-kommando som körs en gång vid anslutning. Mer information om hur du lägger till dessa kommandon i anslutningen finns i [Köra inledande SQL](https://help.tableau.com/v0.0/pro/desktop/sv-se/connect_basic_initialsql.htm).

**Obs!** Om Tableau upptäcker att den initiala SQL-nyttolasten inte kan levereras i en fråga försöker den dela upp frågan i separata satser, där varje sats måste avslutas med ett semikolon följt av ett tecken för ny rad utan några ytterligare tecken (t.ex. ett extra mellanslag) däremellan. Detta krav är viktigt eftersom om det finns ett semikolon inne i en sats, till exempel i en strängliteral, kan det inte vara säkert att dela på satsen vid det laget. Om den initiala SQL-koden du anger i Tableau returnerar ett fel och samma initiala SQL anses giltig av Teradata-databaserna, kan det hända att Tableau har delat upp frågan på ett felaktigt sätt. Om detta sker kan du testa att manuellt omformatera SQL-koden i Tableau.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/v0.0/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/v0.0/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.