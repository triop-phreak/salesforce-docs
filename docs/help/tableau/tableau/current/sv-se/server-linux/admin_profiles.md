---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f805a8b79902f45359546f111725b0b8f9aaee0a4422470f11bc5766826a53d
title: Administratörsprofiler
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/admin_profiles.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/admin_profiles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdb8486c48ac1043bf76181a9750c6e2f8b295e61a76b4ef6fd96b9ae777ab7d
description: Create admin profiles to grant users specific administrative capabilities without full content access.
products:
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Administratörsprofiler

Med platsrollerna Serveradministratör och Platsadministratör får användarna automatiskt behörighet till olika administrationsinställningar, men även till allt innehåll.Det innebär att om en användare görs till administratör så att han eller hon kan lägga till användare på platsen eller hantera grupper kan han eller hon även komma åt allt innehåll på platsen.Många gånger är den här typen av åtkomst inte lämplig.

Administratörsprofiler är ett sätt att ge en användare tillgång till en specifik uppsättning administrationsfunktioner utan att ge dem universell tillgång till innehåll.Varje administratörsprofil definierar en specifik uppsättning funktioner.Användarna tilldelas sedan en profil och får då möjlighet att använda dessa funktioner.

- Funktionerna i administratörsprofilerna omfattar användarhantering och grupphantering.De omfattar inte möjligheten att ändra platsinställningarna.
- Administratörsprofiler skapas och hanteras av en Tableau Server-administratör.Platsadministratörer kan få behörighet att tilldela användare till profiler, men platsadministratörer kan inte redigera eller skapa administratörsprofiler.
- Administratörsprofiler beviljar inte tillgång till innehåll.

## Skapa en administratörsprofil

När du skapar en administratörsprofil konfigurerar du profilfunktionerna och lägger till profilen på platser.Det är bara Tableau Server-administratörer som kan skapa en administratörsprofil.

### Öppna sidan Administratörsprofiler

1. Som Tableau Server-administratör går du till Alla platser för att komma åt inställningar på servernivå.
    
    1. Öppna listrutan för platsväljaren och välj Hantera alla platser.
2. Välj Administratörsprofiler i den vänstra rutan.

Alla befintliga profiler visas i listan Administratörsprofiler.En ruta till höger visar information om den valda profilen.En vald profil har tre flikar: Behörigheter, Platser och Användare.

- På fliken **Behörigheter** visas en översikt över alla behörigheter.
- På fliken **Platser** visas vilka platser administratörsprofilen finns på och hur många användare per plats som har profilen.Du lägger till profilen på befintliga platser på den här fliken.
- På fliken **Användare** visas de användare som har profilen.Du kan använda den här fliken för granskningsuppgifter, men det går inte att tilldela en profil till en användare på den här fliken.Profiler tilldelas på sidan Användare.

![fönstret Administratörsprofiler med en lista över fyra administratörsprofiler varav en har valts och visar information](/tableau/current/sv-se/server-linux/sv-se/Img/admin_profiles.png)

### Skapa en ny administratörsprofil

1. Klicka på knappen Ny administratörsprofil.
2. Namnge profilen.
    
    1. Det här namnet visas i en listruta när du tilldelar profilen till användare, så använd ett beskrivande men kort namn.
    2. Undvik namn som kan förväxlas med andra, till exempel platsroller som ”Platsadministratör – Creator”.
3. Välj vilka [Funktioner i administratörsprofiler](#capabilities) som administratörsprofilen ska bevilja.
    
    1. Vissa funktioner är beroende av andra funktioner.Till exempel krävs ”Visa användare” för funktionen ”Lägg till nya användare”.Hjälptexten för varje funktion beskriver eventuella beroenden som finns.
    2. Användarna kan ha högst en profil per plats.
4. (Valfritt) Lägg till en beskrivning som beskriver syftet med administratörsprofilen.
5. Klicka på knappen Skapa administratörsprofil.

![dialogrutan Skapa administratörsprofil, som visar funktionerna för användar- och grupphantering](/tableau/current/sv-se/server-linux/sv-se/Img/admin_profiles_capabilities.png)

Nu finns profilen på servern, men den är inte tillgänglig på några platser än.Nästa steg är att lägga till profilen på en plats och lägga till användare.

### Lägga till en profil på en plats

1. Välj profilen i listan över administratörsprofiler.
2. Gå till fliken Platser.
3. Klicka på knappen Tilldela administratörsprofiler till platser.
4. Välj de platser där profilen ska vara tillgänglig.

Det sista steget är att tilldela profilen till användare.Eftersom det bara är serveradministratörer som kan komma åt sidan Administratörsprofiler utförs det här steget inte på sidan Administratörsprofiler.I stället tilldelas användarna en administratörsprofil på sidan Användare.

## Tilldela en administratörsprofil till användare

För att en användare ska få en administratörsprofil måste användaren ha platsrollen Explorer eller Creator.Användarna kan bara tilldelas en administratörsprofil per plats.

_Plats- eller serveradministratör_.Användarna kan tilldelas administratörsprofiler på platsnivå:

1. Gå till sidan Platsanvändare.
2. Öppna menyn Åtgärder (…) för användaren.
3. Välj Platsroll ....
4. Använd listrutan Administratörsprofil för att tilldela användaren en profil.
    
    1. Om du vill tilldela en profil som inte visas i listrutan ber du en serveradministratör kontrollera att profilen har lagts till på platsen.

![Dialogrutan Platsroll med listrutor för platsroll och administratörsprofil](/tableau/current/sv-se/server-linux/sv-se/Img/admin_profiles_siteroles.png)

_Endast serveradministratörer_.Användarna kan tilldelas administratörsprofiler på servernivå:

1. Gå till sidan Serveranvändare.
2. Öppna menyn Åtgärder (…) för användaren.
3. Välj Platsmedlemskap ….
4. För varje plats som användaren tillhör använder du listrutan Administratörsprofil för att tilldela användaren en profil.
    
    1. I listrutan för varje plats visas de profiler som har lagts till på den platsen.Om du vill tilldela en profil som inte visas i listrutan för den platsen går du tillbaka till avsnittet [Lägga till en profil på en plats](#addtosite) och kontrollerar att profilen har lagts till på den platsen.

## Hantera administratörsprofiler

Om du vill hantera en administratörsprofil går du till sidan Administratörsprofiler.(Alla platser > Administratörsprofiler i den vänstra rutan.)Därifrån:

- Redigera en administratörsprofil genom att öppna menyn Åtgärder (...) för profilen och välja Redigera profil.
- Ta bort en administratörsprofil genom att öppna menyn Åtgärder (...) för profilen och välja Ta bort profil.
- Ta bort en profil från en plats genom att markera profilen och gå till fliken Platser för den.Öppna menyn Åtgärder (...) för en plats och välj Ta bort från plats.
    
    - Om det finns användare som tilldelats den profilen på den platsen förlorar de sina administratörsbehörigheter.

## Funktioner i administratörsprofiler

Till skillnad från grupper, som utvärderas tillsammans för att avgöra [gällande behörigheter](https://help.tableau.com/current/server/sv-se/permission_effective.htm#evaluate-permission-rules), så definierar en enskild administratörsprofil vad en användare med den profilen kan och inte kan göra. Konfigurera varje administratörsprofil så att den beskriver exakt vilka funktioner en användare med den profilen kan utföra.

### Användarhantering

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Behörighet</td><td style="font-weight: bold;">Definition</td><td style="font-weight: bold;">Anmärkningar</td></tr><tr><td>Lägg till nya användare</td><td>Skapa och lägga till nya användare på platsen</td><td>För att administratörsprofilen ska kunna lägga till användare genom att importera en fil måste profilen omfatta Hantera användarinställningar utöver Lägg till nya användare.</td></tr><tr><td>Hantera användarinställningar</td><td>Tilldela platsroller och hantera användarinställningar</td><td>Användarinställningarna omfattar bland annat språkzon, e-postadress och Framtvinga lösenordsuppdatering.Kan behöva beviljas för flera platser.*</td></tr><tr><td>Visa användare</td><td>Visa vilka användare som finns på platsen</td><td>Visa användare krävs för alla andra funktioner för användarhantering i användargränssnittet.</td></tr><tr><td>Ta bort användare</td><td>Ta bort användare permanent</td><td>&nbsp;</td></tr></tbody></table>

\*När en slutanvändare har tillgång till flera platser delas vissa av deras användarinställningar, som e-postadress, mellan platserna.För att en användare med en administratörsprofil ska kunna hantera de här inställningarna måste de beviljas behörigheten _Hantera användarinställningar_ på alla platser där slutanvändaren finns.

Ta till exempel Oskar som är Viewer-användare på plats A och plats B. Ulla är en användare med en administratörsprofil som inkluderar _Hantera användarinställningar_ på plats A. Ulla kan inte hantera Oskars mejladress – inte ens på plats A – om inte Ulla får en administratörsprofil på plats B som innehåller _Hantera användarinställningar_.

### Grupphantering

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Behörighet</td><td style="font-weight: bold;">Definition</td><td style="font-weight: bold;">Anmärkningar</td></tr><tr><td>Skapa nya grupper</td><td>Skapa grupper med och utan Bevilja roll vid inloggning</td><td>&nbsp;</td></tr><tr><td>Visa grupper</td><td>Visa grupper som finns på platsen</td><td>Visa grupper krävs för alla andra grupphanteringsfunktioner i användargränssnittet.</td></tr><tr><td>Redigera gruppinformation</td><td>Ändra gruppnamn och status för Bevilja roll vid inloggning.</td><td>&nbsp;</td></tr><tr><td>Lägg till användare i grupper</td><td>Hantera gruppmedlemskap</td><td>Det är bara användare med en administratörsplatsroll som kan tilldela en annan användare en administratörsplatsroll.</td></tr><tr><td>Ta bort grupper</td><td>Ta bort grupper permanent</td><td>&nbsp;</td></tr></tbody></table>