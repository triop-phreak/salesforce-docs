---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5cc50c6f15a4a9fe11da3d6972aa992f93d85ce24137b728b7ee3c98c6acb1b6
title: Skapa och redigera privat innehåll i Personligt utrymme
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/personal_space.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/personal_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e1ddea1165358fb855c92d18b29b32d6603e3384542a0d2df70b47284f4b782
description: Save content to a Personal Space on Tableau Cloud or Tableau Server to keep the content private.
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa och redigera privat innehåll i Personligt utrymme

Personligt utrymme är en privat plats där Explorers och Creators kan spara innehåll när de arbetar på en Tableau-plats.Det går inte att dela innehåll som sparas i Personligt utrymme med andra användare, men du kan flytta det till ett projekt när det är redo att visas för andra.Inifrån Personligt utrymme kan du skapa en ny arbetsbok eller spara en arbetsbok i Personligt utrymme som en separat kopia.Du kan också flytta befintligt innehåll som du äger i Personligt utrymme för redigering och senare flytta tillbaka det till ett projekt.Explorers kan ladda ner arbetsböcker i Personligt utrymme, inklusive alla data som ingår i arbetsboken.Det går inte att spara datakällor och flöden i ditt personliga utrymme.

## Sekretess i Personligt utrymme

Du och platsadministratörer är de enda som kan se innehåll som har sparats i ditt Personliga utrymme.Platsadministratörer har inte direkt åtkomst till en annan användares personliga utrymme och de kan inte redigera innehåll i någon annans personliga utrymme, men de kan visa och hantera arbetsböcker i ett personligt utrymme.Arbetsböcker i Personligt utrymme visas i administratörens sökresultat och som en arbetsboksplats på sidan Utforska.Menyn för behörigheter är inte heller tillgänglig när en arbetsbok finns i Personligt utrymme eftersom arbetsboken är privat.

### Tableau Catalog och Personligt utrymme

Från och med 2019.3 är Tableau Catalog tillgänglig med Data Management i Tableau Server och Tableau Cloud.Mer information finns i ”Om Tableau Catalog” i hjälpen för Tableau Server eller Tableau Cloud.

När Tableau Catalog är aktiverat i arbetsmiljön indexeras automatiskt den information om arbetsböcker som sparas i ditt Personliga utrymme.Arbetsböckerna är medräknade i antalen som visas av verktyget Ursprung, men du är den enda som kan se arbetsböckerna.Användare som utforskar innehållet i verktyget Ursprung ser dessutom Behörigheter krävs i stället för information om arbetsböcker i ditt Personliga utrymme.

### Samarbetsverktyg

När en arbetsbok finns i Personligt utrymme är vissa funktioner inaktiverade, inklusive delning, mätvärden, kommentarer, aviseringar och prenumerationer.Dina befintliga aviseringar och prenumerationer fungerar som vanligt, men andras aviseringar och prenumerationer misslyckas, eftersom innehållet nu är privat.Mätvärden kan inte skapas i Personligt utrymme, men fortsätter fungera om en ansluten arbetsbok flyttas dit.(Den gamla funktionen Mätvärden fasade ut i februari 2024 för Tableau Cloud och i Tableau Server version 2024.2. Mer information finns i [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/online/sv-se/metrics_create.htm).)

Dessa begränsningar tas bort när arbetsboken flyttas eller sparas på en annan plats.Om en arbetsbok till exempel innehåller kommentarer och flyttas till Personligt utrymme så döljs befintliga kommentarer.Kommentarer återställs när arbetsboken flyttas till en annan plats.

### Extraktuppdateringar i Personligt utrymme

För att begränsa resursförbrukningen fortsätter schemalagda extraktuppdateringar att köras. Däremot kan inte nya extraktuppdateringar schemaläggas när en arbetsbok finns i Personligt utrymme.

## Hitta innehåll i Personligt utrymme

Du kan komma åt Personligt utrymme från den vänstra navigeringsmenyn för att se allt innehåll i det eller skapa en ny arbetsbok. Du kan dessutom spara en arbetsbok i Personligt utrymme som har skapats eller redigerats någon annanstans på platsen.

![Fliken Personligt utrymme i Tableau Cloud.](/tableau/current/sv-se/server-linux/sv-se/Img/ps-navigation.png)

![En sökväg för att publicera en arbetsbok i ditt personliga utrymme.](/tableau/current/sv-se/server-linux/sv-se/Img/ps-save.png)

Du kan även se arbetsböcker i Personligt utrymme från sidan Utforska när Alla arbetsböcker har markerats. Du kan dessutom filtrera ned till innehållet i Personligt utrymme.

![Tableau Cloud-fliken Utforska med en listrutemeny med arbetsböcker och projekt.](/tableau/current/sv-se/server-linux/sv-se/Img/ps-explore.png)

## Publicera en arbetsbok i Personligt utrymme

Personligt utrymme fungerar ungefär som ett privat projekt där du kan publicera en ny eller befintlig arbetsbok från Tableau Cloud eller Tableau Server eller Tableau Desktop.  

Om Personligt utrymme är aktiverat sparas utkast automatiskt i Personligt utrymme, oavsett vilket projekt den nya arbetsboken skapas i.

Om Personligt utrymme _inte_ är aktiverat sparas utkast av nya arbetsböcker i projektet.Om en ny arbetsbok skapas i projektet på översta nivån sparas däremot inte utkastet någonstans.

### Publicera en arbetsbok till Personligt utrymme i Tableau Server eller Tableau Cloud

1. Öppna arbetsboken och välj Arkiv > Publicera som.
2. Välj Personligt utrymme under Plats.
    
    ![En sökväg för att publicera en arbetsbok i ditt personliga utrymme.](/tableau/current/sv-se/server-linux/sv-se/Img/ps-save.png)

**Obs!** Explorers kan endast spara arbetsböcker i Personligt utrymme och kanske inte ser någon dialogruta för att välja plats.

### Publicera en arbetsbok till Personligt utrymme från Tableau Desktop

Från och med 2023.1 kan en arbetsbok publiceras till Personligt utrymme från Tableau Desktop.

1. Öppna arbetsboken som ska publiceras i Tableau Desktop och välj Server > Publicera arbetsbok.
2. Välj Personligt utrymme under Projekt.
3. Öppna Datakällor och välj Redigera.
4. Popup-fönstret Hantera datakällor under Typ av publicering låter dig välja Inbäddad i arbetsbok för alla datakällor.Datakällor måste bäddas in när du publicerar från Tableau Desktop då du inte kan publicera datakällor separat till ett Personligt utrymme.
5. Fyll i resten av publiceringsalternativen som vanligt.Se [Kompletta steg för att publicera en arbetsbok](https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_howto.htm) för mer information.

## Flytta arbetsböcker till Personligt utrymme

Du kan flytta en befintlig arbetsbok till Personligt utrymme om du äger arbetsboken och det finns plats i ditt personliga utrymme.Lagringsgränserna för Personligt utrymme ställs in av administratörer.

Så här flyttar du en arbetsbok till Personligt utrymme:

- Välj en arbetsbok och klicka sedan på listrutemenyn Åtgärder.
- Välj Flytta.
- Välj Personligt utrymme under Plats.

**Obs!** Explorers kan endast spara arbetsböcker i Personligt utrymme och kanske inte ser åtgärden Flytta eller dialogrutan för att välja plats.

Mer information finns i [Utföra åtgärder](https://help.tableau.com/current/pro/desktop/sv-se/qs_content_page.htm#perform-actions) i hjälpavsnittet Hantera webbinnehåll.

När du flyttar en befintlig arbetsbok eller datakälla till Personligt utrymme döljs verktyg som till exempel delning, aviseringar och prenumerationer.Befintliga schemalagda extraktuppdateringar fortsätter köra, men användarna kan inte schemalägga nya extraktuppdateringar i sina personliga utrymmen.

Befintliga prenumerationer och aviseringar fortsätter även som vanligt. De kan dock inte redigeras från Personligt utrymme och misslyckas om andra användare är mottagare.Befintliga kopplade mätvärden fortsätter att uppdateras, men andra användare ser inte den kopplade vyn.

## Flytta arbetsböcker från Personligt utrymme

När du flyttar en arbetsbok ut ur Personligt utrymme blir samarbetsverktyg som till exempel delning, aviseringar och prenumerationer synliga, och befintliga kommentarer visas igen.