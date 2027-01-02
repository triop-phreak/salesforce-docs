---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d837213a8ea14fe114f487d90f82aac36da3c7a93ac208f7d289a6275519b16
title: Visa, hantera eller ta bort användare
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/users_view.md
canonical_url: https://help.tableau.com/current/online/sv-se/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94901f8cbfa7a9cfedb218e80608f79c4392b15258e79979f0084f73e9e6d79e
description: View, manage, or remove users on a Tableau Cloud site.
---
[Hoppa till huvudinnehåll](#main-content)

# Visa, hantera eller ta bort användare

Platsadministratörer kan hantera platsens användare genom att lägga till och ta bort användare, ställa in de grupper som användare är medlemmar i, ställa in användares platsroller osv.

Visa och hantera användare på en plats

Logga in på en plats som platsadministratör och välj sedan Användare. På den här sidan kan du göra något av följande för att hantera användare:

- Ange gruppmedlemskap, ange platsroll eller ta bort användaren från platsen. Om du har konfigurerat platsen för enkel inloggning kan du ställa in den valda användarens autentiseringsmetod.
    
    ![Listan över platsanvändare med Platsroll markerat i menyn Åtgärder.](/tableau/current/sv-se/online/sv-se/Img/user_site_view_settings_cloud.png)
- Välj en användares namn för att visa information om denne, till exempel vilket innehåll användaren äger, vilka vyer användaren prenumererar på och användarens kontoinställningar.
    
    Användarens sida med Inställningar är tillgänglig för dig när användaren är medlem enbart på de platser som du är administratör för. Under Konto kan du uppdatera e-postadressen som användaren tar emot meddelanden till. E-postadressen används endast i meddelandesyfte och inte för inloggning. Av säkerhetsskäl går det bara att ange e-postadresser för användare som är endast är medlemmar på en enda plats.

Sök efter användare (eller grupper)

Använd filterreglaget i det övre högra hörnet för att visa sökrutan och filtret för platsroller och använd dessa för att söka efter en specifik användare (eller grupp). Använd sedan sökrutan eller filtren för att hitta de användare (eller grupper) du vill. Sökningen kontrollerar visningsnamnet och användarnamnsattributen.

Sökrutan har stöd för jokertecken (\*). Om du till exempel söker efter `John*` kommer alla användarnamn som börjar med _John_ att visas.

Du kan dessutom göra följande:

- Använda jokertecken (\*) med ett specialtecken för att söka efter namn som innehåller specialtecken. Till exempel: `sync-*` eller `*sync-*`.
- Använda jokertecken (\*) med AND- eller OR-villkor när användarnamn filtreras. Om du till exempel söker efter `*aw* AND John*` returneras alla användare vars användarnamn innehåller _aw_ och börjar med _John_.
    - Observera att jokertecknet i kombination med AND eller OR endast är tillgängligt vid filtrering av användarnamn, inte visningsnamn.
- När du söker efter namn med diakritiska tecken måste namn anges med exakta diakritiska tecken, för att producera relevanta resultat. Ange `José` för att till exempel att söka efter _José_. Att söka efter `Jose` returnerar inte ett resultat.

![Ett sökfält och listrutemenyer för filtrering efter platsroll.](/tableau/current/sv-se/online/sv-se/Img/user_view_search.png)

Ta bort användare från en plats

Du kan endast ta bort en användare om denne inte äger något innehåll (till exempel projekt, arbetsböcker, vyer, datakällor, samlingar eller datadrivna aviseringar). Om du försöker ta bort en användare som äger innehåll ställs användarens platsroll in som **Olicensierad**, men användaren tas inte bort.

Om standardgruppen Alla användare har aktiverat Bevilja platsroll vid inloggning måste användarens innehåll tilldelas en annan användare eller tas bort innan de kan bli olicensierade eller tas bort. Mer information om Bevilja roll vid inloggning finns i [Ta bort användare som påverkas av Bevilja roll vid inloggning](https://help.tableau.com/current/online/sv-se/grant_role.htm#remove). Mer information om hur du ändrar innehållsägarskap finns i [Hantera innehållsägarskap](https://help.tableau.com/current/online/sv-se/owner.htm).[Hantera innehållsägarskap](https://help.tableau.com/current/online/sv-se/owner.htm)

**Obs!** På Tableau Server tas användaren också bort från servern när en administratör tar bort en användare från en plats (och användaren endast tillhör den platsen).

1. Logga in på en plats som administratör och gå till sidan Användare. Välj en eller flera användare som ska tas bort och välj sedan Åtgärder > Ta bort från plats.
    
    ![Listan över platsanvändare med menyn Åtgärder.](/tableau/current/sv-se/online/sv-se/Img/user_site_remove_server.png)
2. Klicka på **Ta bort användare** i bekräftelsedialogrutan.