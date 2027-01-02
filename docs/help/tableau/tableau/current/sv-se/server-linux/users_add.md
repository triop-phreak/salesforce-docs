---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6e3524e0acad5d9eb491a906e13af50418a65cefdbbe7125edd9efd02c34155
title: Lägga till användare på Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/users_add.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/users_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16634faa52bd61440fde826873bd2f724e47aa1fb19a97530922abbc3fb03432
description: Add users to Tableau Server one at a time or in batches.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till användare på Tableau Server

Du kan lägga till användare på Tableau Server, antingen en i taget eller flera på en gång. Du kan lägga till dem på servern som olicensierade användare och sedan lägga till dem på platser och tilldela platsroller i samband med att du introducerar dem till Tableau Server. Eller så kan du lägga till användare på platser och ange deras platsroller på samma gång. De är då redo att logga in.

## Innan du börjar

- Om din Tableau Server är konfigurerad med ett externt Active Directory-identitetsregister ska du läsa igenom [Användarhantering i driftsättningar med externa identitetsregister](https://help.tableau.com/current/server-linux/sv-se/users_manage_ad.htm) för att förstå hur flera domäner, domännamngivning, NetBIOS och Active Directory-användarnamnsformat påverkar Tableau-användarhanteringen.
    
    **Obs!** Tableau Server konfigurerad med LDAP-identitetsregister motsvarar Active Directory när det gäller synkronisering av användare och grupper. Funktioner för Active Directory-synkronisering i Tableau Server fungerar smidigt med korrekt konfigurerade LDAP-lösningar.
- Kontrollera att du har tillräckligt med användarlicenser och rolllicenser för din användarbas. Om du försöker lägga till en användare till en platsroll som du inte har en licens för så visas ett felmeddelande.
- För att lägga till användarlicenser till din Tableau Server-driftsättning besöker du [Tableau-kundportalen](http://customer.tableausoftware.com/) för att köpa licenser och motsvarande produktnyckel/-nycklar. När du har köpt licenser ska du läsa [Lägg till kapacitet i Tableau Server](https://help.tableau.com/current/server-linux/sv-se/capacity_add.htm) för att uppdatera servern med den nya nyckeln/de nya nycklarna.
- Stegen i det här ämnet beskriver hur du lägger till en enskild användare och tilldelar användaren en platsroll. Läs [Importera användare](https://help.tableau.com/current/server-linux/sv-se/users_import.htm) för information om hur du lägger till flera användare.

## Lägga till användare på servernivå jämfört med platsnivå

I en miljö med bara en plats kan serveradministratörer lägga till användare på sidan Användare.

![Ett alternativ för att lägga till användare i Tableau Cloud.](/tableau/current/sv-se/server-linux/sv-se/Img/sites_add_user_ss_list.png)

När du har lagt till en plats på Tableau Server blir det en server för flera platser med en sida med Serveranvändare (alla serveranvändare från alla platser visas här) och en sida med Platsanvändare. Endast serveradministratörer kan komma åt sidan Serveranvändare och både serveradministratörer och serveradministratörer kan komma åt sidan Platsanvändare.

![Platsanvändare i Tableau Cloud.](/tableau/current/sv-se/server-linux/sv-se/Img/sites_add_user_siteusers.png)

Sidan Serveranvändare är den enda plats där du kan tilldela användare till flera platser, ta bort användare från servern och återställa användarlösenord om servern använder lokal autentisering.

![En lista över Tableau Server-användare, med alternativet att lägga till användare.](/tableau/current/sv-se/server-linux/sv-se/Img/sites_addusers1.png)

## Lägga till en användare på servern

När du lägger till en användare ändras arbetsflödet beroende på om minst en [identitetspool](https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm) har konfigurerats för Tableau Server.

### Inga identitetspooler har konfigurerats

Om inga identitetspooler har konfigurerats, dvs. om Tableau Server bara använder den användarprovisionering och -autentisering som konfigurerats med Tableau Server (kallas även initial pool (TSM-konfigurerad)), så följer du stegen som beskrivs nedan för att lägga till en användare.

1. Välj Hantera alla platser > Användare på platsmenyn och klicka sedan på Lägg till användare.
    
    Om du vill lägga till en användare på en plats väljer du platsen och går till sidan Användare.
    
    ![Ett alternativ för att lägga till användare i Tableau Server.](/tableau/current/sv-se/server-linux/sv-se/Img/sites_adduser_srv.png)
2. Gör något av följande:
    
    - Om servern är konfigurerad för **lokal autentisering** klickar du på Ny användare och anger ett användarnamn. Med lokal autentisering är det bästa sättet att undvika kollisioner mellan användarnamn att ange en e-postadress för användarnamnet. Till exempel _j.johansson@företag.se_ istället för _j.johansson_.
        
        Användarnamn är inte skiftlägeskänsliga. Bland tecken som inte tillåts i användarnamn ingår semikolon (;) och kolon (,).
    - Om servern är konfigurerad för **Active Directory-autentisering** klickar du på Active Directory-användare. Om du lägger till en användare från samma Active Directory-domän som Tableau Server körs på antas serverdomänen och du kan ange AD-användarnamnet utan domänen.
        
        **Obs!** Ange inte användarens fullständiga namn. Detta kan orsaka fel under importeringsprocessen.
3. Om servern använder lokal autentisering ska du ange följande:
    
    - Visningsnamn – ange ett visningsnamn för användaren (t.ex. _Johan Johansson_).
    - Lösenord – ange ett lösenord för användaren.
    - Bekräfta lösenord – skriv lösenordet på nytt.
    - E-post – detta är valfritt och kan läggas till senare i användarprofilinställningarna.
    - Utvalda användare är serveradministratörer: Ange om användaren ska vara serveradministratör.
    - Namn (platsmedlemskap)/platsroll: Om användaren inte är en serveradministratör kan du tilldela en användare till noll eller fler platser, tillsammans med en platsroll för varje plats. Du behöver inte välja platsmedlemskap och platsroll vid det här tillfället. Om du inte anger platsmedlemskap och platsroll för en ny serveranvändare läggs användaren endast till som serveranvändare med en platsroll som Olicensierad. Mer information finns i [Ställa in användarnas platsroller](https://help.tableau.com/current/server-linux/sv-se/users_site_roles.htm).
4. Klicka på Skapa.
    
    ![Ett formulär för att lägga till en ny användare i Tableau Server.](/tableau/current/sv-se/server-linux/sv-se/Img/sites_adduser_srv2.png)

### En eller flera identitetspooler har konfigurerats

När du lägger till en användare och en eller flera identitetspooler har konfigurerats, måste du först välja en identitetspool eller den initiala poolen (TSM-konfigurerad), som är den användarprovisionering och -autentiseringen som konfigurerats i TSM för Tableau Server.

1. Välj Hantera alla platser > Användare på platsmenyn och klicka sedan på Lägg till användare > Skapa ny användare.
    
    Om du vill lägga till en användare på en plats väljer du platsen och går till sidan Användare.
    
    ![Ett alternativ för att lägga till användare i Tableau Server.](/tableau/current/sv-se/server-linux/sv-se/Img/sites_adduser_srv_create_new_user.png)
2. I dialogrutan Lägg till nya användare väljer du den identitetspool i vilken du vill lägga till användaren.
    
    ![Lägg till nya användare från en initial pool.](/tableau/current/sv-se/server-linux/sv-se/Img/sites_adduser_idpool_select.png)
3. Gör något av följande:
    
    - Om den identitetspool du valde i steg 2 har konfigurerats för ett LOKALT identitetsregister och LOKAL autentisering:
        
        1. Ange ett användarnamn i textrutan Användarnamn i dialogrutan Ny användare. Med lokal autentisering är det bästa sättet att undvika kollisioner mellan användarnamn att ange en e-postadress för användarnamnet. Till exempel _j.johansson@företag.se_ istället för _j.johansson_.
            
            Användarnamn är inte skiftlägeskänsliga. Bland tecken som inte tillåts i användarnamn ingår semikolon (;) och kolon (,).
            
            ![Dialogrutan Lägg till ny användare.](/tableau/current/sv-se/server-linux/sv-se/Img/sites_adduser_idpool_local_newuser.png)
        2. Ange följande uppgifter:
            
            - Visningsnamn – ange ett visningsnamn för användaren (t.ex. _Johan Johansson_).
            - Lösenord – ange ett lösenord för användaren.
            - Bekräfta lösenord – skriv lösenordet på nytt.
            - E-post (valfritt) – detta är valfritt och kan läggas till senare i inställningarna för användarprofilen.
            - Utvalda användare är serveradministratörer: Ange om användaren ska vara serveradministratör.
            - Platsroll: Om användaren inte är serveradministratör kan du tilldela en platsroll. Du måste inte välja platsroll vid det här tillfället. Om du inte anger någon platsroll för en ny användare läggs användaren till enbart som serveranvändare med platsrollen Olicensierad. Mer information finns i [Ställa in användarnas platsroller](https://help.tableau.com/current/server-linux/sv-se/users_site_roles.htm).
        3. Klicka på Skapa användare när du är klar.
    - Om den identitetspool du valde i steg 2 har konfigurerats för ett LOKALT identitetsregister med OIDC\-autentisering:
        
        1. Ange ett användarnamn i textrutan Användarnamn i dialogrutan Ny användare. Med lokal autentisering är det bästa sättet att undvika kollisioner mellan användarnamn att ange en e-postadress för användarnamnet. Till exempel _j.johansson@företag.se_ istället för _j.johansson_.
            
            Användarnamn är inte skiftlägeskänsliga. Bland tecken som inte tillåts i användarnamn ingår semikolon (;) och kolon (,).
            
            ![Dialogrutan Lägg till ny användare.](/tableau/current/sv-se/server-linux/sv-se/Img/sites_adduser_idpool_local_newuser_ad.png)
        2. Ange följande uppgifter:
            
            - Visningsnamn – ange ett visningsnamn för användaren (t.ex. _Johan Johansson_).
            - Lösenord – ange ett lösenord för användaren.
            - Identifierare (valfritt) – ange den identifierare du vill koppla till användaren. Identifierare används för identitetsmatchning. Se [Användarnamn och identifierare i Tableau](https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm#usernames_identifiers) för mer information.
            - E-post (valfritt) – detta är valfritt och kan läggas till senare i inställningarna för användarprofilen.
            - Plats och Platsroll – om användaren inte är serveradministratör kan du tilldela användaren till noll eller fler platser, tillsammans med en platsroll för varje plats. Du behöver inte välja platsmedlemskap och platsroll vid det här tillfället. Om du inte anger platsmedlemskap och platsroll för en ny serveranvändare läggs användaren endast till som serveranvändare med en platsroll som Olicensierad. Mer information finns i [Ställa in användarnas platsroller](https://help.tableau.com/current/server-linux/sv-se/users_site_roles.htm).
            - Gör utvalda användare till serveradministratörer – ange om användaren ska vara serveradministratör.
        3. Klicka på Skapa användare när du är klar.
    - Om den identitetspool du valde i steg 2 har konfigurerats för ACTIVE\_DIRECTORY\- eller LDAP\-identitetsregister:
        
        1. Ange AD- eller LDAP-användarnamnet utan domänen. I det här arbetsflödet lägger du till en användare från samma Active Directory-domän som Tableau Server konfigurerades med i TSM under konfigurationen av Tableau Server. Därför kommer serverdomänen att antas, och du kan skriva AD- eller LDAP-användarnamnet utan domänen.
            
            **Obs!** Ange inte användarens fullständiga namn. Detta kan orsaka fel under importeringsprocessen.
            
            ![Importera användare från Active Directory.](/tableau/current/sv-se/server-linux/sv-se/Img/sites_adduser_idpool_ad.png)
        2. Klicka på Importera användare när du är klar.