---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3ef962239fa02eaefa798c0bfabad38bc999fd5f34c1618fcac74b7c8b66330
title: Impersonera med ett Kör som tjänst-konto
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/impers_runas.md
canonical_url: https://help.tableau.com/current/server/sv-se/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 512c3e30d500a2100d33c5e099b33209f06788bbae8e4ddd9c75a92b8c20981f
description: Configure SQL Server impersonation using a Run As service account.
---
[Hoppa till huvudinnehåll](#main-content)

# Impersonera med ett Kör som tjänst-konto

Impersonering via ett Kör som tjänst-konto är det rekommenderade sättet impersonera på. Kör som tjänst-kontot är ett Active Directory-användarkonto som Tableau Server-tjänsten kan köras under på den dator som är värd för Tableau Server (läs mer i [Kör som tjänst-konto](https://help.tableau.com/current/server/sv-se/runas.htm)). Samma konto måste ha behörigheten IMPERSONERA för databasanvändarkonton i SQL Server. Ur datasäkerhetssynpunkt får administratören mest kontroll om ett Tableau Server Kör som tjänst-konto används för impersonering.

Så här konfigurerar du impersonering med ett Kör som-användarkonto:

1. När du konfigurerar Tableau Server under installationen väljer du Active Directory som identitetsregister och anger användarkontot med behörigheten IMPERSONERA som Kör som tjänst-kontot. Läs mer i [Konfigurera initiala nodinställningar](https://help.tableau.com/current/server/sv-se/config_general.htm).
    
    Om du har installerat Tableau Server och du har konfigurerat identitetsregistret för att använda Active Directory kan du ange Kör som tjänst-kontot när du har installerat. Läs mer i [Ändra Kör som tjänst-konto](https://help.tableau.com/current/server/sv-se/runas_acct.htm).
2. Skapa en arbetsbok i Tableau Desktop. När du skapar dataanslutningen väljer du Använd integrerad säkerhet för Windows NT för arbetsbokens direktanslutning till en SQL Server-databas:
    
    ![Ett konfigurationsfönster för SQL Server-anslutning med alternativet att logga in på servern med Windows NT-integrerad säkerhet valt.](/tableau/current/sv-se/server/sv-se/Img/impers_runas_nt.png)
3. I Tableau Desktop publicerar du arbetsboken på Tableau Server (Server > Publicera arbetsbok).
4. I dialogrutan Publicera klickar du på Autentisering. I dialogrutan Autentisering väljer du sedan Impersonera via serverns Kör som-konto i listrutan:
    
    ![Dialogrutan Autentisering med alternativet Impersonera via serverns Kör som-konto inringat.](/tableau/current/sv-se/server/sv-se/Img/impers_runas_publish.png)
5. Klicka på OK.
6. Testa anslutningen genom att logga in på Tableau Server som användare. När du klickar på en vy bör du inte bli ombedd att ange autentiseringsuppgifter för databasen, och du bör endast se de data som användaren är behörig att se.