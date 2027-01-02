---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 094859531f1196815777d8d5709695b5ac566909f2e8f10a67f55ffd686e8669
title: Installera från användargränssnittet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/desktopdeploy/desktop_deploy_download_and_install.md
canonical_url: https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_download_and_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a011b0cf79e206f71358789d83bb1597017e9f353f4942c2e1414af33cfa2a2a
description: Install Tableau Desktop, Prep Builder, or Public Edition from the user interface.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Installera från användargränssnittet

Artiklarna i det här avsnittet beskriver hur man installerar Tableau Desktop eller Tableau Prep Builder från användargränssnittet. Dessutom ingår anvisningar för att installera Tableau Desktop Public Edition, som inte kräver någon aktivering.

För information om hur du aktiverar din produkt:

- från kommandoraden, se [Installera från kommandoraden](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_automate.htm).
- se [Registrering och aktivering från användargränssnittet](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_activate_license.htm).

**Obs**! Om du ska uppgradera bör du ta en titt på [Uppgradera Tableau Desktop och Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_upgrade.htm) för information om hur du förbereder inför en uppgradering.

Under installationen konfigurerar Tableau standardinställningar för ditt visningsspråk och lagringsplats. Om du vill ändra de här inställningarna kan du göra det när installationen är klar. Tableau aktiverar vissa funktioner för dig som standard, t.ex. användningsrapportering eller automatiserade produktuppdateringar (endast Tableau Desktop). Mer information om hur du stänger av dessa funktioner, etc. finns i [Ändra installationsinställningar efter installation](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_setting_changes.htm).

## Innan du börjar

- **Installationsprogram**: Mer information om var du hittar och laddar ner installationsprogrammen för Tableau Desktop, Tableau Desktop Public Edition, Tableau Prep Builder och Tableau Reader finns i [Var är installationsprogrammet?](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_download.htm)
- **Kompatibilitet med server**: Tableau-produkter släpps inte alltid samtidigt. När du installerar en ny version av Tableau Desktop behöver du se till att den är kompatibel med Tableau Server. Se [Hitta och lösa kompatibilitetsproblem](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_compatibility.htm).
- **Installera Tableau Desktop och Prep på samma dator**: Tableau Prep Builder är utformat för att köras tillsammans med Tableau Desktop. Vi rekommenderar att du installerar Tableau Prep Builder på samma dator som Tableau Desktop.
- **Installera inte Tableau Prep Builder på samma dator som kör Tableau Server**: Tableau Server Resource Manager (SRM) kan inte skilja mellan Tableau Servers protokollserverprocess och Tableau Prep Builders protokollserverprocess. Om datorresurserna är uttömda kan SRM avbryta protokollserverprocessen som tillhör Tableau Prep Builder, som inte har någon återställningsmekanism.
- **Krav för installationsprogrammet för Windows**: Om du använder ett distributionsverktyg som kräver Windows-installationsprogrammet (`.msi`\-filen) för att installera Tableau Desktop eller Tableau Prep Builder, följer du anvisningarna i [Extrahera och kör Windows-installationsprogrammet (MSI)](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_automate.htm#msi) för att extrahera `.msi`\-filen från installationsprogrammet för Tableau `.exe`\-filen.

## Installera Tableau Desktop

1. Som administratör loggar du in på datorn där du installerar Tableau Desktop.
2. Gör något av följande beroende på vilket operativsystem du har:
    
    - **För Windows**: Kör installationsprogrammet och följ uppmaningarna.
    - **För Mac**: Öppna filen för diskavbildning (.DMG) och dubbelklicka på installationspaketet (.PKG) för att starta installationen.
    
    Drivrutiner för många datakällor installeras inte automatiskt vid installation av Tableau Desktop. Mer information finns i [Databasdrivrutiner](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_intro.htm#Data_source_drivers).
3. Om du vill aktivera eller inaktivera användningsrapportering följer du stegen nedan för det operativsystem som du använder.
    
    Det här alternativet ger oss möjlighet att samla in data om användningsmönster som hjälper oss att förbättra produkten. Mer information om det här alternativet och hur du inaktiverar det efter installationen finns i [Stäng av användningsrapportering](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_setting_changes.htm#usage). Mer information om vilken typ av data vi samlar in finns i [Användningsdata för Tableaus produkter](https://www.tableau.com/sv-se/product-usage-data).
    
    **Windows**
    
    - Om du inte längre vill skicka användningsdata markerar du kryssrutan Skicka inte produktanvändningsdata.
    
    **Mac**
    
    - Klicka på Anpassa i steget Typ av installation längst ned till vänster i installationsguiden. Om du inte längre vill skicka användningsdata markerar du kryssrutan Skicka inte produktanvändningsdata.
4. (Valfritt) Om du vill anpassa installationen på Windows klickar du på Installera på välkomstskärmen och sedan på Anpassa och ändrar något av följande alternativ:
    
    **Windows**
    
    ![Ett installationsfönster för Tableau 2023.2 som visar anpassade installationsalternativ.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_install_win_23_2.png)
    
    - Installationsplats: Ane en annan plats för att installera Tableau Desktop.
        
        **Viktigt**: Om du anger en anpassad katalog för installationsplatsen och planerar att installera framtida utgåvor på samma plats måste du ange en versionsspecifik undermapp att installera i. Annars måste du avinstallera den tidigare versionen först. Parallella installationer av flera versioner i samma underkatalog stöds inte.
    - **Skapa en skrivbordsgenväg:** Avmarkera kryssrutan om du inte vill skapa en skrivbordsgenväg för Tableau automatiskt.
    - **Skapa en genväg på startmenyn:** Avmarkera kryssrutan om du inte vill lägga till en genväg för Tableau på startmenyn automatiskt.
    - Sök efter Tableau-produktuppdateringar: Avmarkera kryssrutan om du vill inaktivera funktionen för produktuppdateringar. Den här funktionen söker efter underhållsuppdateringar och installerar dem automatiskt. Om du inaktiverar det här alternativet vid installationen inaktiveras även menyalternativet för användare. Mer information om funktionen för produktuppdateringar finns i [Kontrollera produktuppdateringar för Tableau Desktop](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_product_updates_admin.htm).
    
    **Mac**
    
    ![Tableau Deskop-anpassade installationspaketalternativ för Mac.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_install_mac23_2.png)
    
    - Skapa en skrivbordsgenväg: Markera kryssrutan om vill skapa en skrivbordsgenväg automatiskt för Tableau Prep Builder.
    - Skicka inte produktanvändningsdata Markera kryssrutan för att välja bort att skicka produktanvändningsdata.
    - Aktivera tillägg Avmarkera kryssrutan för att välja bort instrumentpaneltillägg för att expandera instrumentpanelens funktionalitet med hjälp av webbprogram skapade av Tableau och tredje partsutvecklare.
    - Aktivera nätverksaktiverade tillägg Avmarkera kryssrutan för att välja bort nätverksaktiverade instrumentpanelstillägg. Nätverksaktiverade tillägg för instrumentpaneler är tillägg som körs på webbservrar som kan placeras i eller utanför ditt lokala nätverk.
    
    **Obs!** Endast PostgreSQL-drivrutinen installeras automatiskt. Om du behöver andra databasdrivrutiner kan du installera dem från [nedladdningssidan för drivrutiner](https://www.tableau.com/sv-se/support/drivers). Mer information finns i [Databasdrivrutiner](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_intro.htm#Data_source_drivers).
5. Klicka på Installera för att starta installationen. Om du stöter på några problem, se [Felsök din Tableau Desktop- eller Tableau Prep Builder-installation](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_troubleshoot.htm).
6. För Windows-miljöer, om du valde att lägga till en startmeny eller skrivbordsgenväg, kan du starta produkten från startmenyn eller skrivbordet. För att starta produkten från den körbara filen går du till installationskatalogen (standard är: `C:\Program Files\Tableau\Tableau <_version_>\bin` ) och välj`tableau.exe`.

## Installera Tableau Prep Builder

1. Som administratör loggar du in på datorn där du installerar Tableau Prep Builder.
2. Gör något av följande beroende på vilket operativsystem du har:
    
    - **För Windows**: Kör installationsprogrammet och följ uppmaningarna.
    - **För Mac**: Öppna filen för diskavbildning (.DMG) och dubbelklicka sedan på installationspaketet (.PKG) för att starta installationen.
3. Godkänn licensavtalet när du uppmanas att göra det för att fortsätta med installationen.
4. Om du vill aktivera eller inaktivera användningsrapportering följer du stegen nedan för det operativsystem som du använder.
    
    Det här alternativet ger oss möjlighet att samla in data om användningsmönster som hjälper oss att förbättra produkten. Mer information om det här alternativet och hur du inaktiverar det efter installationen finns i [Stäng av användningsrapportering](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_setting_changes.htm#usage). Mer information om vilken typ av data vi samlar in finns i [Användningsdata för Tableaus produkter](https://www.tableau.com/sv-se/product-usage-data).
    
    **Windows**
    
    - Om du inte längre vill skicka användningsdata markerar du kryssrutan Skicka inte produktanvändningsdata.
    
    **Mac**
    
    - Klicka på Anpassa i steget Typ av installation längst ned till vänster i installationsguiden. Om du inte längre vill skicka användningsdata markerar du kryssrutan Skicka inte produktanvändningsdata.
5. (Valfritt) Om du vill anpassa installationen klickar du på Installera på välkomstskärmen för Windows eller steget Installationstyp för Mac och klickar på Anpassa och ändrar något av följande alternativ:
    
    **Windows**
    
    ![Ett inställningsfönster för Tableau Prep Builder som visar alternativ för att anpassa installationen.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_install_prep_mac_23_2.png)
    
    - Installationsplats: Ange en annan plats för att installera Tableau Prep Builder.
    - Skapa en skrivbordsgenväg: Avmarkera kryssrutan om du inte vill skapa en skrivbordsgenväg automatiskt för Tableau Prep Builder.
    - Skapa en genväg på startmenyn: Avmarkera kryssrutan om du inte vill lägga till en genväg för Tableau Prep Builder på startmenyn.
    - Aktivera felrapportering: Om Tableau Prep Builder har ett problem och stängs av oväntat genereras kraschdump-filer och loggar och placeras i lagringsplatsen Min Tableau Prep Builder > Loggar och lagringsplatsen Min Tableau Prep Builder > Loggar > kraschdump-filer.
        
        Om du vill inaktivera det här alternativet under installationen avmarkerar du den här kryssrutan under installationen. Om du vill inaktivera det här alternativet efter installationen, se [Stäng av felrapportering](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_setting_changes.htm#error_off).
    - > [!IMPORTANT]
        > 
        > **Viktigt:** Tableau Prep Builder finns endast i 64-bitar och om du redan har 32-bitars drivrutiner installerade måste du installera 64-bitarsversionen av dessa drivrutiner för att ansluta till dina data med Tableau Prep Builder.
    
    **Mac**
    
    ![Tableau Prep Builder-anpassade installationspaketalternativ för Mac.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_install_prep_23_2.png)
    
    - Skapa en skrivbordsgenväg: Markera kryssrutan om vill skapa en skrivbordsgenväg automatiskt för Tableau Prep Builder.
    - Skicka inte produktanvändningsdata: Markera kryssrutan för att välja bort att skicka produktanvändningsdata.
    - Aktivera kraschskydd: Avmarkera kryssrutan för att stänga av filåterställning. I händelse av en krasch sparas inte flödesfiler automatiskt. Mer information om hur du hanterar detta alternativ efter installationen finns i [Stäng av filåterställning](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_setting_changes.htm#autosave_off).
6. Starta produktinstallationen genom att klicka på Installera.
7. För Windows-miljöer, om du valde att lägga till en startmeny eller skrivbordsgenväg, kan du starta produkten från startmenyn eller skrivbordet. För att starta produkten från den körbara filen går du till installationskatalogen (standard är: `C:\Program Files\Tableau\Tableau Prep Builder<_version_` > och välj`Tableau Prep Builder.exe`.

## Installera Tableau Desktop Public Edition

1. Logga in som administratör på datorn där du ska installera Tableau Desktop Public Edition.
2. Gör något av följande beroende på vilket operativsystem du har:
    
    - **För Windows**: Kör installationsprogrammet och följ uppmaningarna.
    - **För Mac**: Öppna filen för diskavbildning (.DMG) och dubbelklicka sedan på installationspaketet (.PKG) för att starta installationen.
3. Se till att produkten är Tableau Desktop Public Edition på välkomstskärmen och godkänn licensavtalet för att fortsätta installationen.
    
    ![Installationsfönstret för Tableau Desktop Public Edition som uppmanar dig att godkänna licensvillkoren.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_install_pub.png)
4. Om du vill aktivera eller inaktivera användningsrapportering följer du stegen nedan för det operativsystem som du använder.
    
    Det här alternativet ger oss möjlighet att samla in data om användningsmönster som hjälper oss att förbättra produkten. Mer information om det här alternativet och hur du inaktiverar det efter installationen finns i [Stäng av användningsrapportering](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_setting_changes.htm#usage). Mer information om vilken typ av data vi samlar in finns i [Användningsdata för Tableaus produkter](https://www.tableau.com/sv-se/product-usage-data).
    
    **Windows**
    
    - Om du inte längre vill skicka användningsdata markerar du kryssrutan Skicka inte produktanvändningsdata.
    
    **Mac**
    
    - Klicka på Anpassa i steget Typ av installation längst ned till vänster i installationsguiden. Om du inte längre vill skicka användningsdata markerar du kryssrutan Skicka inte produktanvändningsdata.
5. (Valfritt) Om du vill anpassa installationen klickar du på Installera på välkomstskärmen för Windows eller steget Installationstyp för Mac och klickar på Anpassa och ändrar något av följande alternativ:
    
    **Windows**
    
    ![Installationsfönstret för Tableau Public 2023.2 som visar installationsalternativ.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_install_pub_cust.png)
    
    - Installationsplats: Ange en annan plats för att installera Tableau Prep Builder.
    - Skapa en skrivbordsgenväg: Avmarkera kryssrutan om du inte vill skapa en skrivbordsgenväg automatiskt för Tableau Desktop Public Edition.
    - Skapa en startmenygenväg: Avmarkera kryssrutan om du inte vill skapa en startmenygenväg automatiskt för Tableau Desktop Public Edition.
    - Sök efter Tableau-produktuppdateringar: Avmarkera kryssrutan om du vill avaktivera funktionen för produktuppdateringar. Den här funktionen söker efter underhållsuppdateringar och installerar dem automatiskt. Om du inaktiverar det här alternativet vid installationen inaktiveras även menyalternativet för användare.
    
    **Mac**
    
    ![En Tableau Public-installationsskärm som visar installationsalternativ.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/desktop_deploy_install_pub_mac_23_2.png)
    
    - Skapa en skrivbordsgenväg: Markera kryssrutan om vill skapa en skrivbordsgenväg automatiskt för Tableau Prep Builder.
    - Skicka inte produktanvändningsdata Markera kryssrutan för att välja bort att skicka produktanvändningsdata.
6. Starta produktinstallationen genom att klicka på Installera.

## Andra artiklar i det här avsnittet