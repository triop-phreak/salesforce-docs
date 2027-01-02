---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10830c248112f8ce252c9ed55849e6ff80f16f0b06c54bee295be030d99acf48
title: Ställa in användarnas platsroller
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/users_site_roles.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb0e624a101af5a62e841329de1dbebd3acc4bbb639f29dcd74026396cdaf2c1
description: Set users' site roles to determine their level of access on a site.
---
[Hoppa till huvudinnehåll](#main-content)

# Ställa in användarnas platsroller

När du lägger till användare till en plats på Tableau Server, oberoende av deras licenstyp, måste de tillämpas en _platsroll_. Platsrollen definierar den maximala åtkomstnivå som en användare kan ha på platsen. Tillsammans med innehållsbehörigheter fastställer platsrollen vem som kan publicera, interagera med eller endast se publicerat innehåll. Alternativt fastställs vem som kan hantera platsens användare och administrera själva platsen.

Letar du efter Tableau Server för Windows? Läs mer i [Ställa in användarnas platsroller](https://help.tableau.com/current/server/sv-se/users_site_roles.htm "Öppnar avsnittet på en ny webbläsarflik").

## Så fungerar användarlicenser, platsroller och innehållsbehörigheter tillsammans

Intersektionen mellan en användares licenstyp, platsroll och innehållsbehörigheter avgör vilken åtkomstnivå en användare har på Tableau-platsen.

**Obs!** Antalet licensnivåer överst i rubriken på fliken Serveranvändare kan skilja sig från antalet under filtret Max. användarroll på grund av att vissa användare har olika roller på olika platser.

1. Licenstypen är länkad till användaren. Platsrollen du vill tilldela användaren avgör vilken licenstyp som krävs.
    
    I en miljö med flera olika platser på Tableau Server, tillämpas en användarlicens för alla platser som användaren är medlem på.
2. Platsrollen anges även på användarnivå. I en miljö med flera olika platser måste du tilldela platsroller på varje plats. Samma användare kan till exempel ha rollen platsadministratör – Creator på en plats, och platsrollen Viewer på en annan.
    
    Platsrollen definierar de maximala kapaciteter som användaren kan ha.
3. Huruvida platsrollens maximala kapaciteter är tillgängliga för användaren beror på behörigheterna som innehållsresurserna har (projekt, datakällor och arbetsböcker).

Låt oss till exempel säga att en användare har följande åtkomst på en plats:

- Creator-licens (på grund av deras åtkomst på en annan plats)
- Explorer-platsroll (på den här platsen)
- Behörighet med kapaciteten att Spara på ett projekt (på den här platsen)

I det här scenariot gör licensen att de kan ansluta till och skapa nya datakällor i webbredigeringsmiljön eller Tableau Desktop och en behörighetsregel gör att de kan sparas i ett projekt. Men deras platsroll hindrar dem från att spara, därför ingår inte funktionen Spara i deras effektiva behörigheter. Därför kan inte användaren publicera innehåll på platsen.

Även om en användare har en Creator-licens och en Creator-platsroll, kan de inte publicera något på platsen om inte möjligheten finns att spara på minst ett projekt.

Du hittar mer information i [Behörigheter](https://help.tableau.com/current/server-linux/sv-se/permissions.htm).

## Ändra en användares platsroll

1. Logga in på en plats som server- eller platsadministratör eller en användare med en administratörsprofil med tillräckliga behörigheter och gå till området Användare.
    
    Om du är en serveradministratör och inte kan se området Användare bör du kontakta din serveradministratör och fråga om denne har nekat platsadministratörer att hantera användarkapaciteter.
2. Välj användarna och sedan Åtgärder > Platsroll.
    
    ![En tabell över platsanvändare med en listrutemeny som visar alternativet att ta bort användare.](/tableau/current/sv-se/server-linux/sv-se/Img/users_siterole_change.png)
3. Välj den nya platsrollen och klicka sedan på Ändra platsroll.
    
    ![Välj den nya platsrollen.](/tableau/current/sv-se/server-linux/sv-se/Img/users_siterole_change_select_new.png)
    
    Du kan hovra över informationsikonen för att visa en matris med den maximala nivån av allmänna kapaciteter som varje platsroll tillåter. Fortsätt till [Allmänna funktioner som tillåts för varje platsroll](#site-role-capabilities-summary) för mer information.

## Allmänna funktioner som tillåts för varje platsroll

I följande tabell listas licenstyperna och högsta tillåten platsrollsnivå för var och en samt sammanfattas de maximala kapaciteterna som varje platsroll tillåter.

### Vad den här artikeln handlar om och var du hittar det som inte tas upp här

- Den här informationen fokuserar på _platsroller_ och är mer generaliserad. Du hittar en lista med vanliga specifika uppgifter tillgängliga per _licensroll_ i matrisen på fliken [För team och organisationer](https://www.tableau.com/sv-se/pricing/teams-orgs "Öppna Tableau-prissättningssidan för prenumerationsbaserad licensiering i ett nytt webbläsarfönster") på Tableau-prissättningssidan.
- Börja med följande ämnen för att läsa mer om hur kärnbaserad licensiering relaterar till användarbaserad licensiering, hur licenser överförs eller andra specifika övergångsscenarier för licensiering:
    
    [Migrera från kärnbaserad till användarbaserad licensiering](https://help.tableau.com/current/server-linux/sv-se/licensing_migrate_from_core.htm)
    
    [Felsök licensiering](https://help.tableau.com/current/server-linux/sv-se/unlicensed.htm)
    
    [Kärnbaserad licensmodell](https://help.tableau.com/current/server-linux/sv-se/license_product_keys.htm#Core-bas) (Förstå licensmodeller och produktnycklar)

### Tableau-platsroller

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:20%"><col style="width:60%"></colgroup><thead><tr><th style="background-color:#ccc;">Platsrollens namn</th><th style="background-color:#ccc;">Maximal kapacitet som denna platsroll tillåter</th></tr></thead><tbody><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>Platsroller som använder en <span class="mc-variable Variables.sku-creator variable">Creator</span>-licens</strong></p></th></tr><tr><td colspan="2"><p>– Användare med dessa platsroller har tillgång till Tableau-klienter såsom Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge och Tableau&nbsp;Mobile.</p></td></tr><tr><td><p>Serveradministratör</p></td><td><p>Endast tillgängligt på Tableau Server och inte tillämpligt på Tableau Cloud.</p><p>Den här platsrollen upptar alltid den högsta licensen, mellan Creator och Explorer, som är aktiverad på servern. Det erbjuder obegränsad åtkomst till konfigurationsinställningarna för Tableau Server-webbläsarmiljön, alla platser på servern, användare och grupper samt alla innehållsresurser såsom flöden, projekt, datakällor&nbsp;(inklusive anslutningsinformation) och arbetsböcker.</p><p>Anslut till Tableau-publicerade datakällor eller externa data direkt från webbläsaren, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> eller Tableau Prep för att skapa och publicera nya datakällor samt redigera och publicerar arbetsböcker.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">Platsadministratör – Creator</span></p></td><td><p>Det här är den högsta åtkomstnivån för Tableau Cloud.</p><p>Obegränsad åtkomst till innehåll såsom beskrivningen ovan, men på platsnivå. Anslut till Tableau eller externa data via webbläsaren, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> eller Tableau Prep för att skapa nya datakällor samt skapa och publicera innehåll.</p><p>På Tableau Server kan serveradministratörer avgöra om de ska låta serveradministratörer hantera användare samt tilldela platsroller och platsmedlemskap. Som standard tillåts platsadministratörer dessa funktioner på Tableau Server och alltid på Tableau Cloud.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>Det här liknar den tidigare platsrollen Utgivare, men tillåter nya funktioner. Den här platsrollen erbjuder icke-administratörer maximal nivå av åtkomst till <em>innehåll</em>.</p><p>Ansluta till Tableau eller externa data i webbläsaren, skapa och publicera flöden, datakällor och arbetsböcker, få tillgång till mallar för instrumentpaneler och använda interaktionsfunktioner på publicerade vyer. Kan även ansluta till data från Tableau Prep eller <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, publicera (ladda upp/spara) och ladda ner flöden, arbetsböcker och datakällor.</p><p>Den här platsrollen kan tilldelas en administratörsprofil som medför specifika administrativa behörigheter utan åtkomst till allt innehåll.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Platsroller som använder en <span class="mc-variable Variables.sku-explorer variable">Explorer</span>-licens</p></th></tr><tr><td colspan="2"><p>—Användare med dessa platsroller kan komma åt servern via webbläsaren eller Tableau Mobile.</p></td></tr><tr><td><p>Serveradministratör</p></td><td><p>Endast Tableau Server och inte tillämpligt på Tableau Cloud.</p><p>Om Explorer är den högsta licenstypen som aktiveras på servern när en ny serveradministratör skapas är användarens platsroll Serveradministratör. Användaren kommer emellertid inte ha fullständiga funktioner för anslutning och publicering eftersom de endast ingår i Creator-licensen.</p><p>Med Explorer-licensen har en serveradministratör obegränsad åtkomst till konfigurationsinställningarna för Tableau Server-webbläsarmiljön, alla platser på servern, användare och grupper samt alla innehållsresurser såsom projekt, flöden, datakällor&nbsp;(inklusive anslutningsinformation) och arbetsböcker.</p><p>Men Explorer-licensen kan dock en serveradministratör inte ansluta till externa data via webbläsaren för att skapa en ny datakälla. De kan skapa eller publicera arbetsböcker och datakällor från <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. När det gäller publicering har de samma funktioner som platsrollen Explorer (kan publicera) har. De kan inte publicera Tableau Prep-flöden.</p></td></tr><tr><td><p>Platsadministratör – Explorer</p></td><td><p>Samma åtkomst till plats- och användarkonfiguration som Platsadministratör – Creator, men kan inte ansluta till externa data eller virtuella anslutningar via webbredigeringsmiljön.</p><p>Kan ansluta till Tableau-publicerade datakällor för att skapa nya arbetsböcker samt redigera och spara befintliga arbetsböcker. Kan inte redigera och spara befintliga flöden. Kan inte publicera Tableau Prep-flöden.</p></td></tr><tr><td><p>Explorer (kan publicera)</p></td><td><p>Kan publicera arbetsböcker från webben med hjälp av befintliga datakällor, bläddra och interagera med publicerade vyer och använda alla interaktionsfunktioner.</p><p>I webbredigeringsmiljön kan du redigera och spara befintliga arbetsböcker. Kan inte spara nya fristående datakällor från dataanslutningar som är inbäddade i arbetsböcker samt kan inte ansluta till externa data eller virtuella anslutningar eller skapa nya datakällor. Kan köra flöden om behörigheterna <span class="uicontrol"> Kör flöden</span> tilldelas. Kan inte redigera och spara befintliga flöden.</p><p>Den här platsrollen kan tilldelas en administratörsprofil som medför specifika administrativa behörigheter utan åtkomst till allt innehåll.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Kan bläddra och interagera med publicerade vyer. Kan prenumerera på innehåll, skapa datadrivna varningar, ansluta till Tableau-publicerade datakällor och öppna arbetsböcker i webbredigeringsmiljön för ad-hoc-frågor, men kan inte spara sitt arbete. Det går inte att ansluta till en virtuell anslutning. Kan inte publicera eller köra Tableau Prep-flöden, även om de har tilldelats behörigheterna <span class="uicontrol">Kör flöden</span>. Kan inte redigera och spara befintliga flöden.</p><p>Den här platsrollen kan tilldelas en administratörsprofil som medför specifika administrativa behörigheter utan åtkomst till allt innehåll.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Platsroller som använder en Viewer-licens</p></th></tr><tr><td><p>Viewer</p></td><td><p>Kan se publicerade vyer som andra har skapat och använder de flesta interaktionsfunktioner. Kan prenumerera på vyer och ladda ner dem som bilder eller sammanfattande data. Det går inte att ansluta till data, att skapa, redigera eller publicera innehåll, att ställa in datadrivna aviseringar eller att bli tilldelad en administratörsprofil.</p><p>Se kolumnen <strong>Viewer</strong> i matrisen på <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/sv-se/pricing/teams-orgs" target="_blank" title="Länken öppnar sidan för Tableau-licensprissättning i en ny webbläsarflik">Tableau-prissättningssidan</a> för en lista över specifika funktioner.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Andra platsroller</p></th></tr><tr><td><p>Olicensierad</p></td><td><p>Olicensierade användare kan inte logga in <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> eller <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>. Användare tilldelas rollen Olicensierad under följande omständigheter:</p><ul><li><p>Du importerar användare från en CSV-fil och deras licensnivå är satt till Ej licensierad.</p></li><li><p>Antalet tillgängliga licenser nås när du lägger till eller importerar användare.</p></li><li><p>Du tar bort en användare som äger innehåll på platsen. Användaren äger fortfarande innehållet men kan inte göra något med det.</p></li><li><p>En eller flera produktnycklar har löpt ut. Läs mer i <a href="https://help.tableau.com/current/server-linux/sv-se/license_refresh.htm" class="xref">Uppdatera produktnyckelns förfallodatum och attribut</a>.</p></li></ul><p></p></td></tr></tbody></table>

## Vem kan publicera innehåll?

Följande platsroller skapar den angivna nivån av publiceringsåtkomst.

- Serveradministratör (endast Tableau Server), Serveradministratör – Creator och Creator har fullständig anslutnings- och publiceringsåtkomst.
    
    Detta inkluderar att ansluta till data och publicera nya flöden, arbetsböcker och datakällor från Tableau Desktop och webbredigeringsmiljön. Platsrollerna gör det även möjligt att redigera och spara befintliga publicerade arbetsböcker, eller publicera uppdateringar av befintliga datakällor.
- Explorer (kan publicera) och Platsadministratör – Explorer har begränsade publiceringsmöjligheter såsom beskrivs i [Allmänna funktioner som tillåts för varje platsroll](#site-role-capabilities-summary).
- Explorer, Viewer, Skrivskyddad och Olicensierad tillåter inte publicering.

## Platsroller samt Active Directory-import och -synkronisering

När användare importeras från en extern katalog såsom Active Directory kan du ange platsrollen. Om en användare inte är medlem på någon plats på servern ännu läggs den till på platsen med den tilldelade rollen. När du synkroniserar grupper från en extern katalog, tillämpas platsrollen med inställningen Lägsta platsroll på sidan Grupper – detaljer.

**Obs!** Tableau Server konfigurerad med LDAP-identitetsregister motsvarar Active Directory när det gäller synkronisering av användare och grupper. Funktioner för Active Directory-synkronisering i Tableau Server fungerar smidigt med korrekt konfigurerade LDAP-lösningar.

Om en användare redan finns på en Tableau Server\-plats tillämpas den platsroll som tilldelades under import eller synkronisering, om den ger användaren högre åtkomst till en plats. Att importera eller synkronisera AD-användare och -grupper kan främja en användares platsroll, men nedgraderar inte en användares platsroll.

Om en användare redan har möjligheten att publicera, bibehålls den kapaciteten.

Matrisen nedan visar reglerna som tillämpas för platsroller vid import.

**Obs!** De förkortade rubrikerna på raden **Importera platsroll**, indikerar den platsroll som har angetts för import. Rubrikerna på kolumnen **Nuvarande platsroll** representerar den aktuella användarens platsroll. Tabellvärdena representerar den förkortade resulterande platsrollen.

- Platsadministratör: SA
- Platsadministratör – Creator: SC
- Platsadministratör – Explorer: SE
- Creator: C
- Explorer: E
- Explorer (kan publicera): EP
- Viewer: V
- Olicensierad: U

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 10%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"></colgroup><thead><tr><th style="background-color: #ffffff;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">&nbsp;</th><th colspan="7" style="text-align: center;background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Nuvarande platsroll</th></tr></thead><thead><tr><th style="background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Importerad platsroll</th><th style="background-color: #dcdcdc;"><p>SC</p></th><th style="background-color: #dcdcdc;"><p>C</p></th><th style="background-color: #dcdcdc;"><p>SE</p></th><th style="background-color: #dcdcdc;"><p>EP</p></th><th style="background-color: #dcdcdc;"><p>E</p></th><th style="background-color: #dcdcdc;"><p>V</p></th><th style="background-color: #dcdcdc;"><p>U</p></th></tr></thead><tbody><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Platsadministratör – Creator</p><p>(SC)</p></td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Platsadministratör – Explorer</p><p>(SE)</p></td><td>SC</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Creator</p><p>(C)</p></td><td>SC</td><td>C</td><td>SE</td><td>C</td><td>C</td><td>C</td><td>C</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer (kan publicera)</p><p>(EP)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>EP</td><td>EP</td><td>EP</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer</p><p>(E)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>E</td><td>E</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Viewer</p><p>(V)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>V</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Olicensierad</p><p>(U)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>U</td></tr></tbody></table>