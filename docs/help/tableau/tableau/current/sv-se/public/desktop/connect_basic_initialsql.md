---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0ab198ee0694794ba6c546416f9d8ab332c5ea8385bc1278936af4cd9c1be10
title: Köra inledande SQL
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/connect_basic_initialsql.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/connect_basic_initialsql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6d5bea8472d27fb5327bbfb2f2bd76e495ff51a0f1c51f45597030a6945486d
description: Run an initial SQL command when connecting to a database, including parameters and deferred execution.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Köra inledande SQL

**Obs!** Tableau Prep Builder version 2019.2.2 och senare stöder användning av inledande SQL, men stöder ännu inte alla alternativ som stöds av Tableau Desktop. Mer information om hur du använder inledande SQL med Tableau Prep Builder finns i [Använda inledande SQL för att skicka frågor till dina anslutningar](https://help.tableau.com/current/prep/sv-se/prep_connect.htm#initial_SQL) i Tableau Prep Builder Salesforce-hjälpen.

När du ansluter till vissa databaser kan du ange ett inledande SQL-kommando som körs eller använder ett cachelagrat värde när en anslutning görs till databasen, till exempel när du öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server.

**Obs!** Inledande SQL skiljer sig från en anpassad SQL-anslutning.En anpassad SQL-anslutning definierar en relation (eller tabell) som man kan göra sökningar mot.Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

Du kan använda det här kommandot för att:

- Konfigurera tillfälliga tabeller som används under sessionen.
- Konfigurera en anpassad datamiljö.

Du kan lägga till ett inledande SQL-kommando i dialogrutan Serveranslutning eller på sidan Datakälla.

Obs! Om datakällan stöder körning av en inledande SQL-sats visas länken inledande SQL i det nedre vänstra hörnet av dialogrutan Serveranslutning.Information om datakällan finns i [Kopplingar som stöds](https://help.tableau.com/current/pro/desktop/sv-se/exampleconnections_overview.htm).

## Så här använder du inledande SQL

1. Klicka på Inledande SQL i dialogrutan Serveranslutning.Välj annars Data > Inledande SQL eller Data > Frågemärkning och inledande SQL på sidan Datakälla, beroende på vilken databas du ansluter till.
2. Ange SQL-kommandot i dialogrutan Inledande SQL.Du kan använda listrutemenyn Infoga för att skicka parametrar till datakällan.
    
    ![Inledande SQL-inställning med ett textfält för att ange SQL-satser.](/tableau/current/sv-se/public/desktop/sv-se/Img/connect_basic_initialsql.png)

**Obs!** Tableau undersöker inte om satsen innehåller några fel.Denna SQL-sats skickas till databasen när du ansluter.

Din programvarulicens kan begränsa dig från att använda inledande SQL med din anslutning.Om du publicerar på Tableau Server måste servern vara konfigurerad för att tillåta inledande SQL-satser.Serverprogramvaran är som standard konfigurerad så att dessa satser kan köras när arbetsboken laddas i en webbläsare.

Administratörer kan konfigurera servern så att den ignorerar inledande SQL-satser genom att använda kommandot `tsm configuration set`:

`tsm configuration set -k vizqlserver.initialsql.disabled -v true`

Om servern inte tillåter inledande SQL-satser öppnas arbetsboken, men de inledande SQL-kommandona skickas inte.

Mer information om kommandot `tsm configuration set` finns i [Tableau Server-hjälpen](https://help.tableau.com/current/server/sv-se/cli_configuration_tsm.htm#TSMSet).

## Parametrar i en inledande SQL-sats

Du kan skicka parametrar till datakällan i en inledande SQL-sats.För följande lista finns flera fördelar med att använda parametrar i en inledande SQL-sats.

- Du kan konfigurera impersonering med parametrarna TableauServerUser eller TableauServerUserFull.
- Om datakällan stöder det kan du ställa in säkerhet på radnivå (till exempel för Oracle VPD eller SAP Sybase ASE), för att se till att användarna bara ser de data som de har behörighet att se.
- Du kan ge mer information vid loggföring, till exempel Tableau-versionen eller arbetsbokens namn.

Följande parametrar stöds i en inledande SQL-sats:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Parameter</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Beskrivning</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Exempel på returnerat värde</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauServerUser</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Användarnamnet för den aktuella serveranvändaren.Använd den här parametern när du konfigurerar impersonering på servern.Returnerar en tom sträng om användaren inte är inloggad på Tableau Server.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">jjohansson</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauServerUserFull</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Användarnamn och domän för aktuell serveranvändare.Använd den här parametern när du konfigurerar impersonering på servern.Returnerar en tom sträng om användaren inte är inloggad på Tableau Server.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">domän.johan\jjohansson</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauApp</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Namnet på Tableau-programmet.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Professional</p><p>Tableau Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">TableauVersion</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Version av Tableau-programmet.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">9,3</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">WorkbookName</span></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Namn på Tableau-arbetsboken.Används endast i arbetsböcker med en inbäddad datakälla.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Ekonomisk-analys</td></tr></tbody></table>

> [!WARNING]
> 
> **Varning:**Tableau Desktop inkluderar inte en domän.Du kan inkludera en om du inte använder delegering och ställer in tsm configuration set -k DelegationUseFullDomainName=-v true--force-nycklar

Följande exempel visar olika sätt du kan använda parametrarna i en inledande SQL-sats på.

- Det här exemplet ställer in säkerhetskontexten på Microsoft SQL Server:
    
    `EXECUTE AS USER = [TableauServerUser] WITH NO REVERT;`
- Det här exemplet visar hur du i en DataStax-datakälla kan använda parametrar för att lägga till information för loggföringen eller för att konfigurera en sessionsvariabel för att hålla koll på dina data:
    
    `SET TABLEAUVERSION [TableauVersion];`
- Det här exemplet kan användas för att hjälpa till att konfigurera säkerhet på radnivå för Oracle VPD:
    
    `begin`
    
     `DBMS_SESSION.SET_IDENTIFIER([TableauServerUser]);`
    
    `end;`
    
    Obs!Oracle PL/SQL-block kräver ett efterföljande semikolon för att avsluta blocket.Se Oracle-dokumentationen för korrekt syntax.

### Skjuta upp exekvering till servern

Du kan skjuta upp en inledande SQL-sats, så att den endast exekveras på servern.En anledning till att skjuta upp exekveringen till servern är om du inte har behörighet att exekvera de kommandon som konfigurerar impersoneringen.Använd taggarna <ServerOnly></ServerOnly> för att bifoga kommandon som endast ska exekveras på servern.

Exempel:

CREATE TEMP TABLE TempTable(x varchar(25));
INSERT INTO TempTable VALUES (1);
<ServerOnly>INSERT INTO TempTable Values(2);</ServerOnly>

### Säkerhet och impersonering

När du använder parametern TableauServerUser eller TableauServerUserFull i en inledande SQL-sats skapar du en dedikerad anslutning som inte kan delas med andra användare.Detta kommer också att begränsa delningen av cacheminnet, vilket kan förbättra säkerheten men även göra prestandan långsammare.

**Obs!**Tableau Bridge har inte stöd för SQL-impersonering med inledande SQL.

## Felsöka ”skapa tabell” för MySQL- och Oracle-anslutningar

#### För MySQL-anslutningar listas inte tabellerna när inledande SQL har använts för att skapa tabellen

När du har anslutit till MySQL och kör en inledande SQL-sats kan det hända att tabellerna inte visas på grund av hur Tableau skapar sökningen.

CREATE TABLE TestV1.testtable77(testID int);

Om du vill lösa problemet lägger du till `IF NOT EXISTS` i SQL-satsen:

CREATE TABLE IF NOT EXISTS TestV1.TestTable(testID int);

#### För Oracle-anslutningar leder användningen av inledande SQL för att skapa tabeller till att Tableau stannar

När du har anslutit till Oracle och kör en inledande SQL-sats stannar Tableau med ett snurrande hjul på grund av hur Tableau skapar sökningen.

CREATE TABLE TEST\_TABLE (TESTid int)

Använd följande SQL-sats och se om det löser problemet:

BEGIN
EXECUTE IMMEDIATE 'create table test\_table(testID int)';
EXCEPTION
WHEN OTHERS THEN NULL;
END;