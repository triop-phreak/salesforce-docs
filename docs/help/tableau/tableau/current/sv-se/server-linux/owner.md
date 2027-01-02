---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e96f90c850cbc252faa7bd10003047646247c5e9d41fd2baa3ab58bc1ecf016
title: Hantera innehållsägarskap
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/owner.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/owner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1af61c47d86fc174306d6f1d04ded393103d93ed0de7f5f01ad47f7cb272a14b
description: Manage and change content ownership for data sources, workbooks, flows, and projects.
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera innehållsägarskap

När du publicerar en datakälla, en arbetsbok eller ett flöde på Tableau Server eller när du skapar ett projekt blir du dess _ägare_. En innehållsägare, en projektledare med en tillämplig platsroll eller en administratör kan ändra äganderätten till en innehållsresurs. Efter att äganderätten har överlåtits har den ursprungliga ägaren ingen särskild koppling till innehållsobjektet, och dennes möjlighet att få tillgång till det bestäms av vilken behörighet personen har på projektet eller det specifika objektet.

## Vem kan ändra eller få äganderätt, efter innehållstyp

Huruvida du kan ändra eller få äganderätt beror på dina behörigheter och ditt förhållande till innehållsresursen, enligt beskrivningen i följande tabell.

**Obs!** Fullständig projektledartillgång är endast tillgänglig för vissa platsroller. Mer information finns i [Administration på projektnivå](https://help.tableau.com/current/server-linux/sv-se/projects.htm#project-admin).

<table class="simple-table"><colgroup><col style="width: 30%;" title="1"><col style="width: 30%;" title="2"><col style="width: 40%;" title="2"></colgroup><tbody><tr><td><b>Typ av innehållsresurs</b></td><td><b>Vem kan ändra ägare</b></td><td><b>Vem kan ges äganderätt</b></td></tr><tr><td><p><strong>Projekt på översta nivån</strong></p></td><td><ul><li>Platsadministratör<sup>1</sup></li><li>Platsadministratör</li></ul></td><td><ul><li>Serveradministratör</li><li>Platsadministratör</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (kan publicera)</li></ul></td></tr><tr><td><p><strong>Underordnade (kapslade)&nbsp;projekt</strong></p></td><td><ul><li>Serveradministratör</li><li>Platsadministratör</li><li>Projektägare</li></ul></td><td><p>Alla administratörer eller ägare, <i>med undantag för </i><span class="mc-variable Variables.sku-explorer variable">Explorer</span> och <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Arbetsböcker och datakällor</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Serveradministratör</li><li>Platsadministratör</li><li>Arbetsbokens eller datakällans ägare</li><li>Projektledare för eller ägare av det projekt som innehåller artikeln</li></ul></td><td><ul><li>Serveradministratör</li><li>Platsadministratör</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (kan publicera)</li></ul></td></tr><tr><td><strong>Mätvärden</strong> (Den gamla funktionen Mätvärden fasade ut i februari 2024 för Tableau Cloud och i Tableau Server version 2024.2. Mer information finns i <a href="https://help.tableau.com/current/online/sv-se/metrics_create.htm">Skapa och felsöka mätvärden (utfasad)</a>.)</td><td><ul><li>Serveradministratör</li><li>Platsadministratör</li><li>Mätvärdenas ägare</li><li>Projektledare för eller ägare av det projekt som innehåller artikeln</li></ul></td><td><p>Alla platsens administratörer och användare, <i>med undantag för </i><span class="mc-variable Variables.sku-explorer variable">Explorer</span> och <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Flöden</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Serveradministratör</li><li>Platsadministratör</li><li>Flödesägare (2025.2 och senare)</li></ul></td><td><ul><li><p>Serveradministratör</p></li><li><p>Platsadministratör</p></li><li><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></li></ul><p class="note"><b>Obs!</b> I version 2025.1 och tidigare kan server- och platsadministratörer endast ändra ägaren till sig själva.</p></td></tr><tr><td><strong>Dataroller</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Serveradministratör</li><li>Platsadministratör</li><li>Datarollernas ägare</li><li>Projektledare för eller ägare av det projekt som innehåller artikeln</li></ul></td><td><p>Alla platsens administratörer och användare, med undantag för <span class="mc-variable Variables.sku-explorer variable">Explorer</span> och <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Samlingar</strong></td><td><ul><li>Serveradministratör</li><li>Platsadministratör</li><li>Samlingarnas ägare</li></ul></td><td><ul><li>Serveradministratör</li><li>Platsadministratör</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li><span class="mc-variable Variables.sku-explorer variable">Explorer</span></li><li><span class="mc-variable Variables.siterole-basic variable">Viewer</span></li></ul></td></tr><tr><td><strong>Virtuella anslutningar</strong><sup>2</sup></td><td><ul><li>Serveradministratör</li><li>Platsadministratör</li><li>Ägare av virtuell anslutning</li></ul></td><td><ul><li>Serveradministratör</li><li>Platsadministratör</li><li>Creator</li></ul></td></tr></tbody></table>

1 Serveradministratörens platsroll gäller endast för Tableau Server, inte Tableau Cloud.

2 Virtuella anslutningar kräver Data Management. Se [Om Data Management](https://help.tableau.com/current/server-linux/sv-se/dm_overview.htm) för mer information. Observera att du måste ha inloggningsuppgifterna för databasen för att redigera en virtuell anslutning.

## Att tänka på innan äganderätten till innehåll ändras

- Innan du tar bort en användare från Tableau Server ska du kontrollera att denne inte äger några innehållsresurser.
    - Om användaren äger innehåll måste du först tilldela äganderätten till dessa resurser innan du kan ta bort användaren. Annars ställs dennes platsroll in på Olicensierad, men användaren tas inte bort, och bara en administratör kan vidta vissa åtgärder gällande det innehållet. Tilldela om äganderätten till arbetsböcker eller datakällor med inbäddade inloggningsuppgifter innan du ställer in användarens platsroll till Olicensierad eller tar bort användaren.
    - Om du ändrar äganderätten till en arbetsbok, en datakälla eller ett flöde som innehåller inbäddade inloggningsuppgifter för att ansluta till underliggande data raderas de inbäddade inloggningsuppgifterna och du måste autentisera på nytt för att ansluta.
    
    **Obs!** Detta gäller inte inbäddade inloggningsuppgifter som använder en hanterad nyckelring. I dessa fall bevaras inloggningsuppgifterna även efter ägarbytet.
    
    Anslutningar till publicerade datakällor autentiseras med hjälp av den ursprungliga flödesägaren och auktoriseras baserat på dennas behörigheter. Den nya ägaren skulle behöva de läs-/skrivbehörigheter som krävs för datakällan. Annars skulle flödet misslyckas när du försöker ansluta till eller skriva till datakällan.
    
    - Äganderätten till indata- eller utdatakällor till ett flöde kan också behöva överföras till den nya ägaren, eller så kan dennas behörigheter till datakällan behöva uppdateras.
    - Du kan uppdatera de inbäddade inloggningsuppgifterna genom att redigera anslutningsinformationen på Tableau Server. Mer information finns i [Redigera anslutningar](https://help.tableau.com/current/server-linux/sv-se/connections_modify.htm). För flöden kan du öppna och redigera flödet i Tableau Prep-webbredigering och publicera flödet på nytt med de nya inloggningsuppgifterna.
- Du kan endast överföra ägarskap för publicerade flöden. Du kan inte ändra ägandeskapet för flödesutkast.
- Om du inte låser behörigheterna till projekt ska du se till att användare som du ger äganderätt till innehåll känner till riktlinjerna för behörigheter. I annat fall ansvarar du för behörigheterna när du byter ägare. I olåsta projekt kan innehållsägare som standard konfigurera behörigheter för sitt innehåll. Mer information finns i [Behörigheter](https://help.tableau.com/current/server-linux/sv-se/permissions.htm#LockProject).
- Även om det är möjligt att ändra ett mätvärdes ägare till en användare med platsrollen Viewer eller Explorer rekommenderas detta inte, eftersom det gör att uppdateringen av mätvärden pausas. Platsrollen Creator eller Explorer (kan publicera) krävs för att uppdatera, skriva över eller ta bort ett mätvärde.

## Byta ägare till en innehållsresurs

1. Logga in på Tableau Server\-webbmiljön och välj Utforskapå navigeringsmenyn.
2. Navigera till det innehåll du vill tilldela någon annan.
    - Om du vill tilldela flera objekt av samma innehållstyp, till exempel flera arbetsböcker, väljer du den innehållstypen i listrutemenyn.
    - Om du vill tilldela flera objekt inom samma projekt navigerar du till det projektet.
        
        Öppna filter och välj Visa alla projekt om du inte är säker på var du hittar ett underordnat projekt.
    - Om du vill tilldela flera innehållsobjekt till samma ägare hittar du användaren på sidan Användare.
3. Markera de objekt som ska tilldelas om och välj sedan Åtgärder > **Ändra ägare**.
    
    De andra menykommandon som visas beror på innehållstypen.
    
    ![](/tableau/current/sv-se/server-linux/sv-se/Img/owner_wkbks_change.png)
4. Skriv in namnet på en användare eller välj en användare i listan.
    
    ![Ett formulär för att byta ägare av valda arbetsböcker och flöden.](/tableau/current/sv-se/server-linux/sv-se/Img/owner_change_256.png)
5. Välj **Ändra ägare**.