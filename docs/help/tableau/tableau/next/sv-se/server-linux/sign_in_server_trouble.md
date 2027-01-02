---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ee78101d9b0a34feaee98579b923d1ff01bd4eecc0725109f8ea74b607eea12
title: Felsök problem med serverinloggning
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/sign_in_server_trouble.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/sign_in_server_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df9e86399ab734960fcf460a27591cf0b30c6b9a32202bcb69a30c66cc7ec279
description: Troubleshoot sign-in problems for TSM and Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsök problem med serverinloggning

Det finns flera olika inloggningsalternativ mellan Tableau Services Manager (TSM) och Tableau Server.

- **TSM** – Om du inte kan logga in på TSM ska du kontrollera att du använder inloggningsuppgifter för en användare som har administratörsbehörighet till datorn där TSM är installerat. Den här användaren kan också vara en Tableau Server-administratör. Detta gäller oavsett om du loggar in på webbgränssnittet eller CLI. Du hittar mer information i [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/v0.0/server-linux/sv-se/sign_in_tsm.htm).
- **Tableau Server**
    
    - Administratörer: Om du loggar in på Tableau Server som administratör måste du använda inloggningsuppgifter för en användare som har en administratörsroll i Tableau Server. Du skapar den första administratören när du installerar Tableau för första gången, men du kan lägga till andra användare som administratörer när Tableau har installerats och körs. Mer information finns i [Logga in till administrationsdelen av Tableau Server](https://help.tableau.com/v0.0/server-linux/sv-se/sign_in_server_admin.htm).
    - Användare som inte är administratörer: Om du loggar in på Tableau Server som användare måste du använda inloggningsuppgifter för en användare som har lagts till i Tableau Server. Mer information finns i [Logga in på Tableau Server eller Tableau Cloud](https://help.tableau.com/current/pro/desktop/sv-se/sign_in_server.htm).
        
        **Obs!** Om användare med giltiga inloggningsuppgifter inte kan logga in på Tableau Server, kontrollera att du inte har lagt till en nod utan att tillämpa väntande ändringar. Om du har en väntande ny kod kan det hända det inte går att logga in på Tableau Server.

## Felsökningsscenarier