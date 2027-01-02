---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28000e4f49311563d151932a508e2e6efcf68dcbd5d31465bc0389ad0763fffa
title: Impersoneringskrav
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/impers_requ.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/impers_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f10047f00b3e8f16b1cf476c84e5a3382a52460ea286e00471f0595d7b25d61c
description: Understand the requirements for using SQL Server impersonation in Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Impersoneringskrav

Du behöver detta för att använda funktionen:

- **Endast med liveanslutningar till SQL Server:** Impersonering kan endast användas för vyer som har en liveanslutning till en SQL Server-databas, version 2005 eller senare.
- **Individuella databaskonton:** Varje person som kommer åt vyn måste ha ett individuellt konto på SQL Server-databasen som vyn ansluter till. Medlemmar i en Active Directory-grupp (AD) kan inte impersoneras. Om Lena Larsson till exempel är medlem i AD-gruppen Sales och hennes databasadministratör lägger till Sales AD-gruppen i SQL Server-databasen, kan hon inte impersoneras.
- **Matchande inloggningsuppgifter och autentiseringstyp:** Inloggningsuppgifterna för varje Tableau-användares konto och deras Tableau-autentiseringstyp måste matcha inloggningsuppgifterna och autentiseringstypen i SQL Server-databasen. Om Tableau Server-användarkontot för Lena Larsson till exempel är `MyCo\jsmith`, måste användarnamnet på SQL Server-databasen också vara `MyCo\jsmith`. SQL Server måste använda Windows Integrated Authentication.
- **SQL Server-krav:** I SQL Server bör du ha en datasäkerhetstabell, en vy som genomdriver datasäkerhet och du bör kräva att dina databasanvändare använder vyn.
- **IMPERSONERA-konto på SQL:** Du behöver ett SQL Server-databaskonto som har behörigheten IMPERSONERA för ovanstående databasanvändare. Detta är antingen ett konto med rollen sysadmin eller ett som har beviljats behörigheten IMPERSONERA för varje enskilt användarkonto (se [MSDN-artikeln om EXECUTE AS](http://msdn.microsoft.com/sv-se/library/ms181362.aspx)). SQL Server-kontot måste vara något av följande:
    
    - Tableau Server körs som ett tjänstkontot. Se [Aktivera tillgång till Kerberos-tjänstkontot](https://help.tableau.com/current/server-linux/sv-se/kerberos_runas_linux.htm).
    - Arbetsboksutgivarens konto. Se [Impersonera med inbäddade SQL-inloggningsuppgifter](https://help.tableau.com/current/server-linux/sv-se/impers_SQL.htm).