---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d386e97d45afad0185231840631776d86b7b346c97f1fabbe22df396eeb917f6
title: Installera Windows-klienten
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_bridge_window_install.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_bridge_window_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb4f6356cb9de297be5a26d18e594299e93525ddf5903e358c3fe5fd3b695b73
description: Install and upgrade the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Installera Windows-klienten

För Windows-installationer rekommenderar Tableau att Bridge-klienten installeras på en dedikerad dator bakom brandväggen så att den inte konkurrerar med resurser från andra program.Endast en klient kan installeras per dator.

### Krav för Bridge-klienten

Detta är administratörs- och åtkomstkraven för Bridge-klienten.

- Bridge-klientens användargränssnitt krävs för interaktiv inloggning till Tableau Cloud.
- En _användarprofil_ på startenheten för att lagra innehållet i `My Tableau Bridge Repository.`
- Den inloggade användaren måste vara lokal administratör eller motsvarande på datorn för att köra Bridge-klienten i tjänstläge.
- Tillgång till operativsystemvalvet för den inloggade användaren för att lagra:
    - Onlineserverinloggningstoken som är specifika för den aktuella inloggningsanvändaren för Windows-sessionen.
    - Dataanslutningsuppgifter (information om enkel inloggning) för begäranden om fjärrextrakt.

### Systemrekommendationer

Bridge är tillgängligt för Windows-operativsystemet.Du kan installera klienten på en virtuell dator.Mer information om vilka versioner av Windows som stöds och andra rekommendationer finns i [Planera driftsättningen av Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_scale.htm).[Planera driftsättningen av Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_scale.htm)

## Installera Bridge

Följa stegen nedan för att installera en Windows Bridge-klient.Du behöver ingen Tableau-produktnyckel för att installera eller använda klienten.

1. Ladda ner installationsprogrammet från sidan [Nedladdningar](https://www.tableau.com/sv-se/support/releases/bridge) på Tableaus webbplats.Vi rekommenderar att du laddar ner den senaste versionen som visas på sidan så att du kan dra nytta av de senaste säkerhets- och funktionsuppdateringarna.
2. Kör installationsprogrammet.Du kan installera klienten med ett delat Windows-tjänstkonto.
    
    Kontot som används för att köra klienten är det konto som är inloggat i Windows vid tidpunkten för konfigurationen.
    
    Om klienten är konfigurerad med ett lokalt användarkonto kan du inte ändra kontot till ett delat tjänstekonto utan att installera om Bridge.Om du vill ändra kontot avinstallerar du Bridge som aktuell användare, loggar in på det delade tjänstekontot och installerar sedan om och konfigurerar Bridge.
    
    För tjänstläget måste Windows-användarkontot vara medlem i den lokala administratörsgruppen på datorn.Dessutom måste kontot ha domänåtkomst till den delade enheten på nätverket där fildata finns, för att kunna uppdatera filbaserade datakällor.
3. Godkänn licensavtalet när du uppmanas att göra det.
4. (Valfritt) Anpassa installationen genom att klicka på Anpassa.Du kan ändra följande alternativ:
    
    - **Installationsplats:** Du kan välja att installera klienten på en annan plats än standardplatsen.Om inte Windows-administratören uttryckligen har ändrat användarens standardprofilinställningar, så finns TEMP-katalogerna och användarprofilerna på systemenheten (t.ex. C:), även om Bridge-klienten har installerats på en annan enhet (t.ex. D:).Det här är viktigt att tänka på vid planering rörande hårddiskkapacitet och prestanda.Mer information finns i [Planering av diskutrymme för Windows](https://help.tableau.com/current/online/sv-se/to_bridge_scale.htm#disk-windows).
    - **Skapa en skrivbordsgenväg:** Avmarkera kryssrutan om du inte vill skapa en skrivbordsgenväg för Bridge.
    - **Skapa en genväg på startmenyn:** Avmarkera kryssrutan om du inte vill lägga till en genväg för Bridge på startmenyn.
    - **Aktivera felrapportering:** Om Bridge får problem och plötsligt stängs genereras kraschdumpar och loggar som skickas till Tableau.Om du vill inaktivera det här alternativet avmarkerar du den här kryssrutan under installationen.Du kan också inaktivera det här alternativet (eller aktivera det igen) i klienten efter installationen.Mer information finns i [Felrapporter](#error_reports).
5. Starta klientinstallationen genom att klicka på Installera.

När klienten har installerats kan du starta den genom att dubbelklicka på genvägen till Bridge på skrivbordet eller från Tableau Desktop (om det är installerat på samma dator som Bridge).

### Om Min Tableau Bridge-lagringsplats

När du installerar Bridge skapas en mapp med namnet **Min Tableau Bridge-lagringsplats** på den dator som klienten installeras på.Den här lagringsplatsmappen innehåller viktiga undermappar, till exempel **Loggar** och **Konfiguration**, som Bridge behöver för att fungera korrekt.

Mappen för lagringsplatsen skapas i mappen Dokument: _\\Users\\<user>\\Documents\\My Tableau Bridge Repository_.

**Viktigt:** Du bör inte ändra den mapp som Bridge använder som lagringsplats.

## Uppgradera Bridge

Se till att du alltid har den senaste versionen av Bridge så att du kan dra nytta av nya funktioner, säkerhetsuppdateringar och prestandakorrigeringar.Beroende på din miljö och dina redundansbehov väljer du någon av de tre uppgraderingsmetoderna nedan.

### Metod 1: Parallell uppgradering (rekommenderas)

Använd den här metoden när du behöver minimera driftstopp och säkerställa fallback-tillstånd för pooler med en enda Bridge-klient.Proceduren innefattar att installera den nya versionen på separat maskinvara.

**Så här utför du en parallell uppgradering:**

1. **Installera den nya klienten**: Installera den senaste Tableau Bridge-klienten på en ny dator (se avsnittet [Installera Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_install.htm)).
2. **Koppla till poolen**: Lägg till den här nya klienten i samma pool som din befintliga klient.(Se [Konfigurera pooler](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm)).
3. **Stoppa den gamla klienten**: Stoppa Bridge-klienten på den gamla datorn:

- Om du kör i **tjänstläge**: säkerställ att tjänsten stoppas helt genom att ändra läget till **Program** i det nedre vänstra hörnet.
- Välj **Inställningar** > **Avsluta**.

1. **Validera**: Övervaka tillståndet för dina Bridge-jobb för att säkerställa att den nya klienten är stabil.
2. **Ta ur drift**: När du har bekräftat stabiliteten tar du bort den gamla klienten från poolen:

- Öppna poolinställningarna i Tableau Cloud, identifiera den gamla datorn och klicka på **Radera**.

- **Rensa**: Vänta tills tidsgränsen för extraktuppdatering har passerat (standard är 24 timmar) innan du tar den gamla maskinvaran ur drift eller återanvänder den.

### Metod 2: Uppgradera en pool med flera klienter

Om din pool redan innehåller flera aktiva klienter kan du tack vare poolens inneboende redundans uppgradera på plats utan ytterligare maskinvara.

**Så här uppgraderar du på ett säkert sätt:**

1. **Uppgradera en klient**: Välj en dator i poolen och följ stegen för **Icke-parallell uppgradering** nedan.
2. **Isolera för test**: När den första klienten har uppgraderats och åter är online stoppar du de andra (äldre) klienterna i poolen tillfälligt så att du kan tvinga jobben att gå genom den nya versionen.

**Obs!** För att stoppa klienterna växlar du från läget **Tjänst** till **Program** och väljer sedan **Inställningar** > **Avsluta**.

1. **Övervaka**: Validera Bridge-jobbens tillstånd på den uppgraderade klienten.
2. **Färdigställ poolen**: När stabiliteten har bekräftats upprepar du uppgraderingsprocessen på de återstående datorerna i poolen.

### Metod 3: Icke-parallell uppgradering (enskild dator)

Om du inte kan använda separat maskinvara och måste göra uppgraderingen på den befintliga datorn följer du de här stegen.

**Varning:** Bridge-jobb körs inte under den här processen, och du kommer inte att kunna göra någon jämförelse av stabiliteten sida vid sida.

**Så här uppgraderar du på en enskild dator**:

1. **Avsluta den aktuella klienten**: \* Om den körs i **tjänstläge** växlar du först till läget **Program** så att du kan stoppa bakgrundstjänsten.

- Välj **Inställningar** > **Avsluta**.

1. **Installera uppdateringen**: Kör installationsprogrammet för den nya Tableau Bridge-versionen.Den befintliga versionen kommer skrivas över medan din konfiguration bibehålls.
2. **Starta om**: Efter installationen startar klienten automatiskt.Om du tidigare använde **tjänstläge** växlar du tillbaka reglaget till **Tjänst**.

### Verifiering efter uppgradering

Oavsett vilken metod som används ska du alltid kontrollera följande efter genomförd uppgradering:

- **Läge**: Kontrollera att klienten är i rätt läge (Tjänst kontra Program).
- **Status**: Bekräfta att klienten visas som ”Ansluten” och ”Klar” i Bridge-gränssnittet.
- **Tidsgränser**: För borttagna klienter, se [dataSourceRefreshSettings](https://help.tableau.com/current/online/sv-se/to_sync_change_computer_site.htm) om du har anpassat standardtidsgränsen på 24 timmar.

## Felrapporter

Du kan hjälpa till att förbättra Bridge genom att automatiskt skicka felrapporter till Tableau.Felrapporter består av filer med kraschdumpar som skickas till Tableau om Bridge-klienten plötsligt stängs (kraschar).Dessa filer används av Tableau för att identifiera och lösa problem som kan göra att klienten oväntat stängs.

**Viktigt:** Inaktivera det här alternativet om du har data som omfattas av sekretessbestämmelser.

### Vad innehåller en felrapport

Det krypterade paketet består av följande filer: krasch- och minnesdumpar och manifestfiler för kraschen.

Filerna kan innehålla data om följande:

- Datorspecifik information.Till exempel maskinvara, operativsystem, domän med mera.
- En ögonblicksbild av innehållet i minnet vid tidpunkten för kraschen.Till exempel för vilka datakällor som extrakt har uppdaterats, vilka datakällor som tog emot livefrågor med mera.
- Information som Bridge bearbetade vid tidpunkten för kraschen, inklusive information som kan identifiera en kund och som kan användas för att åtgärda felet.Till exempel vem som använder Bridge med vilken plats eller namnet på klienten som användaren är inloggad på.

Mer information om hur Tableau behandlar känslig information finns i [Tableaus integritetspolicy](https://www.tableau.com/sv-se/privacy) på Tableaus webbplats.

### Konfigurera automatisk felrapportering

Du kan konfigurera Bridge så att felrapporter skickas automatiskt antingen i samband med klientinstallationen eller efter installationen direkt i klienten.

#### Aktivera alternativet för automatisk felrapportering i samband med klientinstallationen

Alternativet för automatisk felrapportering är valt som standard i installationsprocessen,men du kan inaktivera det om du vill.

![En installationsskärm för Tableau Bridge, med alternativ för att skapa skrivbordsgenvägar och aktivera felrapportering.](/tableau/current/sv-se/online/sv-se/Img/bridge_installer_error_reporting_WOdriver.png)

#### Inaktivera alternativet för automatisk felrapportering i klienten

Om du väljer att använda standardinställningen i installationsprocessen och senare vill inaktivera automatisk felrapportering kan du ändra alternativet från klientmenyn.

![Inställningsmenyn för Tableau Bridge, med alternativet att skicka felrapporter.](/tableau/current/sv-se/online/sv-se/Img/bridge_send_error_reports.png)

## Installera Bridge från kommandoraden

Du kan installera Bridge-klienten från kommandoraden om du är lokal administratör på datorn.

### Allmän kommandoradssyntax

Syntaxen för att köra Bridge-installationsprogrammet från kommandoraden ser ut så här:

`tableauBridge<installer_name>.exe /option1 /option2 PROPERTY1 PROPERTY2`

Några kommentarer om syntaxen:

- Filen `tableau<installer_name>.exe` är klientinstallationsprogrammet för den produkt och version som du installerar.
- Alternativen anger hur installationen ska köras,till exempel om utdata ska visas under installationen och om loggfiler ska skapas.
- Egenskapsinställningarna anger konfigurationsinställningar som ska ställas in under installationen.

#### Exempel på installationskommando

Följande exempel visar ett installationskommando med några alternativ och egenskapsinställningar.

`TableauBridge-20232.23.0611.2007-x64.exe/quiet /passive ACCEPTEULA=1`

Du måste köra kommandot från katalogen där .exe-filen finns eller ange den fullständiga sökvägen till .exe-filen på datorn.Kör inte installationsprogrammet från en delad katalog i nätverket.Ladda i stället ner .exe-filen till en katalog på den dator som du vill installera klienten på.

### Installationsalternativ och installationsegenskaper

Du kan ange ett eller flera alternativ på kommandoraden för installationen.

#### Installationsalternativ

Några kommentarer om alternativen: 

- Alla alternativ inleds med snedstreck (/).
- Alternativ måste komma före egenskaper.

<table class="simple-table"><colgroup><col style="width: 25%;"><col></colgroup><tbody><tr><th>Alternativ</th><th>Beskrivning</th></tr><tr><td><code>quiet</code></td><td>Kör installationsprogrammet utan meddelanden (status eller installationsförlopp) och utan att kräva användarinteraktion.Klienten startar inte när installationen är klar.</td></tr><tr><td><code>passive</code></td><td>Kör installationsprogrammet och visa dialogrutor och installationsstatus.Ber inte användaren om indata.Klienten startar när installationen är klar.</td></tr><tr><td><code>norestart</code></td><td>Stoppa eventuella omstartsförsök.Om du inte kör installationsprogrammet i tyst läge tillfrågas du som standard innan en omstart.</td></tr><tr><td><code>log "<em>logfile.txt</em>"</code></td><td>Logga installationsinformation i den angivna filen på den angivna sökvägen.Ange sökvägen och filnamnet, t.ex. <code>/log "c:\logs\logfile.txt"</code>.Standardsökvägen för loggfiler är <code>%TEMP%</code>-systemkatalogen.</td></tr><tr><td><code>repair</code></td><td>Kör installationsprogrammet för att reparera en befintlig installation av Bridge.</td></tr><tr><td><code>h</code></td><td>Hjälp – visar en lista med installationsalternativ och installationsegenskaper.</td></tr></tbody></table>

#### Installationsegenskaper

Du kan också ange en eller flera installationsegenskaper på kommandoraden.

Några kommentarer om egenskaperna:

- Alla dessa egenskaper kan användas för den första installationen av klienten.De kan inte användas för att uppdatera inställningar efter den ursprungliga installationen.
- Egenskapsnamn är skiftlägeskänsliga.
- Det finns inga blanksteg före eller efter likhetstecknet.
- Egenskapsuppsättningarna avgränsas med blanksteg.
- Egenskaper måste komma efter alternativ.

<table class="simple-table" style="width: 100%;"><colgroup><col title="1" style="width: 22%;"><col title="2" style="width: 40%;"><col></colgroup><tbody><tr><th>Egenskap</th><th>Beskrivning</th><th>Värde</th></tr><tr><td><code>ACCEPTEULA</code></td><td>Godkänn slutanvändaravtalet (EULA).Du måste ställa in det här alternativet på <code>1</code> om du vill installera Bridge i tyst läge.</td><td>1=Godkänn<br>0=Godkänn inte (standard)</td></tr><tr><td><code>CRASHDUMP</code></td><td>Om du ställer in det här alternativet till ”1” kan du hjälpa till att förbättra Bridge genom att automatiskt skicka felrapporter till Tableau om klienten plötsligt kraschar.Mer information finns i <a href="#error_reports" class="xref">Felrapporter</a>.</td><td>1=Ja (standard)<br>0=Nej</td></tr><tr><td><code>DESKTOPSHORTCUT</code></td><td>Skapa en skrivbordsgenväg.</td><td>1=Ja (standard)<br>0=Nej</td></tr><tr><td><code>DRIVERDIR</code></td><td>Ange en installationskatalog (annan än standardkatalogen) för databasdrivrutinerna.Med det här alternativet skapas katalogen och en post i registret HKEY_LOCAL_MACHINE\.Standardplatsen för drivrutiner är C:\Program Files\Tableau\Drivers.</td><td>En sökväg som till exempel <code>D:\Drivers</code></td></tr><tr><td><code>INSTALLDIR</code></td><td><p>Ange en annan installationskatalog än standardkatalogen.</p><p>Om du anger en anpassad katalog för installationen och planerar att installera framtida versioner på samma plats måste du ange en versionsspecifik undermapp för installationen.Annars måste du avinstallera den tidigare versionen först.</p><p>Installationer av flera versioner i samma underkatalog stöds inte.</p></td><td>En sökväg som till exempel <code>D:\Software\Tableau Bridge</code>.</td></tr><tr><td><code>SKIPAPPLICATIONLAUNCH</code></td><td>Du kan ställa in det här alternativet till ”1” om du inte vill att det nya programmet ska öppnas automatiskt när installationen är klar.Det här alternativet gäller manuella installationer.Alternativet gäller inte för tysta installationer eftersom Tableau Bridge inte öppnas automatiskt när det alternativet används.</td><td>1=Ja<br>0=Nej (standard)</td></tr><tr><td><code>STARTMENUSHORTCUT</code></td><td>Skapa en Tableau Bridge-post på startmenyn i Windows.</td><td>1=Ja (standard)<br>0=Nej</td></tr></tbody></table>

## Avinstallera Bridge

Det är inte nödvändigt att avinstallera tidigare versioner av Bridge-klienten när en nyare version installeras, men om du vill kan du avinstallera Bridge 2018.2 eller senare om du inte längre behöver den på datorn.

Det vanligaste sättet att avinstallera klienten är från Kontrollpanelen i Windows,

men du kan också följa stegen nedan om du vill avinstallera Bridge från kommandoraden.

1. Öppna kommandotolken som administratör.
2. Kör följande kommando från den plats där .exe-filen installerades:
    
    `tableau<installer_name>.exe /uninstall /quiet`