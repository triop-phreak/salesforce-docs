---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 854da80dd6b2b7379000d41e427807b4c94fc59e4e87bdebfdf4b3d038f341f6
title: Hantera kontoinställningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/useracct.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1903a15ab83200fc819bd491588e976c8bde227a834ffb37eff6e11e53f9390
description: Manage your Tableau Cloud or Tableau Server account settings, credentials, and personal access tokens.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera kontoinställningar

På sidan Kontoinställningar i Tableau Server och Tableau Cloud kan du hantera dina inloggningsuppgifter, e-postinställningar och alternativ för användargränssnitt på samma plats.

## Gå till sidan Kontoinställningar

Klicka på din profilbild eller dina initialer högst upp på sidan och välj sedan **Mina kontoinställningar**.

![En listrutemeny med alternativet Mina kontoinställningar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/useracct_menus_acct.png)

### Profilbild

Om du vill ändra din profilbild klickar du på den aktuella bilden eller initialerna på sidan för kontoinställningar.

![En listrutemeny med alternativet Mina kontoinställningar](/tableau/current/sv-se/pro/desktop/sv-se/Img/useracct_profile_image.png)

### Konto

Under Konto kan du granska det användarnamn du använder för att logga in i Tableau Server eller Tableau Cloud.

I Tableau Server, bredvid E-post, kan du ange en e-postadress som du vill få meddelanden om.

I Tableau Cloud, bredvid E-postadress, kan du ange en e-postadress som skiljer sig från ditt användarnamn.Du kan bara utföra den här åtgärden om du är platsadministratör och ändrar din egen e-postadress.E-postadressen används endast i meddelandesyfte och inte för inloggning.

## Hantera verifieringsmetoder för flerfaktorsautentisering

När [Tableau-inloggning med flerfaktorsautentisering](https://help.tableau.com/current/online/sv-se/to_signin.htm#mfa_register_user) har aktiverats och du har registrerat din verifieringsmetod använder du dina Tableau-inloggningsuppgifter och din verifieringsmetod varje gång du loggar in på Tableau Cloud.

Om du vill lägga till eller ta bort verifieringsmetoder kan du klicka på länken Hantera mina verifieringsmetoder för att göra följande:

- Lägga till ytterligare verifieringsmetoder för säkerhetskopiering
- Ta bort befintliga verifieringsmetoder om du inte längre behöver dem

Mer information finns i [Hantera verifieringsmetoder](https://help.tableau.com/current/online/sv-se/to_signin.htm#mfa_manage_methods) i Tableau Cloud-hjälpen.

## Hantera dina inloggningsuppgifter och lösenord

När du öppnar en arbetsbok eller datakälla som har en liveanslutning till data och kräver att du loggar in erbjuder Tableau att spara ditt lösenord åt dig.Om du accepterar sparas dina inloggningsuppgifter i en cookie eller en åtkomsttoken beroende på datatyp.Du kan ta bort inloggningsuppgifterna om du inte längre använder dina data eller om du har överskridit det maximala antalet sparade inloggningsuppgifter och vill göra plats för nya.

Gör något av följande under Sparade inloggningsuppgifter:

- Välj länken Ta bort bredvid en enskild åtkomsttoken.
- Välj **Rensa alla sparade inloggningsuppgifter**.

När du rensar alla inloggningsuppgifter tas följande objekt bort från ditt användarkonto:

- Lösenord som du använt för att komma åt publicerade datakällor eller arbetsböcker som ansluter till dem.
- Åtkomsttoken för OAuth-dataanslutningar, till exempel till Google- eller Salesforce.com-data.
    
    **Varning:** Att ta bort en åtkomsttoken är som att ”byta lås”.Om en token lagras med arbetsböcker eller datakällor som du publicerat så tar du också bort åtkomst till data från de här arbetsböckerna och datakällorna om du tar bort denna token. Om aktuell token är inbäddad i en extraktanslutning och extraktet uppdateras enligt ett schema kan uppdateringarna inte slutföras förrän du bäddar in de nya inloggningsuppgifterna eller en ny åtkomsttoken i anslutningen.

## Skapa och hantera personliga åtkomsttoken

Skapa personliga åtkomsttoken för att autentisera automatiserade uppgifter med Tableaus REST API.Vi rekommenderar att en token skapas för varje automatiseringsuppgift som kräver autentisering.Att skapa personliga åtkomsttokens för detta ändamål förenklar hanteringen av många automatiserade uppgifter om en specifik uppgift behöver tas bort.Du kan helt enkelt återkalla den personliga åtkomsttoken som är associerad med en uppgift för att ta bort den omedelbart.

**Obs!** Om flerfaktorsautentisering är aktiverat med Tableau-autentisering krävs personliga åtkomsttoken.En personlig åtkomsttoken måste användas istället för användarnamn och lösenord för att göra en Tableau REST API-inloggningsbegäran till Tableau Cloud.Se [Tableau-inloggning med flerfaktorsautentisering](https://help.tableau.com/current/online/sv-se/to_signin.htm#mfa_register_user) i Tableau Cloud-hjälpen för mer information.

### Skapa en personlig åtkomsttoken

Den här proceduren kräver att du kopierar en hemlighet till en fil.Den här hemligheten är strängen som du ska inkludera i automatiseringsskript och kommer att användas för att autentisera till Tableau Cloud eller Tableau Server.Bevara den här hemligheten som om den är ett lösenord: skydda den och dela den inte med andra.

1. Gå till Personliga åtkomsttokens och ange ett beskrivande namn för token i fältet Tokennamn och klicka sedan på Skapa token.
2. Öppna dialogrutan Personlig åtkomsttoken och klicka på knappen Kopiera hemlighet.
    
    ![En dialogruta som visar din hemliga personliga åtkomsttoken.](/tableau/current/sv-se/pro/desktop/sv-se/Img/pats_secret.png)
3. Klistra in hemligheten i en fil och spara den på en säker plats.
4. Klicka på knappen Stäng när du är klar.

**Obs!** Om du använder Tableau Server kan du ha upp till 10 personliga åtkomsttoken som standard.Om du använder Tableau Cloud kan du ha upp till 104 personliga åtkomsttoken.

### Kontrollera när en personlig åtkomsttoken löper ut

När personliga åtkomsttoken i Tableau Cloud löper ut beror på deras platsinställningar.Standardtidsperioden för personliga åtkomsttokens som skapas i Tableau Server är ett år.

1. Ange namnet på olika personliga åtkomsttokens under Personliga åtkomsttokens.
2. Granska utgångsdatumet bredvid namnet på en personlig åtkomsttoken.

**Obs!** När personliga åtkomsttokens löper ut tas de bort från sidan Mina kontoinställningar.

### Återkalla en personlig åtkomsttoken

1. Under Personliga åtkomsttoken letar du upp det tokennamn som du vill återkalla.
2. Klicka på knappen Återkalla token (i Tableau Cloud) eller Återkalla (i Tableau Server) bredvid namnet på token.
3. Öppna dialogrutan Ta bort och klicka på knappen Ta bort för att återkalla en personlig åtkomsttoken.

## Ta bort anslutna klienter

Första gången du loggar in på Tableau Server eller Tableau Cloud från en Tableau-_ansluten klient_, såsom Tableau Desktop eller Tableau Mobile, lagras en säker uppdateringstoken på kontot.Denna uppdateringstoken låter dig få åtkomst till sidan från den anslutna klienten, utan att behöva logga in varje gång.

Du kan ta bort en ansluten klient (uppdateringstoken) om den inte längre används eller för att lägga till en ny klient men ett felmeddelande visas som indikerar att du redan har nått maximalt antal anslutna klienter.När du har tagit bort en ansluten klient från ditt konto måste du ange dina inloggningsuppgifter nästa gång du öppnar Tableau Server eller Tableau Cloud från den klienten.

- Öppna avsnittet Anslutna klienter och klicka på Ta bort bredvid klienten som ska tas bort.

## Ändra meddelandeinställningar

Meddelanden låter dig veta när något händer med innehåll som du äger, som delas med dig eller som du är @omnämnd på.

I avsnittet Meddelanden kan du välja vilka typer av meddelanden du vill ta emot.Du kan få aviseringar i form av e-postmeddelanden på Tableau-platsen eller på din Slack-arbetsyta om administratören har anslutit din plats till Slack.Vilka typer av meddelanden du får, till exempel datavarningar, omnämnanden i kommentarer och delning, beror på dina plats- och serverinställningar.

När du aktiverar På Tableau kan du se meddelanden genom att klicka på klockikonen i det övre högra hörnet i din webbläsare och du kan uppdatera dina inställningar genom att klicka på kugghjulsikonen.

![Mitt konto-meddelanden](/tableau/current/sv-se/pro/desktop/sv-se/Img/useracct_menu_notifications_23_1.png)

**Obs!** Återskapa dina aviseringsinställningar vid uppgradering från 2020.4 eller tidigare till 2021.1 eller senare.Äldre meddelandeinställningar flyttas inte automatiskt till meddelandeinställningarna.

## Ändra prenumerationsinställningar

1. Under **Tidszon för prenumeration** väljer du tidszonen för de scheman du skapar.
2. Om du vill ändra prenumerationer klickar du på **Prenumerationer** högst upp på sidan och väljer sedan en arbetsbok eller vy.
3. På listrutemenyn Åtgärder väljer du **Ändra schema**, **Ändra ämne**, **Ändra tomt visningsläge** eller **Säg upp prenumerationen**.
    
    (Med alternativet tom vy skickas e-post för prenumerationer endast när det finns data i en vy.Det är ett bra val för högprioriterade aviseringar.)

## Aktivera eller inaktivera dataaviseringar

Välj att aktivera eller inaktivera e-postmeddelanden för varningar som uppstår på din plats, på grund av upprepade fel.

## Aktivera eller inaktivera Meddelande om Datahanteringsfunktioner

(Endast Tableau Cloud) Välj att dölja eller visa meddelandet om Data Management\-funktioner.Om Data Management\-licensen inte har köpts visas information om de tillgängliga funktionerna när du är inloggad på Tableau Cloud.

![Meddelande om Datahantering](/tableau/current/sv-se/pro/desktop/sv-se/Img/useracct_DM.png)

## Ändra din startsida

Om du vill ändra startsidan som visas när du loggar in navigerar du till önskad sida, klickar på ditt namn uppe till höger på sidan och klickar sedan på **Gör detta till min startsida**.Uppdateringar av din startsida träder i kraft nästa gång sidan läses in helt eller efter att du loggat ut och sedan loggar in igen.

![Användarkontomeny](/tableau/current/sv-se/pro/desktop/sv-se/Img/useracct_menus_startpage.png)

Om du vill återställa standardstartsidan klickar du på ditt användarnamn och klickar sedan på Mina kontoinställningar.Klicka på **Återställ till standard** i avsnittet startsida.(URL:en till din nuvarande startsida visas också här. Klicka på länken för att gå till sidan.)

![Instruktioner om hur du ändrar startsidan.Knappen Återställ till standard ....](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_startpage.png)

## Ändra språk och språkzon

Språkinställningen avgör vilket språk du ser för användargränssnittalternativ.Språkzon påverkar vyer, till exempel hur siffror formateras eller vilken valuta som används.

Ändra Språk och Språkzon och klicka sedan på Spara ändringar.Språket och språkzonen uppdateras direkt.

![Ett formulär med fält för språk och språkzon, och en knapp för att spara ändringarna.](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_langlocale.png)

**Obs!** Om du använder Tableau Server och vill välja ett språk som inte stöds för närvarande ska du kontakta administratören.

## Ändra tidszon för schemalagda uppgifter

Den här inställningen avgör vilken tidszon som ska användas för schemalagda uppgifter som du skapar.Den tillämpas på anpassade scheman för prenumerationer, extraktuppdateringar och flödesuppgifter.

Om du vill ändra tidszon väljer du önskad tidszon i listrutemenyn och klickar sedan på Spara ändringar.Om din tidszon inte visas i listan kan du välja Visa alla tidszoner.

![](/tableau/current/sv-se/pro/desktop/sv-se/Img/time_zone_scheduled_tasks.png)

## Ändra ditt visningsnamn, ditt lösenord eller din e-postadress i Tableau Server

### Ändra ditt visningsnamn

Om Tableau Server har konfigurerats för att använda det interna användarhanteringssystemet (lokal autentisering) i stället för Active Directory kan du ändra ditt visningsnamn.Markera visningsnamnstexten och ange det nya visningsnamnet och klicka sedan på Spara ändringar.

![Ett formulär med fält för användarnamn, visningsnamn, e-post och en knapp för att spara ändringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_displayname1.png)

### Ändra ditt lösenord

Om Tableau Server har konfigurerats för att använda det interna användarhanteringssystemet (lokal autentisering) i stället för Active Directory kan du ändra ditt lösenord genom att klicka på Ändra lösenord.Spara ändringarna genom att klicka på Spara lösenord.

![Ett formulär med fält för användarnamn, visningsnamn, e-post och en knapp för att ändra lösenordet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_password1.png)

### Ändra din e-postadress

Om du prenumererar på vyer eller får datadrivna aviseringar i Tableau Server visas det relaterade e-postkontot på sidan Mina kontoinställningar.Ange den nya e-postadressen i textrutan **E-post** och klicka sedan på **Spara ändringar**.

![Ett formulär med fält för användarnamn, visningsnamn, e-postadress och en knapp för att spara ändringar.Det innehåller också en länk för att ändra lösenordet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_email.png)

**Obs!** Från och med Tableau Server 2022.3.7 kan du uppdatera din e-postadress om platsspecifik SAML har konfigurerats för din plats.I Tableau Server 2022.3.6 och tidigare är det endast administratörer som kan ändra en användares e-postadress.Om du inte kan ändra din e-postadress kan du kontakta din administratör för att begära en ändring.

## Ändra ditt visningsnamn eller lösenord i Tableau Cloud

Om platsen inte har konfigurerats för enkel inloggning baseras ditt visningsnamn och lösenord för Tableau Cloud på dina Tableau-inloggningsuppgifter.Du hanterar dina Tableau-inloggningsuppgifter i ditt Tableau-konto och med dem får du tillgång till Tableau Cloud, Tableau-webbplatsen, kundportalen och andra resurser.

#### Om du inte är inloggad på Tableau Cloud och har glömt ditt lösenord

Om du vill återställa ditt lösenord går du till **https://online.tableau.com**, anger platsens URI (om du uppmanas till det), anger den e-postadress som du använder för att logga in på Tableau Cloud och klickar sedan på länken Glömt lösenord.Följ sedan instruktionerna i e-postmeddelandet du får.

#### Om du är inloggad på Tableau Cloud och vill uppdatera ditt lösenord eller visningsnamn

1. Öppna sidan Mina kontoinställningar och klicka på Ändra lösenord.
    
    Du omdirigeras då till Tableaus webbplats.
2. Om du blir ombedd att göra det loggar du in med dina inloggningsuppgifter för Tableau Cloud och väljer sedan länken Ändra lösenord längst upp på sidan.
    
    - I fälten som visas skriver du in ditt nuvarande och ditt nya lösenord, bekräftar det nya lösenordet och klickar på Ändra lösenord.
        
        ![](/tableau/current/sv-se/pro/desktop/sv-se/Img/user_online_change_password.png)
    - Om du vill ändra ditt visningsnamn klickar du på Hantera konto.
        
        ![](/tableau/current/sv-se/pro/desktop/sv-se/Img/user_online_dislpayname.png)
        
        På sidan Användarprofil ändrar du ditt för- eller efternamn, uppdaterar annan information som kan vara inaktuell och klickar på Uppdatera.

**Obs!** När du ändrar ditt visningsnamn eller lösenord omdirigeras du bort från Tableau Cloud till din Tableau ID-kontoprofil.Du kan också komma åt din Tableau ID-profil genom att gå till [Tableaus](http://www.tableau.com/sv-se/) webbplats och klicka på Logga in.