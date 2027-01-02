---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8889c383322ab9e0e20f3a06fd9e9a2b5548888f22a985a18e8f3354d6215a59
title: Ställa in användarnas platsroller
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/users_site_roles.md
canonical_url: https://help.tableau.com/current/online/sv-se/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 442e91150e0e7c9e563caa7c6514145f7ef1990d81a197ad62bd6850cf2b4c99
description: Set users' site roles to determine their level of access on a site.
---
[Hoppa till huvudinnehåll](#main-content)

# Ställa in användarnas platsroller

När du lägger till användare till en plats på Tableau Cloud, oberoende av deras licenstyp, måste de tillämpas en _platsroll_. Platsrollen definierar den maximala åtkomstnivå som en användare kan ha på platsen. Tillsammans med innehållsbehörigheter fastställer platsrollen vem som kan publicera, interagera med eller endast se publicerat innehåll. Alternativt fastställs vem som kan hantera platsens användare och administrera själva platsen.

## Så fungerar användarlicenser, platsroller och innehållsbehörigheter tillsammans

Intersektionen mellan en användares licenstyp, platsroll och innehållsbehörigheter avgör vilken åtkomstnivå en användare har på Tableau-platsen.

1. Licenstypen är länkad till användaren. Platsrollen du vill tilldela användaren avgör vilken licenstyp som krävs.
    
    Om en användare är medlem på flera Tableau Cloud-platser måste en licens finnas för varje plats de tillhör.
2. Platsrollen anges även på användarnivå. Om en användare är medlem på flera Tableau Cloud-platser är de platsroller som innehas oberoende av varandra. Samma användare kan till exempel ha rollen platsadministratör – Creator på en plats, och platsrollen Viewer på en annan.
    
    Platsrollen definierar de maximala kapaciteter som användaren kan ha.
3. Huruvida platsrollens maximala kapaciteter är tillgängliga för användaren beror på behörigheterna som innehållsresurserna har (projekt, datakällor och arbetsböcker).

Låt oss till exempel säga att en användare har följande åtkomst på en plats:

- Creator-licens
- Explorer-platsroll
- Behörighet med kapaciteten att Spara på ett projekt

I det här scenariot gör licensen att de kan ansluta till och skapa nya datakällor i webbredigeringsmiljön eller Tableau Desktop och en behörighetsregel gör att de kan sparas i ett projekt. Men deras platsroll hindrar dem från att spara, därför ingår inte funktionen Spara i deras effektiva behörigheter. Därför kan inte användaren publicera innehåll på platsen.

Även om en användare har en Creator-licens och en Creator-platsroll, kan de inte publicera något på platsen om inte möjligheten finns att spara på minst ett projekt.

Du hittar mer information i [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm).

## Ändra en användares platsroll

1. Logga in på platsen som platsadministratör och gå till området Användare.
2. Välj användarna och sedan Åtgärder > Platsroll.
    
    ![En tabell över platsanvändare med en listrutemeny som visar alternativet att ta bort användare.](/tableau/current/sv-se/online/sv-se/Img/users_siterole_change.png)
3. Välj den nya platsrollen och klicka sedan på Ändra platsroll.
    
    ![Välj den nya platsrollen.](/tableau/current/sv-se/online/sv-se/Img/users_siterole_change_select_new.png)
    
    Du kan hovra över informationsikonen för att visa en matris med den maximala nivån av allmänna kapaciteter som varje platsroll tillåter. Fortsätt till [Allmänna funktioner som tillåts för varje platsroll](#site-role-capabilities-summary) för mer information.

## Allmänna funktioner som tillåts för varje platsroll

**Obs!** Den här informationen fokuserar på _platsroller_ och är mer generaliserad. Du hittar en lista med vanliga specifika uppgifter tillgängliga per _licensroll_ i matrisen på fliken [För team och organisationer](https://www.tableau.com/sv-se/pricing/teams-orgs "Öppna Tableau-prissättningssidan för prenumerationsbaserad licensiering i ett nytt webbläsarfönster") på Tableau-prissättningssidan.

### Tableau-platsroller

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:35%"><col style="width:65%"></colgroup><thead><tr><th style="background-color:#ccc;">Platsrollens namn</th><th style="background-color:#ccc;">Maximal kapacitet som denna platsroll tillåter</th></tr></thead><tbody><tr><td colspan="2" style="background-color: #eaeaea;"><p><strong>Klientroller som inte använder någon licens</strong></p></td></tr><tr><td colspan="2">– Användare med den här rollen har tillgång till Tableau Cloud Manager.</td></tr><tr><td>Molnadministratör</td><td><p>Endast tillgängligt i Tableau Cloud Manager; kan inte tilldelas på Tableau Cloud-platser.</p><p>Den här rollen är den högsta administrationsnivån i Tableau Cloud, med vilken användaren kan skapa platser, hantera användare och tilldela licenser i hela organisationen på klientnivå.</p><p>Molnadministratörer konsumerar inte licenser och har bara tillgång till Tableau Cloud Manager. För att komma åt platser kan molnadministratörer tilldela sig själva en platsroll via Tableau Cloud Manager och därmed få tillgång till alla klientens platser. Mer information finns i <a href="https://help.tableau.com/current/online/sv-se/cloud_manager_intro.htm" class="xref">Använda Tableau Cloud Manager</a>.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>Platsroller som använder en <span class="mc-variable Variables.sku-creator variable">Creator</span>-licens</strong></p></th></tr><tr><td colspan="2"><p>– Användare med dessa platsroller har tillgång till Tableau-klienter såsom Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge och Tableau&nbsp;Mobile.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">Platsadministratör – Creator</span></p></td><td><p>Det här är den högsta åtkomstnivån för en Tableau Cloud-plats.</p><p>Obegränsad åtkomst till innehåll såsom beskrivningen ovan, men på platsnivå. Anslut till Tableau eller externa data via webbläsaren, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> eller Tableau Prep för att skapa nya datakällor samt skapa och publicera innehåll.</p><p>På Tableau Server kan serveradministratörer avgöra om de ska låta serveradministratörer hantera användare samt tilldela platsroller och platsmedlemskap. Som standard tillåts platsadministratörer dessa funktioner på Tableau Server och alltid på Tableau Cloud.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>Det här liknar den tidigare platsrollen Utgivare, men tillåter nya funktioner. Den här platsrollen erbjuder icke-administratörer maximal nivå av åtkomst till <em>innehåll</em>.</p><p>Ansluta till Tableau eller externa data i webbläsaren, skapa och publicera flöden, datakällor och arbetsböcker, få tillgång till mallar för instrumentpaneler och använda interaktionsfunktioner på publicerade vyer. Kan även ansluta till data från Tableau Prep eller <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, publicera (ladda upp/spara) och ladda ner flöden, arbetsböcker och datakällor.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Platsroller som använder en <span class="mc-variable Variables.sku-explorer variable">Explorer</span>-licens</p></th></tr><tr><td colspan="2"><p>—Användare med dessa platsroller kan komma åt servern via webbläsaren eller Tableau Mobile.</p></td></tr><tr><td><p>Platsadministratör – Explorer</p></td><td><p>Samma åtkomst till plats- och användarkonfiguration som Platsadministratör – Creator, men kan inte ansluta till externa data eller virtuella anslutningar via webbredigeringsmiljön.</p><p>Kan ansluta till Tableau-publicerade datakällor för att skapa nya arbetsböcker samt redigera och spara befintliga arbetsböcker. Kan inte redigera och spara befintliga flöden. Kan inte publicera Tableau Prep-flöden.</p></td></tr><tr><td><p>Explorer (kan publicera)</p></td><td><p>Kan publicera arbetsböcker från webben med hjälp av befintliga datakällor, bläddra och interagera med publicerade vyer och använda alla interaktionsfunktioner.</p><p>I webbredigeringsmiljön kan du redigera och spara befintliga arbetsböcker. Kan köra Tableau Prep-flöden om de har tilldelats behörigheterna <span class="uicontrol">Kör flöden</span>. Kan inte spara nya fristående datakällor från dataanslutningar som är inbäddade i arbetsböcker samt kan inte ansluta till externa data eller virtuella anslutningar eller skapa nya datakällor. Kan inte redigera och spara befintliga flöden. Kan inte publicera Tableau Prep-flöden.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Kan bläddra och interagera med publicerade vyer. Kan prenumerera på innehåll, skapa datadrivna varningar, ansluta till Tableau-publicerade datakällor och öppna arbetsböcker i webbredigeringsmiljön för ad-hoc-frågor, men kan inte spara sitt arbete. Det går inte att ansluta till en virtuell anslutning. Kan inte redigera och spara befintliga flöden. Det går inte att publicera eller köra Tableau Prep-flöden.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><a name="viewer"></a>Platsroller som använder en Viewer-licens</p></th></tr><tr><td><p>Viewer</p></td><td><p>Kan se publicerade vyer som andra har skapat och använder de flesta interaktionsfunktioner. Kan prenumerera på vyer och ladda ner dem som bilder eller sammanfattande data. Kan inte ansluta till data – skapa, redigera eller publicera innehåll – eller ställa in datadrivna aviseringar.</p><p>Se kolumnen <strong>Viewer</strong> i matrisen på <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/sv-se/pricing/teams-orgs" target="_blank" title="Länken öppnar sidan för Tableau-licensprissättning i en ny webbläsarflik">Tableau-prissättningssidan</a> för en lista över specifika funktioner.</p><p><strong>Obs!</strong>&nbsp;Även om Viewer-platsrollen fanns i tidigare versioner har den nya Viewer-platsrollen ytterligare kapaciteter.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Andra platsroller</p></th></tr><tr><td><p>Olicensierad</p></td><td><p>Olicensierade användare kan inte logga in på Tableau Server eller Tableau Cloud. Användare tilldelas rollen Olicensierad under följande omständigheter:</p><ul><li><p>Du importerar användare från en CSV-fil och deras licensnivå är satt till Ej licensierad.</p></li><li><p>Antalet tillgängliga licenser nås när du lägger till eller importerar användare.</p></li><li><p>Du tar bort en användare som äger innehåll på platsen. Användaren äger fortfarande innehållet men kan inte göra något med det.</p></li></ul><p></p></td></tr></tbody></table>

## Vem kan publicera innehåll?

Följande platsroller skapar den angivna nivån av publiceringsåtkomst.

- Platsadministratör – Creator och Creator tillåter fullständig anslutnings- och publiceringsåtkomst.
    
    Detta inkluderar att ansluta till data och publicera nya flöden, arbetsböcker och datakällor från Tableau Desktop och webbredigeringsmiljön. Platsrollerna gör det även möjligt att redigera och spara befintliga publicerade arbetsböcker, eller publicera uppdateringar av befintliga datakällor.
- Explorer (kan publicera) och Platsadministratör – Explorer har begränsade publiceringsmöjligheter såsom beskrivs i [Allmänna funktioner som tillåts för varje platsroll](#site-role-capabilities-summary).
- Explorer, Viewer, Skrivskyddad och Olicensierad tillåter inte publicering.