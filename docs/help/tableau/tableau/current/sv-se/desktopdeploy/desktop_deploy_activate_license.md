---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66ab8ba9618881d6b21de96913f6c84f4d7cbd541a5015546d7e5737a42ed0a2
title: Registrering och aktivering från användargränssnittet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/desktopdeploy/desktop_deploy_activate_license.md
canonical_url: https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_activate_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59828ccbf50be1887ca5760d4d90cf4074eda940be2bafde4818e1b9982ce982
description: Register and activate Tableau Desktop from the UI, including offline activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Registrering och aktivering från användargränssnittet

När installationsprocessen är klar är nästa steg att registrera och aktivera din produkt.

**Obs!** Tableau Desktop Free Edition behöver inte aktiveras, men du kommer att bli ombedd att logga in på Tableau.com för att registrera dig.

Du kan aktivera din licens med något av följande alternativ:

- **Från användargränssnittet**: Följ anvisningarna i det här ämnet. Du behöver produktnyckeln som du sparade tidigare. Om datorn där du installerar produkten har internetåtkomst får du vägledning genom installationsprocessen för att aktivera produkten.
- **Använda Inloggningsbaserad licenshantering**: Om du använder Tableau Server med en produktnyckel som är kompatibel med inloggningsbaserad licenshantering kan du aktivera Tableau Desktop och Tableau Prep Builder med ett klick. Mer information finns i [Inloggningsbaserad licenshantering](https://help.tableau.com/current/server/sv-se/license_lblm.htm).
- **Installera offline**: Om du installerar produkten på en dator som inte har internetåtkomst eller om företagets brandvägg eller proxy begränsar åtkomsten till platsen `licensing.tableau.com` följer du de ytterligare anvisningarna i [Aktivera din produkt offline](#offline) för att slutföra aktiveringsprocessen. För att aktivera Tableau Prep Builder offline måste du använda Tableau Desktop.
- **Från kommandoraden**: Se [Aktivera Tableau Desktop och Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_automate.htm#license) och [Registrera Tableau Desktop och Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_automate.htm#register) för anvisningar.
- **Aktivera online**: Om du har Tableau Cloud loggar du in på Tableau Cloud för att aktivera och använda Tableau Desktop eller Tableau Prep Builder. Mer information finns i [Aktivera din Tableau Cloud-plats](https://www.tableau.com/sv-se/support/online-admin/license-based-management).

**Obs!** Information om hur du flyttar eller avaktiverar produktnyckeln finns i [Flytta eller inaktivera produktnycklar](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_move_or_deactivate.htm).[Flytta eller inaktivera produktnycklar](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_move_or_deactivate.htm)

Om du är Tableau Cloud\-kund eller LBLM-aktiverad (inloggningsbaserad licenshantering) Tableau Server-kund, eller har köpt en Creator-licens, följer du dessa steg.

1. När installationsprocessen är klar öppnar du Tableau Desktop. Detta startar formuläret Tableau-registrering där du kan registrera och aktivera din produkt.
2. Fyll i fälten i registreringsformuläret och klicka sedan på Aktivera Tableau.
    
    ![Registreringsformuläret för testversionen av Tableau Prep Builder.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/OfflineActivation_ActivateDialogRegTab.png)
3. Välj något av följande alternativ:
    
    - Använd Tableau kostnadsfritt: Använd Tableau Desktop Free Edition när du vill. Du kan när som helst aktivera en betald licens för att få fullständig åtkomst till alla funktioner, inklusive delning och publicering.
    - Aktivera med en produktnyckel: Använd det här alternativet om du aktiverar via användargränssnittet och har en produktnyckel.
    - Aktivera genom att logga in på en server: Använd det här alternativet om du använder inloggningsbaserad licenshantering för att aktivera din produkt.
    
    ![Tableau-aktiveringsskärmen med alternativ för att använda en produktnyckel eller logga in på en server.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_offline_act.png)

- **Använd Tableau kostnadsfritt**: Logga in eller skapa ett Tableau-konto för att installera Tableau Desktop Free Edition.
- **Aktivera med en produktnyckel**: Om du aktiverar med en produktnyckel ska du radera eventuell befintlig text i fältet Ange produktnyckel. Kopiera din produktnyckel (från platsen där du sparade den under proceduren [Hitta din produktnyckel](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_product_key.htm)) och klistra in den i textrutan. Klicka sedan på Aktivera.
    
    ![En Tableau-aktiveringssida där en produktnyckel begärs.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_activation_product_key.png)
    
    En andra skärm visas för att slutföra aktiveringsprocessen. Klicka på Fortsätt för att slutföra processen.
    
    ![En grön bock som bekräftar att Tableau har aktiverats.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_activation_success.png)
    
    Om Tableau inte kan ansluta till platsen som autentiserar produktnyckeln kan den inte slutföra aktiveringen och du måste aktivera produkten offline. Följ anvisningarna i [Aktivera din produkt offline](#offline) för att slutföra aktiveringsprocessen.

- **Aktivera genom att logga in på en server**: Om du aktiverar med hjälp av inloggningsbaserad licenshantering anger du URL:en för din server och klickar på Anslut.
    
    ![Inloggningsfönstret för Tableau-servern, med fält där du anger din serveradress och knappar för att ansluta eller avbryta.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_activate_reg.png)
    
    Logga in på din server och fyll i registreringssidan om det behövs. Avsluta med att klicka på Registrera.
    
    ![En Tableau-inloggningssida med fält för användarnamn, lösenord och en inloggningsknapp.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_activate_lblm2.png)

- **Aktivera genom att logga in på en server för Tableau Cloud**: Om du aktiverar med Tableau Cloud klickar du på Tableau Cloud.
    
    ![Inloggningsfönstret för Tableau-servern, med fält där du anger din serveradress och knappar för att ansluta eller avbryta.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_activate_reg.png)
    
    Logga in på ditt Tableau Cloud\-konto.
    
    ![En Tableau Cloud-inloggningsskärm med ett formulär där användarna kan ange sin e-postadress och logga in.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_activate_cloud.png)

1. Starta Tableau Prep Builder.
2. Välj ett av följande alternativ på sidan Aktivering:
    
    - Starta en provversion: Välj det här alternativet om du inte har en produktnyckel men vill testa Tableau Prep Builder.
    - Aktivera med en produktnyckel: Använd det här alternativet om du aktiverar via användargränssnittet och har en produktnyckel.
    - Aktivera genom att logga in på en server: Använd det här alternativet om du använder inloggningsbaserad licenshantering för att aktivera din produkt.
    - Köp en licens: Välj det här alternativet för att gå till Tableaus webbplats och köpa en licens.
    
    ![Aktiveringsfönstret för Tableau Prep Builder med information om hur du aktiverar programvaran.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/prep_activate.png)

- **Aktivera med en produktnyckel**: Om du aktiverar med en produktnyckel tar du bort eventuell befintlig text i fältet Ange produktnyckel, kopierar produktnyckeln (från den plats där du sparade den i steget [Hitta din produktnyckel](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_product_key.htm)), klistrar in den i textrutan och klickar sedan på Aktivera.

> ![Dialogrutan för aktivering av Tableau Prep Builder-produktnyckeln.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/prep_productkey.png)

> Fyll i registreringsformuläret och klicka sedan på Registrera.
> 
> ![Registreringsformuläret för testversionen av Tableau Prep Builder.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/OfflineActivation_ActivateDialogRegPrep.png)

- **Aktivera med hjälp av inloggningsbaserad licenshantering**: Om du aktiverar med hjälp av inloggningsbaserad licenshantering anger du URL:en för din Tableau Server eller Tableau Cloud och klickar på Anslut.

> ![Aktiveringsskärmen för Tableau Prep Builder med en uppmaning om att ange serverns URL för att aktivera produkten.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_prep_activate.png)

> Logga in på din server.

> ![En Tableau-inloggningssida med fält för användarnamn, lösenord och en inloggningsknapp.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_activate_lblm2.png)
> 
> Tableau Cloud\-kunder kommer att omdirigeras för att logga in på molnservern.
> 
> ![En Tableau Cloud-inloggningsskärm med ett formulär där användarna kan ange sin e-postadress och logga in.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_activate_cloud.png)

> Fyll i registreringssidan om det behövs och klicka på Registrera mig. När din registrering är klar öppnas Tableau Prep Builder och du kan börja förbereda din data.

> Är Tableau Prep Builder nytt för dig? Se [Komma igång-självstudiekursen](https://help.tableau.com/current/prep/sv-se/help.htm#prep_get_started.htm) för att lära dig hur du skapar ditt första flöde.

## Aktivera din produkt offline

**Obs!** Apple Silicon-installationsprogram för Tableau Desktop och Tableau Prep Builder har för närvarande inte stöd för offlineaktivering. Vi planerar att lägga till den här funktionen i en framtida version. Om du behöver aktivera offline använder du Intel-baserade installationsprogram.

Om du installerar produkten på en dator som inte har internetåtkomst eller om företagets brandvägg eller proxy begränsar åtkomsten till platsen `licensing.tableau.com` måste du slutföra stegen nedan för att aktivera din produkt. Du behöver tillgång till en annan dator som har internetåtkomst för att slutföra alla steg i denna procedur.

Om du uppgraderar versioner och har betalat ditt underhåll sedan förra gången offlineaktiveringen slutfördes (endast Tableau Desktop) kontaktar du [Tableau-kundtjänst](mailto:customerservice@tableau.com) via e-post för en uppdaterad produktnyckel innan du fortsätter med aktiveringen offline.

För att aktivera Tableau Prep Builder offline behöver du din produktnyckel och du måste ha Tableau Desktop version 2018.1 eller senare installerad på samma dator som är offline.

1. I dialogrutan Aktivera Tableau, klicka på Aktivera med en produktnyckel.
    
    ![Tableau-aktiveringsskärmen med alternativ för att använda en produktnyckel eller logga in på en server.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_offline_act.png)
2. Ange din produktnyckel och klicka på Aktivera.
    
    ![Ett Tableau-aktiveringsfönster. Ange en produktnyckel för att aktivera programvaran. En länk till webbplatsen för Tableau-support anges.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/Offline_activate_prod_key.png)
3. Tableau uppmanar dig att spara en fil som du kan använda för offline-aktivering. Klicka på Spara.
    
    ![Ett felmeddelande om Tableau-aktivering.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/OfflineActivation_SaveDialog.png)
    
    **Obs!** Om du utför aktiveringsprocessen offline på grund av brandväggs- eller proxybegränsningar kanske du inte uppmanas att spara aktiveringsfilen. Koppla i sådana fall bort datorn från nätverket manuellt och starta sedan om denna procedur så att du kan uppmanas att spara aktiveringsfilen.
4. Spara filen på en plats du kan komma åt från en dator som har tillgång till internet. Använd standardfilnamnet (`offline.tlq`).
5. Klicka på **Avsluta**.
6. Öppna en webbläsare på en dator som är ansluten till internet och gå till sidan [Aktivering](http://www.tableau.com/sv-se/support/activation) på Tableaus webbplats.
7. Fyll i anvisningarna för offlineaktivering för att skicka in din `offline.tlq`\-fil och skapa en `activation.tlf`\-fil.
8. Spara `activation.tlf`\-filen och kopiera den sedan till datorn där du installerade Tableau Desktop.
9. På datorn som är offline dubbelklickar du på `activation.tlf`\-filen för att utföra offlineaktiveringen.

1. Starta Tableau Desktop.
2. Välj Hjälp > Hantera produktnycklar på menyn längst upp.
3. Klicka på Aktivera i dialogrutan Hantera produktnycklar.
    
    ![Dialogrutan Hantera produktnycklar med knappen Aktivera markerad.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/prep_offlineactivate.png)
4. Klicka på Aktivera med en produktnyckel, ange din produktnyckel för Tableau Prep Builder och klicka sedan på **Aktivera**.
    
    ![Tableau-aktiveringsskärmen med alternativ för att använda en produktnyckel eller logga in på en server.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_offline_act.png)
5. Tableau Desktop upptäcker att du är offline och visar följande meddelande. Klicka på Spara för att skapa en aktiveringsfil.
    
    ![Fönstret för offlineaktivering av Tableau Prep som indikerar att produkten inte kunde aktiveras.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/prep_offline_activation2.png)
6. Spara filen på en plats där du kan komma åt datorn som är offline. Använd standardfilnamnet (`offline.tlq`).
7. Öppna en webbläsare på en dator som är ansluten till internet och gå till sidan [Aktivering](http://www.tableau.com/sv-se/support/activation) på Tableaus webbplats.
8. Följ anvisningarna och välj den (`offline.tlq`)-fil som du precis skapat och ladda upp den för att skapa en `activation.tlf`\-fil. Denna fil krävs för att aktivera Tableau Prep Builder.
    
    ![Felsökningssteg för offlineaktivering av Tableau Prep.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/prep_offline_activation3.png)
9. Klicka på Överför aktiveringsfilen. Du bör få en bekräftelsedialogruta som säger att överföringen lyckades.
    
    ![Ett bekräftelsemeddelande för lyckad offlineaktivering av Tableau Prep.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/prep_offline_activation4.png)
10. Klicka på länken i bekräftelsedialogrutan för att ladda ned aktiveringsfilen för att slutföra aktiveringsprocessen.
11. Kopiera filen activation.tlf till datorn där du installerade Tableau Prep Builder.
12. På datorn som är offline dubbelklickar du på filen activation.tlf för att utföra offlineaktiveringen.
13. Stäng Tableau Desktop.
14. Starta Tableau Prep Builder. Du kommer att uppmanas att fylla i registreringsformuläret för att registrera produkten. Om du har registrerat en Tableau-produkt tidigare kan fälten fyllas i automatiskt.