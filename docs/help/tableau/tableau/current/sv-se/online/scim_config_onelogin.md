---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac212ee95f5b4a3efd68150eb75bc80e1066f7d95a0b3b54b2b3368bfb3120bf
title: Konfigurera SCIM med OneLogin
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/scim_config_onelogin.md
canonical_url: https://help.tableau.com/current/online/sv-se/scim_config_onelogin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4b3a871cd68424638c43e997f44073ef9b610dc1deb97d154fd4cbe724669cb
description: Configure SCIM user and group provisioning with OneLogin.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera SCIM med OneLogin

Du kan konfigurera användarhantering via OneLogin, provisionera grupper och tilldela Tableau Cloud\-platsroller. Om du inte har arbetat med Tableau-platsroller och associerade behörigheter tidigare rekommenderar vi att du läser [Ställa in användarnas platsroller](https://help.tableau.com/current/online/sv-se/users_site_roles.htm).

När du går igenom stegen nedan kan det också vara bra att ha OneLogin-dokumentationen till hands. Börja med [Introduction to User Provisioning](https://onelogin.service-now.com/support?id=kb_article&sys_id=92999903db109700d5505eea4b961934 "Öppnar hjälpen för användaretablering med OneLogin på en ny flik i webbläsaren") (på engelska) i OneLogin-dokumentationen.

**Obs!**

- De här stegen gäller ett program från en utomstående tillverkare och kan ändras utan vår vetskap. Om de steg som beskrivs här inte motsvarar vad du ser med ditt IdP-konto kan du använda det allmänna avsnittet [SCIM](https://help.tableau.com/current/online/sv-se/scim_config_online.htm) i kombination med IdP-dokumentationen.
- Konfigurationsstegen i identitetsprovidern kan vara i en annan ordning än vad du ser i Tableau.

## Steg 1: Se till att alla krav är uppfyllda

SCIM kräver att du konfigurerar platsen så att den har stöd för enkel inloggning med SAML. OIDC eller Google.

1. Om du använder SAML-autentisering ska du fylla i följande avsnitt under [Konfigurera SAML med OneLogin](https://help.tableau.com/current/online/sv-se/saml_config_onelogin.htm):
    
    - [Steg 1: Komma igång](https://help.tableau.com/current/online/sv-se/saml_config_onelogin.htm#tol-get-metadata)
    - [Konfigurera SAML med OneLogin](https://help.tableau.com/current/online/sv-se/saml_config_onelogin.htm#add-connector-onelogin)
2. Om du använder OIDC-autentisering ska du fylla i [Konfigurera Tableau Cloud och TCM för OpenID Connect](https://help.tableau.com/current/online/sv-se/openid_auth_server_config.htm).
3. Fortsätt att vara inloggad på både OneLogin-portalen och i Tableau Cloud när du har följt stegen i de båda avsnitten, och se till att följande sidor visas:
    
    - I Tableau Cloud, sidan Inställningar > Autentisering.
    - På OneLogin-portalen: Sidan Configuration (Konfiguration).

## Steg 2: Aktivera SCIM-stöd

Använd följande steg för att aktivera SCIM-stöd med OneLogin. Mer information finns i avsnittet [Kommentarer om och begränsningar för SCIM-stöd med OneLogin](#onelogin-support-notes) nedan.

**Obs:** Kom ihåg att klicka på Spara i det övre högra hörnet på OneLogin-portalen när du har gjort konfigurationsändringar.

### I Tableau Cloud

1. Logga in på Tableau Cloud-platsen som platsadministratör och välj Inställningar > Autentisering.
2. Gör följande:
    
    1. Klicka på knappen **Ny konfiguration** under System for Cross-domain Identity Management (SCIM) på sidan Autentisering.
    2. Gör följande i dialogrutan Ny SCIM-konfiguration:
        
        1. Ge SCIM-konfigurationen ett namn.
        2. Kopiera den Bas-URL som ska användas i identitetsproviderns SCIM-inställningar.
        3. Välj den -autentiseringskonfiguration som ska associeras med SCIM i listrutan Autentisering.
        4. Klicka på **Spara**.
            
            **Obs!** Avsnittet SCIM-token fylls i automatiskt.
            
            ![En ny SCIM-konfiguration](/tableau/current/sv-se/online/sv-se/Img/scim_config_new.png)
    3. Gör följande under SCIM-token:
        
        1. Klicka på knappen Ny hemlighet.
        2. Klicka på knappen Ny hemlighet igen i dialogrutan Ny hemlighet. En nyligen genererad hemlighet visas.
            
            ![](/tableau/current/sv-se/online/sv-se/Img/scim_config_newsecret_newsecret.png)
        3. Kopiera hemligheten och spara den på en säker plats.
            
            **Viktigt:**
            
            - Om du stänger SCIM-konfigurationen innan du kan lägga till hemligheten i identitetsproviderns SCIM-inställningar kan du fortfarande redigera SCIM-konfigurationen, men måste klicka på Ny hemlighet igen för att generera en ny hemlighet.
            - Hemligheten är knuten till Tableau-platsadministratören som skapade SCIM-konfigurationen. Hemligheten blir ogiltig om användarens platsroll ändras eller om användaren inte längre är medlem på platsen. I ett sådant fall kan en annan platsadministratör generera en ny hemlighet för den befintliga SCIM-konfigurationen och lägga till den i identitetsproviderns SCIM-inställningar eller skapa en ny SCIM-konfiguration genom att säkerställa att bas-URL:en och hemligheten läggs till i identitetsproviderns SCIM-inställningar.
            
            ![](/tableau/current/sv-se/online/sv-se/Img/scim_config_secret.png)
        4. Klicka på **Stäng.**

### I OneLogin

1. På sidan Configuration (Konfiguration) i OneLogin-portalen gör du följande:
    
    - Klicka på Enable (Aktivera) för API Status (API-status).
    - I SCIM Bearer Token (SCIM-ägartoken) klistrar du in den hemliga SCIM-token för Tableau Cloud som du kopierade tidigare.
    - I SCIM Base URL (Bas-URL för SCIM) kopierar du och klistrar in denBas-URL som visas i SCIM-inställningarna för Tableau Cloud.
        
        ![Bild av sidan Configuration (Konfiguration) på OneLogin-portalen](/tableau/current/sv-se/online/sv-se/Img/scim-onelogin-portal-configure.png)
2. På sidan Provisioning (Provisionering) gör du följande:
    
    - Välj Enable provisioning (Aktivera provisionering).
    - Välj Suspend (Inaktivera) för när användare tas bort i OneLogin, eller utför åtgärden nedan när användarens programåtkomst tas bort.
        
        ![Bild av OneLogin-portalens provisioneringssida för Tableau Cloud](/tableau/current/sv-se/online/sv-se/Img/scim-onelogin-portal-provisioning.png)
3. Klicka på Spara.
4. (Valfritt) På sidan Parameters (Parametrar) mappar du SCIM Username (SCIM-användarnamn) till attributetEmail (E-post). Om du inte mappar SCIM-användarnamn till ett attribut i e-postadressformat måste du fylla i detta fält manuellt för varje användare som en del av provisioneringsprocessen.
    
    Ett fel visas vid provisionering av användare om det mappade värdet inte innehåller användarens e-postadress.

Fortsätt att vara inloggad på OneLogin-portalen och gå till nästa avsnitt om du vill slutföra stegen för att provisionera grupper.

## Steg 3: Provisionera användare och grupper

Med OneLogin kan du tilldela användarattribut som till exempel grupper eller platsroller på olika sätt. Du kan tillämpa dem på Tableau Cloud\-appnivå, skapa mappningsregler eller definiera dem manuellt för enskilda användare.

Innan du börjar är det viktigt att notera att OneLogin-konceptet för grupper fungerar annorlunda än Tableau-konceptet för grupper. I OneLogin fungerar grupper som säkerhetsgränser för att tillämpa specifika säkerhetspolicyer för användare. På grund av detta kan användare bara tillhöra en grupp åt gången.

Dessutom använder OneLogin roller som behållare för applikationer som olika användarkohorter har tillgång till. När du tilldelar användare en roll ger du denne åtkomst till alla program som ingår i rollen. Detta liknar Tableau-konceptet med grupper. Användare kan ha flera roller i OneLogin, som kan mappas till en målgrupp för progra, som t.ex. Tableau Cloud.

**Obs**! Följande steg förutsätter att du är inloggad på OneLogin-portalen och Tableau Cloud-appen. Stegen innehåller en del information som är specifik för Tableau, som du kan använda med OneLogin-dokumentationen för att mappa attribut för grupp- och platsroller med användare.

### Provisionera en användare

Använd följande steg för att provisionera enskilda användare till Tableau Cloud via OneLogin-portalen.

1. Gå till fliken Users (Användare) och välj den användare du vill provisionera. Då öppnas sidan med användarinställningar.
2. I den vänstra navigationsmenyn väljer du Applications (Program).
3. På sidan Applications klickar du på plusikonen (+) för att provisionera användaren för Tableau Cloud\-programmet och klickar sedan på Continue (Fortsätt).
4. Ange lämplig Tableau Cloud\-platsroll för användaren i fältet Sire Role (Platsroll). Se [Ställa in användarnas platsroller](https://help.tableau.com/current/online/sv-se/users_site_roles.htm) för mer information om platsroller.
5. Klicka på Spara.

### Provisionera flera användare med OneLogin-roller

Du kan provisionera flera användare till Tableau Cloud genom att tilldela roller i OneLogin. Användare kan läggas till roller manuellt eller automatiskt med hjälp av mappningar.

Så här lägger du till användare till en roll:

1. Gå till Användare > Roller och välj en befintlig roll eller skapa en ny roll. Mer information finns i OneLogin-artikeln [Roles](https://onelogin.service-now.com/support?id=kb_article&sys_id=ea03f767db889c54d5505eea4b961950&kb_category=fdf52dfcdbd45340d5505eea4b96192b).
    
    Följande exempel visar rollen ”försäljning” som vi kommer att använda som grupp i Tableau Cloud senare.
    
    ![Mappningsvillkor per användare.](/tableau/current/sv-se/online/sv-se/Img/scim-onelogin-role-example.png)
2. På sidan Program tilldelar du rollen åtkomst till Tableau Cloud\-programmet. Detta bör provisionera de associerade användarna till programmet automatiskt.
3. På sidan Användare kan du lägga till användare till en roll manuellt genom att ange dennes för- och efternamn, eller lägga till en mappning för att automatiskt lägga till användare till en roll baserat på specifika attribut – som till exempel dennes Active Directory-grupp.
    
    ![Mappningsvillkor per roll och avdelning.](/tableau/current/sv-se/online/sv-se/Img/scim-onelogin-mapping-example.png)
4. När du har lagt till användare till roller rekommenderar vi att du skapar regler i programmet för att tilldela lämplig Tableau Cloud\-platsroll baserad på OneLogin-rollen. Mer information finns i OneLogin-artikeln [Configure Apps](https://onelogin.service-now.com/support?id=kb_article&sys_id=9a6708241b7b38106a0b40c8cc4bcb4f&kb_category=e9866930db185340d5505eea4b9619b7).
    
    I bilden nedan kommer användare med rollen ”Försäljning” att tilldelas platsrollen Creator i Tableau Cloud. På samma sätt kommer användare med rollen ”Marknadsföring” att tilldelas platsrollen Viewer.
    
    ![SSO-regelinställningar för Tableau Cloud.](/tableau/current/sv-se/online/sv-se/Img/scim-onelogin-rules-example.png)

### Lägga till användare till en befintlig Tableau Cloud\-grupp

Importera Tableau Cloud\-grupper till OneLogin och ange vilka grupper som ska vara markerade som standard i dialogrutan för användarprovisionering.

1. Klicka på Groups (Grupper) på sidan Parameters (Parametrar) och markera kryssrutan Include in User Provisioning (Ta med i användaretablering).
2. Gå till sidan Provisioning (Provisionering) och klicka på Refresh (Uppdatera) i avsnittet Entitlements (Berättiganden).
    
    Då importeras grupperna från Tableau Cloud.
3. Gå tillbaka till sidan Parameters (Parametrar) och välj de grupper som ska visas som förvalda värden i dialogrutan för användaretablering.
    
    ![Ett formulär för redigering av fältgrupper.](/tableau/current/sv-se/online/sv-se/Img/scim-onelogin-group-provision.png)
4. Om du vill ändra gruppmedlemskap går du till sidan Users (Användare), väljer en användare och ändrar de tillgängliga och valda värdena i avsnittet Groups (Grupper).

Du kan också skapa mappningar som automatiskt lägger till användare i grupper, baserat på de villkor som du anger. Mer information finns i OneLogin-artikeln [Mappings](https://onelogin.service-now.com/support?id=kb_article&sys_id=95f649acdb285890d5505eea4b961904 "Artikeln öppnas i OneLogins hjälpcenter på en ny flik i webbläsaren.").

### Skapa grupper i Tableau Cloud från OneLogin

Använd följande steg för att skapa Tableau Cloud-grupper baserat på attribut i OneLogin-mappningar. Skapa till exempel en grupp i Tableau Cloud baserad på användarroller.

1. Gå till Applications (Program), välj Tableau Cloud-programmet och sedan Rules (Regler).
2. På sidan Rules klickar du på Add Rule (Lägg till regel) för att öppna fönstret för redigeringsmappning.
3. Under Actions (Åtgärder) väljer du Set groups (Ställ in grupper) från rullgardinsmenyn och väljer sedan Map from OneLogin (Mappa från OneLogin).
    
    Villkorsfältet med värde som matchar använder reguljära uttryck. Om du vill skapa en grupp i Tableau Cloud som matchar rollnamnet i OneLogin skriver du `.*` i textfältet.
    
    ![Ett formulär för redigering av mappningen av ett program.](/tableau/current/sv-se/online/sv-se/Img/scim-onelogin-editmapping.png)

### Tilldela Tableau-platsroller

Som standard tilldelas användare platsrollen Viewer, som är associerad med en **Viewer**\-licens.

Oavsett vilken metod du använder i OneLogin för att tilldela platsroller kommer du förr eller senare att behöva ange platsrollen i en textruta. Du kan se vilka värden som är tillåtna i [Giltiga värden för Tableau-platsroller](#site-role-values-onelogin-provision) nedan.

Här är några exempel på hur du kan tilldela platsroller

För enskilda användare:

1. På sidan Users (Användare) väljer du användaren och navigerar sedan till fliken Applications (Program). Välj motsvarande Tableau Cloud\-program.
2. I användarinställningarna skriver du platsrollen namn i textrutan Site Roll (Platsroll).

För flera användare:

1. Klicka på Site Role (Platsroll) på sidan Parameters (Parametrar) och välj något av alternativen för att tilldela attributet för platsroller vid Value (Värde).
    
    Exempel:
    
    - Om alla användare har samma platsroll väljer du Macro (Makro) och anger namnet på platsrollen.
    - Om OneLogin-användarkatalogen innehåller platsrollen väljer du motsvarande attribut.
2. På sidan Rules (Regler) skapar du en regel som mappar en roll till en viss roll i Tableau Cloud.

Klicka på Spara när du har tilldelat platsrollen.

### Giltiga värden för Tableau-platsroller

Vilka värden som du kan ange för platsroller på sidan Provisioning (Etablering) på OneLogin-portalen baseras på rollerna för aktuella eller äldre licenser.

- För **aktuella licenser** finns följande värden för platsroller:
    
    Creator, Explorer, ExplorerCanPublish, ReadOnly, ServerAdministrator, SiteAdministratorExplorer, SiteAdministratorCreator, Unlicensed och Viewer.
- Platsrollerna för **äldre licenstyper (före v2018.1)** är:
    
    Interactor, Publisher, ServerAdministrator, SiteAdministrator, Unlicensed, UnlicensedWithPublish, Viewer och ViewerWithPublish

Information om vad som händer om du ändrar användarattribut, och hur du återställer attributen för enskilda användare som du angett manuellt, finns i OneLogin-artikeln [Provisioning Attributes: the Effect of Defaults, Rules, and Manual Entry](https://onelogin.service-now.com/support?id=kb_article&sys_id=6ea91d03db109700d5505eea4b96199a "OneLogin-hjälpartikeln öppnas på en ny flik i webbläsaren").

## Kommentarer om och begränsningar för SCIM-stöd med OneLogin

- Du måste lägga till en separat Tableau Cloud\-app för varje plats som du vill hantera med SCIM.
- När en befintlig användare avregistreras eller tas bort från Tableau Cloud-applikationen i OneLogin, tilldelas användaren platsrollen Unlicensed i Tableau Cloud om användaren äger innehållsresurser. Om användaren äger innehåll måste du först tilldela äganderätten till dessa resurser innan du manuellt kan ta bort användaren i Tableau Cloud.
- Använd inte SCIM med [Bevilja licens vid inloggning](https://help.tableau.com/current/online/sv-se/grant_role.htm) eftersom det kan resultera i att platsroller för användare eller grupper etableras på fel sätt.