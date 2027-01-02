---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15bbc3493dc9fa45bd22f650692c27b76d2d35871bce54080685caf81cc06b31
title: Logga in på Tableau Server eller Online
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/sign_in_server.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/sign_in_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9830bc8ad1f78bd9e8f928190395152ef0dfd026cc729e7641f12b21de33a9d5
description: Sign in to Tableau Server or Tableau Cloud from Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Logga in på Tableau Server eller Tableau Cloud från Tableau Desktop

Du måste logga in för att komma åt innehåll i Tableau Server eller Tableau Cloud.

**Obs!** Du kan inte använda Tableau Desktop Free Edition för att logga in på Tableau Server eller Tableau Cloud.Mer information om Free Edition finns i [Funktionsjämförelse för Tableau Desktop Public Edition, Free Edition och Professional Edition](https://help.tableau.com/current/pro/desktop/sv-se/desktop_comparison.htm "Länk till hjälpavsnitt om Desktop-utgåvor").

## Logga in från Tableau Desktop

> [!TIP]
> 
> **Tips**: Menyn **Server** avser både Tableau Cloud och Tableau Server.

### Logga in på Tableau Cloud från Tableau Desktop

1. Välj **Server** > **Logga in** i Tableau Desktop.Klicka på **Tableau Cloud** i nedre vänstra hörnet.
    
    ![Fönstret Tableau Server-inloggning med fält för serveradress, användarnamn och lösenord.Listrutemenyn Snabbanslutning är öppen och serveradressen är markerad.](/tableau/current/sv-se/pro/desktop/sv-se/Img/online_quickconnect.png)
2. Om platsen har konfigurerats att använda Tableau-autentisering anger du ditt användarnamn (din e-postadress) och ditt lösenord för Tableau Cloud och klickar sedan på Logga in.
    
    Om flerfaktorsautentisering är aktiverat med Tableau-autentisering uppmanas du att verifiera din identitet med hjälp av den verifiering du valde under MFA-registreringsprocessen.När du har verifierat din identitet omdirigeras du till din plats.
    
    **Obs!** 
    
    - Om du loggar in på Tableau Cloud eller registrerar dig för flerfaktorsautentisering för första gången, se [Registrera för flerfaktorsautentisering](https://help.tableau.com/current/online/sv-se/to_signin.htm#mfa_register_user).
    - Du måste köra Tableau Desktop 2021.1 eller senare för att använda MFA med Tableau-autentisering.
    - Du kan inte logga in på Tableau Cloud Manager (TCM) från Tableau Desktop.
3. Om du har åtkomst till flera platser väljer du den du vill använda.
    
    ![En Tableau Cloud-inloggningssida med ett användarnamn, en listrutemeny för val av plats och knappen Logga in.](/tableau/current/sv-se/pro/desktop/sv-se/Img/online_signin.png)

### Logga in på Tableau Server från Tableau Desktop

1. Välj Server > Logga in i Tableau Desktop.Ange namn eller adress för din Tableau Server och klicka sedan på Anslut.
    
    ![Fönstret Tableau Server-inloggning med ett serveradressfält, knappen Anslut och knappen Avbryt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/desktopserversignin.png)
2. Gör något av följande som beror på om Tableau Server är konfigurerad för [identitetspooler](https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm):
    
    - Ange användarnamn och lösenord och klicka sedan på Logga in.Om du har åtkomst till flera platser väljer du den du vill använda.Du kan även ange namnet på platsen och söka efter den.
        
        ![Tableau-inloggningsskärmen med fält för användarnamn och lösenord.](/tableau/current/sv-se/pro/desktop/sv-se/Img/idpools_no_landing_page.png)
    - Öppna landningssidan för Tableau Server och välj det inloggningsalternativ som gäller. Ange sedan användarnamn och lösenord och klicka på Logga in.
        
        ![Landningssidan för Tableau-inloggning med separata alternativ för huvudentreprenörer och konsulter att logga in.](/tableau/current/sv-se/pro/desktop/sv-se/Img/idpools_landing_page.png)

## Hålla Tableau Desktop automatiskt anslutet till Tableau Cloud eller Tableau Server

När du ansluter till Tableau Cloud eller Tableau Server håller Tableau Desktop dig inloggad från session till session om du inte loggar ut.Nästa gång du startar Tableau Desktop loggas du automatiskt in på din senaste anslutning.Du kan enkelt byta till andra tillgängliga server- och platsanslutningar.

Du kan se servern och platsen du är inloggad på och vem du är inloggad som på två platser:

- Menyn **Server** visar servern och platsen som du är inloggad på.Logga ut (användarnamn) visar vem du är inloggad som.
    
    ![En Tableau Server-meny med alternativ för att öppna en arbetsbok, publicera data, logga ut och mer.Menyn visar även användarens aktuella inloggningsstatus.](/tableau/current/sv-se/pro/desktop/sv-se/Img/qs_connecteddesktop_2.png)
- Denna information finns även i statusfältet.För muspekaren över användarnamnet om du vill se aktuell server och plats.

### Byt servrar, byt platser

Om du vill byta servrar, i menyn Server klickar du på Logga in på en annan server och sedan anger du servernamnet och dina inloggningsuppgifter.

Om du har tillgång till flera platser klickar du på menyn Server och sedan på Logga in på en annan plats.Det här alternativet finns endast tillgängligt för Tableau Server\-platser.

![Ett fönster som visar en användare som är inloggad på en Tableau-server och erbjuder alternativen att logga in på en annan server eller logga ut.](/tableau/current/sv-se/pro/desktop/sv-se/Img/qs_connecteddesktop_3.png)

### Logga ut eller rensa alla sparade anslutningar

När du loggar in på en server och plats lagrar Tableau Desktop dina inloggningsuppgifter i en säker token som kommer ihåg din anslutning.När denna token är på plats kan du komma åt servern direkt, utan att behöva logga in.

Klicka på Server > Logga ut för att rensa inloggningsuppgifterna för den aktuella anslutningen.Om du vill ta bort alla befintliga serveranslutningar klickar du på Hjälp > Inställningar och prestanda > Rensa sparade serverinloggningar.

![En meny som visar alternativ för att rensa sparade serverinloggningar och inaktivera automatiska produktuppdateringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/qs_connecteddesktop_4.png)

Om du aldrig vill att serverinloggningar ska sparas kan en Tableau Server-administratör ändra serverinställningarna för att inte tillåta anslutna klienter.Tänk på att denna inställning även påverkar andra Tableau-klienter som Tableau Mobile.Mer information finns i [Autentisering för anslutna enheter](https://help.tableau.com/current/server/sv-se/help.htm#devices_connected_credentials.htm) i Tableau Server-hjälpen.

### Felsökning

#### Felet Serverns certifikat är inte betrott

Följande fel kan uppstå när du loggar in i Tableau Cloud från Tableau Desktop med inloggningsuppgifter för Tableau (TableauID):

”_Serverns certifikat är inte betrott.”_

Felet kan uppstå när det lokala nätverket inte har konfigurerats för att tillåta åtkomst till de nödvändiga Tableau Cloud-domänerna.Lös problemet genom att be platsadministratören konfigurera nätverket för att tillåta de domäner som krävs för webbläsaråtkomst till Tableau Cloud.En fullständig lista över de nödvändiga domänerna finns i [Nödvändiga adresser, proxyer och portar](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_proxy.htm) i driftsättningsguiden för Tableau Desktop och Tableau Prep.

## Byt användarkonto från Tableau Desktop (endast Kerberos-autentisering)

Om din organisation använder Tableau Desktop med Kerberos-autentisering och den inte lyckas blir du uppmanad att ange ett användarnamn och lösenord.Slutför följande steg för att logga in som en annan användare i testsyfte:

1. På servermenyn väljer du Byt användare.
    
    ![En Tableau Server-meny med alternativet Byt användare markerat.](/tableau/current/sv-se/pro/desktop/sv-se/Img/examples_tableauserver5.png)
2. Ange det nya användarnamnet och lösenordet i dialogrutan Logga in på Tableau Server.

Om du vill logga in med dina vanliga inloggningsuppgifter senare väljer du Server > **Byt till Själv**.

![En Tableau Server-meny med alternativet Byt till själv markerat.](/tableau/current/sv-se/pro/desktop/sv-se/Img/examples_tableauserver4.png)

## Logga in direkt i Tableau Cloud eller Tableau Server

Hur du kommer åt en Tableau Cloud- eller Tableau Server-plats från en webbläsare kan variera beroende på organisationens konfiguration.Du kan behöva gå till URL:en för platsen eller servern (till exempel online.tableau.com eller https://mintableauserver) eller så kan du ha en tjänst för enkel inloggning.

### Logga in med ett annat användarkonto i en webbläsare

Om du är inloggad på fel konto kan du byta till ett annat.

1. Klicka på Logga ut i användarmenyn längst upp till höger på sidan.
    
    ![Utloggningsalternativ](/tableau/current/sv-se/pro/desktop/sv-se/Img/useracct_menus.png)
    
    **Obs!** Om du inte ser ett kommando för Logga ut på Tableau Server-användarmenyn måste du använda utloggningsgränssnittet som tillhandahålls av organisationens externa identitetsprovider (IdP).Kontakta administratören om du vill ha mer information.
2. Ange användarnamn och lösenord och klicka sedan på Logga in
    
    ![Tableau-inloggningsskärmen.](/tableau/current/sv-se/pro/desktop/sv-se/Img/sign_in.png)

### Logga in på en specifik plats i en webbläsare (endast Tableau Server)

Om du är medlem på flera platser uppmanas du att välja en när du loggar in på servern.Klicka antingen på ett synligt platsnamn eller sök efter ett namn som du väljer från en lista med matchande platser.

![Tableau-platssökning.](/tableau/current/sv-se/pro/desktop/sv-se/Img/site_login_1.png)

Namnet på den aktuella platsen visas på platsväljaren.

![Platsnamnet visas i platsmenyn](/tableau/current/sv-se/pro/desktop/sv-se/Img/site_menu_user_ex.png)