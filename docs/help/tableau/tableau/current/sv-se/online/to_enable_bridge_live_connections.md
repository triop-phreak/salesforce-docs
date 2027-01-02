---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b4403e2bc32e0bdfb40d8c7564529070a3dc3f8dbf193f016c03e956f8893dc
title: Konfigurera pooler
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_enable_bridge_live_connections.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a92b5c4019a6e589015815d0850e16815880f0401c144da8fd0811e46c9c6ab4
description: Configure pools for load balancing Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera pooler

I det här avsnittet beskrivs hur platsadministratörer kan konfigurera och hantera gruppering av Bridge-klienter.Med gruppering kan klienter på platsen belastningsutjämna dataaktualitet för datakällor eller virtuella anslutningar som ansluter till privata nätverksdata.

Syftet med en pool är att distribuera (eller belastningsutjämna) dataaktualitetsuppgifter bland de tillgängliga klienterna i en pool vars åtkomst omfattas av en domän inom det privata nätverket.Pooler mappas till domäner, vilket ger dig möjligheten att dedikera pooler till att hålla specifika data aktuella och upprätthålla säkerhet genom att begränsa åtkomst till skyddade domäner i det privata nätverket.Pooler mappas till domäner via routningsregler, vilket innebär att du kan utse pooler som ska hålla specifika data aktuella och upprätthålla säkerhet genom att begränsa åtkomst till skyddade domäner i det privata nätverket.

Tableau Cloud distribuerar uppgifter slumpmässigt mellan de tillgängliga klienterna i en pool.Om en klients anslutning bryts under en pågående åtgärd misslyckas de pågående uppgifterna.Nya försök av livefrågor görs dock omedelbart på en annan klient i poolen utan att någon manuell åtgärd krävs.

Även om klienten i poolen som utför dataaktualitetsuppgiften väljs ut slumpmässigt, omdirigeras uppgiften automatiskt till en annan tillgänglig klient i poolen om den första klienten av någon anledning inte längre kan utföra uppgiften.Inget ytterligare ingripande krävs från din eller användarnas sida för att stödja eller hantera klientpoolen.

Gruppering optimeras för att hålla datakällor eller virtuella anslutningar som ansluter till data på ett eller flera privata nätverk aktuella.Stöd för gruppering omfattar inte datakällor som använder Bridge-scheman (äldre).

I allmänhet optimeras gruppering för följande situationer:

- **Bridge används som en kritisk tjänst.**Om organisationen kräver att live-frågor och stöd för schemalagd uppdatering måste vara tillgängligt även om en klient blir otillgänglig.
- **Klienten körs på maxkapacitet.**Om den befintlgia trafiken på platsen överstiger den aktuella kapaciteten hos klienten.
- **Tableau Cloud-hanterade scheman för filbaserade datakällor.**Från och med Bridge-versionen 2021.4.3 använder Bridge-pooler uppdateringsscheman för Bridge för filbaserade datakällor.
- **Hålla data uppdaterade på flera privata nätverk.**
- **Virtuella anslutningar.**(Kräver Data Management) Bridge måste uppdatera data i virtuella anslutningar som ansluter till privata nätverksdata.Mer information om virtuella anslutningar finns i [Om virtuella anslutningar och datapolicyer](https://help.tableau.com/current/online/sv-se/dm_vconn_overview.htm).

### Innan du konfigurerar poolen

Innan du kan konfigurera en klientpool för platsen ska du gå igenom följande:

- Klienter måste vara installerade och igång.Mer information om programvara och maskinvara finns i [Planera driftsättningen av Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_scale.htm#system).
- Klienter har konfigurerats till att köras som en tjänst.Mer information finns i [Programläge jämfört med tjänstläge](https://help.tableau.com/current/online/sv-se/to_bridge_client.htm#mode).
- Den användare som har autentiserats till en klient är en Tableau Cloud\-platsadministratör.Mer information om användningen av Bridge finns i [Planera driftsättningen av Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_scale.htm).
- Du håller virtuella anslutningar aktuella genom att säkerställa att alla klienter i poolen använder Bridge 2021.4 (eller senare).
- För att ladda balansfilsbaserade datakällor ska du säkerställa följande:
    - Alla kunder i poolen kör Bridge 2021.4.3 (eller senare).
    - Referenser till fildata måste använda den fullständiga UNC-sökvägen som innehåller servernamnet eller värdnamnet.Mer information finns i [Om Bridge-klienten](https://help.tableau.com/current/online/sv-se/to_bridge_client.htm).
    - Filbaserade datakällor är endast extrahera.

#### Anmärkning om användarroller

Endast platsadministratörer, eller användare med rollen Platsadministratör eller Platsadministratör – Creator, kan konfigurera och upprätthålla grupperade klienter.Oavsett vilken typ av användare som har autentiserats till klienten kan endast platsadministratörer lägga till nya pooler, lägga till klienter till en pool, ta bort klienter från en pool och övervaka klioenter i en pool.

#### Anmärkning om uppdateringsjobb

På sidan Jobb kan du se slutförda, pågående, väntande, avbrutna och pausade Bridge-uppdateringsjobb som använder uppdateringsscheman för Bridge.Detta inkluderar uppdateringar för filbaserade och icke-filbaserade datakällor.Mer information finns i [Om Bridge-uppdateringsjobb](https://help.tableau.com/current/online/sv-se/server_backgrounder_job_management.htm#bridge).Mer information om olika sätt att övervaka Bridge-aktivitet finns i [Övervaka uppgifter gällande dataaktualitet](https://help.tableau.com/current/online/sv-se/to_bridge_manage.htm#monitor).

### Steg 1: Kontrollera att klienter kan ansluta till platsen

För att Bridge ska fungera med platsen måste du bevilja klienter tillstånd att autentisera till platsen.

1. Logga in på Tableau Cloud med dina platsadministratörsuppgifter och gå till sidan Inställningar.
2. Klicka på fliken **Autentisering** och bekräfta att kryssrutan **Låt klienter ansluta till den här Tableau Cloud-platsen automatiskt** under rubriken Anslutna klienter har markerats.Mer information om den här kryssrutan finns i [Öppna platser från anslutna klienter](https://help.tableau.com/current/online/sv-se/to_connected_clients.htm).
    
    **Obs!** Om kryssrutan har markerats måste alternativet Anslutna klienter aktiveras för att stödja flerfaktorsautentisering med Tableau-autentisering.Om Anslutna klienter har inaktiverats för platsen kan Bridge endast stödja autentisering via användarnamn och lösenord till Tableau.

### Steg 2: Konfigurera en pool

Pooler, som kräver Bridge 2021.4 (eller senare), hjälper till att dirigera live-frågor och extraktuppdateringar till rätt privata nätverk.Använd pooler för att komma åt data som distribuerats över flera privata nätverk, aktivera extraktuppdateringar för filbaserade datakällor och för att stödja dataaktualitetsuppgifter för virtuella anslutningar.

1. På fliken Bridge, under Gruppering, klickar du på knappen Lägg till ny pool.
2. I dialogrutan anger du ett nytt poolnamn i textrutan Pool och klickar på Spara.

När du har konfigurerat minst en pool associerar Tableau Cloud som en del av publiceringsprocessen vissa datakällor eller virtuella anslutningar med Bridge och klientpooler automatiskt.

### Steg 3: Konfigurera routningsregler för dina pooler

Routningsregler meddelar Tableau Cloud vilken pool som ska hantera livefrågor och extraktuppdateringar för en viss domän (eller IP-adress) i ett privat nätverk samt eventuellt ett eller flera projekt.Hantera de här reglerna i Tableau Cloud under platsens **Inställningar > Routningsregler**.Detaljerade konfigurationssteg finns i [Hantera routningsregler](https://help.tableau.com/current/online/sv-se/routing_rules.htm).

Det sammanlagda antalet pooler och routningsregler i din organisation får inte överstiga 100.

#### Routningsgrund

Routningsbeslut fattas enbart utifrån värdnamn eller IP-adress och, när du använder routningsregler, det projekt som innehåller datakällan eller den virtuella anslutningen.Anslutningssträngar och enskilda anslutningsparametrar utvärderas inte och används inte för routning.

#### Regeltyper

- **Tillåt**: mappar matchande trafik i privat nätverk till en angiven namngiven pool.
- **Blockera**: blockerar Bridge-anslutning till den angivna domänen över hela platsen.Blockeringsregler tilldelas ingen pool och gäller över hela platsen (du kan inte blockera en domän endast för specifika projekt).

#### Delade domäner mellan pooler

Om det inte finns en omfattningsdefinition för projekt mappas en domän till endast en pool.Med routningsregler kan flera pooler dela samma domän förutsatt att varje regel parar ihop domänen med en unik uppsättning projekt.

Exempel: dirigera samma domän till olika pooler

När flera projekt behöver komma åt samma underliggande värd med hjälp av dedikerade klientresurser:

- Regel 1: Värden `database.myco.lan` + Projekt A → dirigeras till Pool A
- Regel 2: Värden `database.myco.lan` + Projekt B → dirigerar till Pool B

Varje regel parar ihop värddomänen med ett separat projekt.Det innebär att båda pooler kan dela domänen utan att det orsakar konflikter.

#### Hantera domän- och IP-specifikationer

När du konfigurerar routningsregler anger du de servernamn eller IP-adresser som används i anslutningen till datakällan eller den virtuella anslutningen:

- **Exakt domännamn**: kan vara FQDN eller PQDN (t.ex. mssql.myco.lan, fitness-challenge).Portnummer tillåts inte.
- **Jokertecken**: använd ett inledande jokertecken direkt följt av en punkt för att inkludera underdomäner (till exempel \*.myco.lan).
- **Exakt IPv4-adress**: bokstavliga IPv4-adresser (till exempel 192.168.0.50).IPv6-adresser stöds inte.
- **Undernätsintervall**: använd CIDR-notation för att definiera IP-intervaller (till exempel 10.0.0.0/16).

Obs! Använd inte `*.tableau.com` i routningsregler.Domänen `*.online.tableau.com` används för proxyfiltrering för utgående anslutningar.

#### Syntax och riktlinjer för routningsregler

Tillämpa följande regler när du anger domäner och projekt för routning eller begränsning av Bridge-trafik:

- Det totala antalet pooler och routningsregler får inte överstiga 100.
- Varje kombination av domän och projekt måste vara unik. Det går inte att spara dubblettkombinationer.
- Den angivna domänen eller IP-adressen måste vara tillgänglig för alla Bridge-klienter i den tilldelade poolen.
- Med projektbaserad routning utvärderas projektet som innehåller den publicerade datakällan eller virtuella anslutningen, inte arbetsboken eller flödet som använder den.Webbredigerat innehåll matchas endast per domän.
- Se till att det finns minst en namngiven pool innan du skapar en regel av typen Tillåt.Standardpoolen förblir tillgänglig för bakåtkompatibilitet, men namngivna pooler rekommenderas.
- Du kan använda ett valfritt inledande jokertecken (\*) för att inkludera alla underdomäner. Det måste följas direkt av en punkt (`*.myco.com`).
- Ta inte med portnummer.Exakta domännamn kan vara FQDN eller PQDN.
- Domänposter har stöd för alfanumeriska tecken (`A–Z, a–z, 0–9`) och vanliga symboler (`- . * / @ # % & ( ) + = [ ] { } ; : " , < > ? | \`).

**Obs!** Använd inte `*.tableau.com` i routningsregler.Domänen `*.online.tableau.com` används för proxyfiltrering för utgående anslutningar.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 338px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Scenario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beskrivning</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Exempel</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Exakt domännamn</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kan antingen vara FQDN eller PQDN.Portnummer tillåts inte.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>myco.com</code></p><p><code>

marketing.myco.com</code></p><p><code>oracle.myco.com</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Urval av domännamn</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Du kan använda ett inledande jokertecken (*) för att inkludera alla underdomäner.Tecknet * måste följas direkt av en punkt.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>*.myco.com</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Exakt IPv4-adress</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Använd en fullständig IPv4-adress (förkortningar tillåts inte).IPv6-adresser tillåts inte.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><p><code>255.255.0.1</code></p><p><code>


192.168.0.0</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Intervall av IPv4-adresser</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Använd CIDR-notation för undernätmask om du vill inkludera ett intervall av IPv4-adresser.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>255.255.0.1/16</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Blockeringsregel</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Deny för hela platsen.Blockerar Bridge-anslutningar till matchande värdar för hela platsen, oavsett pool.Tar inte emot någon pooltilldelning.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-weight: normal;"><code>oracle.myco.com</code> (Blockerad)</td></tr></tbody></table>

#### Exempel på routningsregler

**Exempel 1: databasdata**

Anta att du vill att Bridge ska göra följande:

- Utföra dataaktualitetsuppgifter för data som finns på `data.lan` och `sqlserver.myco.lan.`
- Förhindra dataaktualitetsuppgifter för data som finns på `oracle.myco.lan`.

För att Bridge ska kunna stödja det här scenariot konfigurerar du följande regler under platsens **Inställningar > Routningsregler**:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Domän</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Regeltyp</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Pool</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Projekt</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Resultat</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>*.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tillåt</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pool A</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Allt</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Uppdaterar data i <code>data.lan</code>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sqlserver.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tillåt</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">Pool B</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Allt</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Uppdaterar data i <code>sqlserver.myco.lan</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Blockera</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Ingen – över hela platsen)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Allt</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Blockerar dataaktualitetsuppgifter över hela platsen för <code>*.myco.lan</code> (inklusive<code> oracle.myco.lan</code>), medan<code>sqlserver.myco.lan</code> förblir oblockerad via sin uttryckliga regel av typen Tillåt.</td></tr></tbody></table>

**Exempel 2: fildata**

Anta att du har fildata (`\\fileserv.myco.lan\Shared\employees.csv`).Om du vill ge Bridge åtkomst till den här filresursen skapar du en regel av typen Tillåt som tilldelats din målpool med något av följande domänmönster:

- Alternativ 1: `*.lan`
- Alternativ 2: `*.myco.lan`
- Alternativ 3: `fileserv.myco.lan`

Obs! Värddatorn måste tillåta nätverksåtkomst till den delade mappen, hänvisningar måste använda hela UNC-sökvägen och filbaserade datakällor stöder endast extraktuppdateringar.

### Steg 4: Lägg till klienter i en pool

Följ nedanstående procedur för att tilldela klienter som inte redan har tilldelats en pool.

**Obs!** För att stödja dataaktualitetsuppgifter för alla data måste du säkerställa att klienter i poolen använder Bridge 2021.4 (eller senare).

1. På fliken Bridge i tabellen **Otilldelade klienter** navigerar du till den klient som du vill tilldela en pool och klickar på Tilldela.
2. På listrutemenyn Pool väljer du den pool som du vill associera med klienten.
3. Upprepa steg 2 för varje otilldelad klient som du vill tilldela en pool.

## Felsöka gruppering

**Uppdateringsjobb i Bridge misslyckas på grund av något av nedanstående fel.**

Följande fel visas på sidan Jobb och i administratörsvyn Bakgrundsaktiviteter för icke-extrakt.

- ”errorID=NO\_POOLED\_AGENTS\_ASSIGNED”
    
    Det här problemet är specifikt för standardpooler och kan uppstå på grund av en av två anledningar: 
    
    - När serveradressen eller IP-adressen för en datakälla inte matchar någon aktiv routningsregel.Det leder till att uppdateringsjobb dirigeras till standardpoolen, där det kanske inte finns några tilldelade klienter.Se till att det finns en routningsregel av typen Tillåt för datakällans domän och projekt och att regeln pekar till en aktiv pool.
    - När det inte finns några klienter i standardpoolen.Det här problemet kan åtgärdas genom att lägga till minst en Bridge 2020.2-klient (eller senare) till standardpoolen.Mer information finns i [Steg 4: Lägg till klienter i en pool](#step4).
- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL"
    
    De här problemet kan uppstå när det inte finns några klienter i den namngivna poolen.Det här problemet kan åtgärdas genom att lägga till minst en Bridge 2021.4-klient (eller senare) till den namngivna poolen.Mer information finns i [Steg 4: Lägg till klienter i en pool](#step4).
- ”errorID=NO\_AGENT\_IN\_POOL\_SUPPORTS\_REMOTE\_EXTRACT\_REFRESH”
    
    Det här problemet kan uppstå när ett uppdateringsjobb ska köras utan minst en Bridge 2020.2-klient (eller senare) i poolen.Du kan åtgärda det här problemet genom att lägga till minst en Bridge 2020.2-klient (eller senare) till poolen.Mer information finns i [Steg 3: Konfigurera routningsregler för dina pooler](#step3).
- ”errorID=NO\_POOLED\_AGENTS\_CONNECTED”
    
    Det här problemet kan uppstå när ingen av klienterna i poolen är tillgänglig för att köra dataaktualitetsuppgifter.Mer information finns i avsnittet [Konfigurera pooler](#status) ovan.
- ”errorID=REMOTE\_EXTRACT\_REFRESH\_ALL\_AGENTS\_BUSY” eller ”errorMessage: Maximal samtidighet uppnådd” i klienten
    
    De här problemen kan uppstå om antalet uppdateringsjobb som körs vid en viss tidpunkt överstiger kapaciteten för klientpoolen.Gör följande för att åtgärda problemet: 
    
    - Lägg till ytterligare klienter till poolen.Mer information finns i [Steg 4: Lägg till klienter i en pool](#step4).
    - Öka storleken på inställningen **anslutningspool** på varje klient.Mer information finns i [Ändra Bridge-klientinställningar](https://help.tableau.com/current/online/sv-se/to_sync_change_computer_site.htm#poolcapacity).
- **”errorID= AGENTS\_IN\_POOL\_REQUIRE\_UPGRADE”**
    
    Från och med Tableau 2021.4 kan det här problemet uppstå när klienter i poolen behöver uppgraderas till Bridge 2021.4 (eller senare) för att kunna köra dataaktualitetsuppgifter.Mer information om uppgradering av klienter finns i [Installera Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_install.htm#upgrade-bridge).
- **Duplicerade routningsregler eller fel med omatchade projekt**
    
    Om frågor inte kan dirigeras eller orsakar fel:
    
    - **Dubblettregler**: kontrollera att det inte finns dubblettregler som kombinerar exakt samma domän och projekt.
    - **Projektmatchning**: kontrollera att datakällan eller den virtuella anslutningen finns i det projekt som anges av regeln.Om innehåll flyttas till ett annat projekt uppdaterar du regeln därefter.
    
    Mer felsökningsvägledning finns i [Hantera routningsregler](https://help.tableau.com/current/online/sv-se/routing_rules.htm)

**Bridge-klienter loggas ut**

Det här problemet kan uppstå om du har ett stort antal klienter under samma Windows-tjänstkonto.När fler än tio klienter körs under ett Windows-tjänstkonto kan säkerhetsåtgärder leda till att klienter loggas ut.Mer information finns i [Konto för Windows-tjänster](https://help.tableau.com/current/online/sv-se/to_bridge_scale.htm#windows).

**Andra potentiella problem med gruppering**

När du försöker att diagnostisera problem med gruppering bör du överväga att gå igenom följande loggfiler för en klient på Bridge-klientdatorn: _tabbridgeclijob\_<process\_id>_, _jprotocolserver\_<process\_id_\>, _stdout\_jprotocolserver\_<process\_id>_.Mer information finns i [Ändra Bridge-klientinställningar](https://help.tableau.com/current/online/sv-se/to_sync_change_computer_site.htm#log-config).

**Att lägga till en ny pool resulterar i ett fel, ett internt systemfel uppstod**

Inträffar om det totala antalet pooler och routningsregler överstiger gränsen på 100.