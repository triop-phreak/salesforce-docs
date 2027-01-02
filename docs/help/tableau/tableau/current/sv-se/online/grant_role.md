---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11cfa652922cc6f4171a8a56f97ccc75ebe8d19598fa9db004ce226eaf19e76a
title: Bevilja roll vid inloggning (bevilja licens vid inloggning)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/grant_role.md
canonical_url: https://help.tableau.com/current/online/sv-se/grant_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b11c73a1cb478c8ef8cc014965fc02c08aa94ebc2b90b667b5b6317e2996a25
description: Use Grant role on sign in to license users in groups when they sign in to a site.
---
[Hoppa till huvudinnehåll](#main-content)

# Bevilja licens vid inloggning

Med Bevilja licens vid inloggning (bevilja roll vid inloggning) kan olicensierade användare i vissa grupper bli licensierade när de loggar in på en Tableau-plats. Detta gör licensprovisioneringen smidigare för administratörer och gör att användare inte behöver begära en licens innan de använder Tableau.

Mer information om platsrollers funktioner och minsta platsroll finns i [Ställa in användarnas platsroller](https://help.tableau.com/current/online/sv-se/users_site_roles.htm).

Föreställ dig till exempel att företaget har 100 personer i gruppen Marknadsföring, men endast 25 medlemmar behöver åtkomst till Tableau Cloud. Tableau Cloud-platsadministratören är inte säker på vilka 25 som behöver Tableau. Administratören kan då skapa en användargrupp som heter Marknadsföring och som har minsta platsroll Explorer. Administratören kan sedan välja Bevilja roll vid inloggning och lägga till alla 100 medlemmar i gruppen. I stället för att bevilja licenser till hela gruppen tilldelas de 25 Tableau-användarna i gruppen Marknadsföring licensen Explorer när de loggar in på Tableau Cloud-platsen. De som inte behöver Tableau Cloud förblir olicensierade, såvida inte de loggar in.

**Obs!** Mer information om fördelar och bästa praxis finns i [Bevilja roll vid inloggning](https://help.tableau.com/current/blueprint/sv-se/bp_license_management.htm#grant-role-on-sign-in) i Tableau Blueprint, Tableaus planeringsverktyg för datadrivna organisationer.

## Aktivera Bevilja roll vid inloggning

Du kan aktivera Bevilja roll vid inloggning för nya eller befintliga grupper. I följande steg får du lära dig hur du använder Bevilja roll vid inloggning för att lägga till nya användare som är berättigade till en licens men som kanske inte kommer att använda någon. Så kan vara fallet när företaget har många berättigade användare men ett begränsat antal Tableau-licenser.

1. Lägg till en ny grupp på en plats:
    
    1. I den vänstra navigeringsrutan klickar du på **Grupper** och sedan på Ny grupp.
    2. Ange ett gruppnamn.
        
        ![Formuläret Ny grupp med alternativ för gruppnamn, åtkomst på begäran och licensierade användare.](/tableau/current/sv-se/online/sv-se/Img/online_new_group.png)
    3. Om platsen är licensierad kan du med [användningsbaserad modell](https://help.tableau.com/current/online/sv-se/license_product_keys.htm#embedded-analytics-usagebased-license-model) markera kryssrutan Tillåt åtkomst på begäran.
        
        Mer information finns i [Åtkomst på begäran med anslutna appar med direkt förtroende](https://help.tableau.com/current/online/sv-se/connected_apps_direct.htm) och [Åtkomst på begäran med anslutna appar med OAuth 2.0-förtroende](https://help.tableau.com/current/online/sv-se/connected_apps_eas.htm).
    4. Välj Bevilja roll vid inloggning och välj en minsta platsroll för gruppen. Den här inställningen innebär att licenser och platsroller endast tilldelas gruppanvändare som loggar in på den här Tableau Cloud-platsen.
    5. Klicka på Skapa.
2. Lägg till användare på en plats genom att ange användarnas användarnamn (i e-postadressformat) individuellt eller importera användare i bulk med hjälp av en CSV-fil.
    
    Om du lägger till användare i bulk ska du följa stegen som beskrivs i [Importera användare](https://help.tableau.com/current/online/sv-se/users_import.htm) och använda en CSV-fil som du skapar utifrån [Riktlinjer för import av CSV-fil](https://help.tableau.com/current/online/sv-se/csvguidelines.htm).
    
    ![En platsadministratör kan lägga till användare via e-post eller genom att importera dem från en fil.](/tableau/current/sv-se/online/sv-se/Img/users_add_online.png)
    
    Om du lägger till användare efter användarnamn, gör följande:
    
    1. Klicka på knappen Lägg till användare på sidan Användare.
    2. Ange användarnamn (i e-postadressformat). Mer information om hur du tilldelar Google-, OIDC-, SAML- eller Salesforce-autentisering när du lägger till användare finns i [Lägga till användare på en plats](https://help.tableau.com/current/online/sv-se/sites_addusers.htm).
        
        Om du lägger till fler än en användare ska du separera användarnamnen med semikolon (;).
        
        Exempel: _t.dahlgren@företag.se; j.johansson@företag.se; h.nilsson@företag.se_
    3. Ställ in platsrollen för de användarna till Olicensierad.
    4. Klicka på Lägg till användare.
3. Lägg till de nya olicensierade användarna till den nya gruppen.
    
    - Klicka på **Grupper** i den vänstra navigeringsrutan och sedan på gruppens namn.
    - På gruppens sida klickar du på **Lägg till användare**.
        
        ![En gruppsida med knappen Lägg till användare.](/tableau/current/sv-se/online/sv-se/Img/groups_addusers.png)
    - Välj de användare du vill lägga till och klicka på **Lägg till användare**.

Mer information finns i [Skapa en grupp och lägga till användare i den](https://help.tableau.com/current/online/sv-se/to_add_users_groups.htm).

## Ändra användarroller med Bevilja roll vid inloggning

Om en användare ingår i en grupp som använder Bevilja roll vid inloggning kan den användarrollen inte anges som olicensierad eller nedgraderas till en roll som är lägre än den minsta platsroll som har angetts för gruppen, oavsett om användaren loggar in eller inte. Administratörer kan dock uppgradera en användares platsroll manuellt.

För att nedgradera en användares platsroll eller ta bort en användares licens till platsen måste du ta bort användaren från de grupper som använder Bevilja roll vid inloggning.

Enligt villkoren i [slutanvändaravtalet](https://mkt.tableau.com/legal/tableau_eula.pdf) kan licenser som beviljas behöriga användare omtilldelas permanent till ny användare. Användare kan endast nedgraderas till en lägre platsroll (inklusive Olicensierad) när de permanent avbryter åtkomsten till serverprogramvaran i en högre roll.

## Ta bort användare som påverkas av Bevilja roll vid inloggning

Du kan endast ta bort en användare från en plats om användaren inte äger något innehåll. Om du försöker att ta bort en användare som äger innehåll ställs användarens platsroll in till Olicensierad och tas bort från alla grupper, men användaren tas inte bort från platsen. Om du vill ta bort innehållsägare tar du bort ägare från grupper som använder Bevilja platsroll eller så omtilldelar du innehållsägarskapet till en annan användare. Mer information finns i Ta bort användare från en plats i hjälpavsnittet [Visa, hantera eller ta bort användare](https://help.tableau.com/current/online/sv-se/users_view.htm).

Om standardgruppen Alla användare använder Bevilja platsroll går det inte att ta bort användare som äger innehåll från platsen eller ta bort deras licenser. Om du vill ta bort eller avlicensiera dessa användare omtilldelar du innehållsägarskapet till en annan användare. Därefter kan du ta bort eller avlicensiera användaren.

Tableau REST API kan användas för att omtilldela innehållsägarskap för en arbetsbok. Mer information finns i avsnittet om metoden [Update Workbook](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_workbooks_and_views.htm#update_workbook) (Uppdatera arbetsbok) i hjälpen för REST API. REST API kan även användas till att ta bort användare från platsen och överföra innehållsägarskapet till en annan användare. Mer information finns i avsnittet om metoden [Remove User from Site](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site) (Ta bort användare från plats) i hjälpen för REST API.

Mer information om omtilldelning av innehållsägarskap i Tableau Cloud finns i [Hantera innehållsägarskap](https://help.tableau.com/current/online/sv-se/owner.htm#change-the-owner-of-a-content-resource).