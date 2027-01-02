---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa84712ce74b6fc62f0c60df5685308c44bcc0208fa339edc5a5ed2f0ce739e9
title: Impersonera med ett Kör som tjänst-konto
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/impers_runas.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34e0ac4204cf22da5fcb0af0f7e9979f7da5427dad4731186f50ad9d26af4e92
description: Configure SQL Server impersonation using a Run As service account.
---
[Hoppa till huvudinnehåll](#main-content)

# Impersonera med ett Kör som tjänst-konto

Impersonering via ett Kör som tjänst-konto är det rekommenderade sättet impersonera på. Kör som tjänst-kontot är ett Active Directory-användarkonto som Tableau Server-tjänsten kan köras under på den dator som är värd för Tableau Server. Samma konto måste ha behörigheten IMPERSONERA för databasanvändarkonton i SQL Server. Ur datasäkerhetssynpunkt får administratören mest kontroll om ett Tableau Server Kör som tjänst-konto används för impersonering.

Så här konfigurerar du impersonering med ett Kör som-användarkonto:

1. [Aktivera tillgång till Kerberos-tjänstkontot](https://help.tableau.com/current/server-linux/sv-se/kerberos_runas_linux.htm).
2. Skapa en arbetsbok i Tableau Desktop. När du skapar dataanslutningen väljer du Använd integrerad säkerhet för Windows NT för arbetsbokens direktanslutning till en SQL Server-databas:
    
    ![Ett konfigurationsfönster för SQL Server-anslutning med alternativet att logga in på servern med Windows NT-integrerad säkerhet valt.](/tableau/current/sv-se/server-linux/sv-se/Img/impers_runas_nt.png)
3. I Tableau Desktop publicerar du arbetsboken på Tableau Server (Server > Publicera arbetsbok).
4. I dialogrutan Publicera klickar du på Autentisering. I dialogrutan Autentisering väljer du sedan Impersonera via serverns Kör som-konto i listrutan:
    
    ![Dialogrutan Autentisering med alternativet Impersonera via serverns Kör som-konto inringat.](/tableau/current/sv-se/server-linux/sv-se/Img/impers_runas_publish.png)
5. Klicka på OK.
6. Testa anslutningen genom att logga in på Tableau Server som användare. När du klickar på en vy bör du inte bli ombedd att ange autentiseringsuppgifter för databasen, och du bör endast se de data som användaren är behörig att se.