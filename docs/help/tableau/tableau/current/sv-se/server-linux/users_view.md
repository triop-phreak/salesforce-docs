---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21565138e9d668fdc111243d1f7b5ea7123ce4848d211d9a7f787f738115d26d
title: Visa, hantera eller ta bort användare
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/users_view.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ad8e01934e14c03beaec5e84c215dd933a664c48dd012a1b35a49e84639810e
description: View, manage, or remove users on a Tableau Cloud site.
---
[Hoppa till huvudinnehåll](#main-content)

# Visa, hantera eller ta bort användare

Serveradministratörer kan hantera platsens användare genom att lägga till och ta bort användare, ställa in de grupper som användare är medlemmar i, ställa in användares platsroller osv. Serveradministratörer kan hantera användare på flera platser samtidigt på sidan Alla platser.

> [!TIP]
> 
> **Tips**: [Administratörsprofiler](https://help.tableau.com/current/server-linux/sv-se/admin_profiles.htm) ger användare som inte är administratörer specifika behörigheter för användar- och grupphantering, utan att öka deras innehållsåtkomst.

Visa och hantera användare på en plats

Logga in på en plats som serveradministratör eller en användare med en administratörsprofil med tillräckliga behörigheter och välj sedan Användare. På den här sidan kan du göra något av följande för att hantera användare:

- Ange gruppmedlemskap, ange platsroll eller ta bort användaren från platsen. Om du har konfigurerat platsen för enkel SAML-inloggning kan du ställa in den valda användarens autentiseringstyp. Om din server är konfigurerad för lösenordspolicyer och spärrning av kontoåtkomst kan du låsa upp åtkomsten till ett spärrat användarkonto. Om servern är konfigurerad för en eller flera [identitetspooler](https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm) kan du lägga till eller ta bort användare.
    
    ![Listan över platsanvändare med menyn Åtgärder.](/tableau/current/sv-se/server-linux/sv-se/Img/user_site_remove_server.png)
- Välj en användares namn för att visa information om denne, till exempel vilket innehåll användaren äger, vilka vyer användaren prenumererar på och användarens kontoinställningar.
    
    Användarsidan Inställningar finns tillgänglig när följande villkor är uppfyllda:
    
    - Användaren är endast medlem på platser som styrs av platsadministratören
    - Platsadministratörer kan som standard hantera användare. Tableau Server\-administratörer kan ändra denna åtkomst för platsadministratörer.
    
    ![Användarprofilen med Åtgärder markerat.](/tableau/current/sv-se/server-linux/sv-se/Img/user_site_view_settings2.png)
    
    Om servern är konfigurerad för att använda det interna användarhanteringssystemet (lokal autentisering) kan du redigera **visningsnamn**, e-postoch **lösenord** för användare efter att de har lagts till. Om du gör många ändringar kan det vara enklare att importera ändringarna från en CSV-fil. Mer information finns i [Importera användare](https://help.tableau.com/current/server-linux/sv-se/users_import.htm) och [Riktlinjer för import av CSV-fil](https://help.tableau.com/current/server-linux/sv-se/csvguidelines.htm).

Visa och redigera serveranvändare

Logga in på Tableau Server som serveradministratör. Välj Hantera alla platser på platsmenyn och välj sedan Användare.

Hantera användarnas platsmedlemskap

Server- och platsadministratörer eller en användare med en administratörsprofil med tillräckliga behörigheter kan som standard hantera användare för enskilda platser. Serveradministratörer kan också hantera användare och deras platsroller för flera platser. Du kan göra detta på nivån Alla platser (på servernivå).

1. Välj **Hantera alla platser** i platsmenyn och välj sedan Användare.
2. Markera kryssrutorna bredvid användarna på sidan Serveranvändare och välj sedan Åtgärder > Platsmedlemskap.
3. Välj en eller flera platser och en platsroll för varje plats. Klicka sedan på Spara.

Sök efter användare (eller grupper eller platser)

Använd filterreglaget i det övre högra hörnet för att visa sökrutan och filtret för platsroller och använd dessa för att söka efter en specifik användare (eller grupp eller plats). Använd sedan sökrutan eller filtren för att hitta de användare (eller grupper eller platser) du vill. Sökningen kontrollerar visningsnamnet och användarnamnsattributen.

Sökrutan har stöd för jokertecken (\*). Om du till exempel söker efter `John*` kommer alla användarnamn som börjar med _John_ att visas.

Ytterligare:

- Från och med Tableau Server 2021.4.1 kan jokertecken (\*) användas med ett specialtecken för att söka efter namn som innehåller specialtecken. Till exempel: `sync-*` eller `*sync-*`.
- Från och med Tableau Server 2022.1.13 måste namn anges med exakta diakritiska tecken, när du söker efter namn med diakritiska tecken. Detta producerar relevanta resultat. Ange `José` för att till exempel att söka efter _José_. Att söka efter `Jose` returnerar inte ett resultat.
- Från och med Tableau Server 2022.3.5 kan jokertecken (\*) användas med AND- eller OR-villkor när användarnamn filtreras. Om du till exempel söker efter `*aw* AND John*` returneras alla användare vars användarnamn innehåller _aw_ och börjar med _John_.
    - Observera att jokertecknet i kombination med AND eller OR endast är tillgängligt vid filtrering av användarnamn, inte visningsnamn.

![Ett sökfält och listrutemenyer för filtrering efter platsroll.](/tableau/current/sv-se/server-linux/sv-se/Img/user_view_search.png)

Ta bort användare från en plats

Du kan endast ta bort en användare om denne inte äger något innehåll (till exempel projekt, arbetsböcker, vyer, datakällor, samlingar eller datadrivna aviseringar). Om du försöker ta bort en användare som äger innehåll ställs användarens platsroll in som **Olicensierad**, men användaren tas inte bort.

Om standardgruppen Alla användare har aktiverat Bevilja platsroll vid inloggning måste användarens innehåll tilldelas en annan användare eller tas bort innan de kan bli olicensierade eller tas bort. Mer information om Bevilja roll vid inloggning finns i [Ta bort användare som påverkas av Bevilja roll vid inloggning](https://help.tableau.com/current/server-linux/sv-se/grant_role.htm#remove). Mer information om hur du ändrar innehållsägarskap finns i [Hantera innehållsägarskap](https://help.tableau.com/current/server-linux/sv-se/owner.htm).[Hantera innehållsägarskap](https://help.tableau.com/current/server-linux/sv-se/owner.htm)

**Obs!** På Tableau Server tas användaren också bort från servern när en administratör tar bort en användare från en plats (och användaren endast tillhör den platsen).

1. Logga in på en plats som administratör eller en användare med en administratörsprofil med tillräckliga behörigheter och gå till sidan Användare. Välj en eller flera användare som ska tas bort och välj sedan Åtgärder > Ta bort från plats.
    
    ![Listan över platsanvändare med menyn Åtgärder.](/tableau/current/sv-se/server-linux/sv-se/Img/user_site_remove_server.png)
2. Klicka på **Ta bort användare** i bekräftelsedialogrutan.

Ta bort användare från servern

Du kan endast ta bort en användare om användaren inte äger något innehåll (projekt, arbetsböcker, vyer eller datakällor). Om du försöker ta bort en användare som äger innehåll ställs användarens platsroll in som Olicensierad, men användaren tas inte bort.

Om en användare är medlem på flera platser och äger innehåll på någon av dessa platser tas de bort från de platser där de inte äger innehåll. Användaren förblir medlem på de platser där de äger innehåll, men degraderas till platsrollen Olicensierad.

1. Klicka på Hantera alla platser i platsmenyn och klicka sedan på Användare. Klicka på Användare i en miljö med en plats.
    
    Välj en eller flera användare som ska raderas och klicka sedan på Åtgärder > Radera.
    
    ![Ett formulär för att radera användare i Tableau Server.](/tableau/current/sv-se/server-linux/sv-se/Img/user_srvr_delete.png)
2. Klicka på **Radera** i dialogrutan för bekräftelse.

Ändra lösenord för användare av en enda plats

Om du vill ändra lösenordet för en användare med medlemskap på en enda plats loggar du in på Tableau Server som platsadministratör, serveradministratör eller en användare med en administratörsprofil med tillräckliga behörigheter.

1. Se till att rätt plats har valts i menyn.
2. Klicka på Användare.
3. Klicka på visningsnamnet för en användare.
4. Klicka på Inställningar.
5. Klicka på länken Ändra lösenord, redigera lösenordet och klicka på Spara lösenord.
    
    ![Klicka på länken Ändra lösenord i Användarinställningar.](/tableau/current/sv-se/server-linux/sv-se/Img/users_change_password.png)

Ändra lösenord för användare av flera platser

Om du vill ändra lösenordet för en användare med medlemskap på flera platser loggar du in på Tableau Server som serveradministratör.

1. Klicka på Hantera alla platser i platsmenyn.
2. Klicka på Användare.
3. Klicka på visningsnamnet för en användare.
4. Klicka på länken Ändra lösenord, redigera lösenordet och klicka på Spara lösenord.
    
    ![Ett formulär för att ändra lösenord.](/tableau/current/sv-se/server-linux/sv-se/Img/users_change_password2.png)