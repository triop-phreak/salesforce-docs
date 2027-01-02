---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76ab81481f74cea584da893e9450323f0cd38a3c62175f8582dd127450722f43
title: Importera användare
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/users_import.md
canonical_url: https://help.tableau.com/current/online/sv-se/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d00746e934034fd9e80abaaa0249c49d685f4c1b2f0a317c0ae8c687d918fb6c
description: Import users to a Tableau Cloud site from a CSV file.
---
[Hoppa till huvudinnehåll](#main-content)

# Importera användare

Om du vill automatisera processen att lägga till användare på en plats kan du skapa en CSV-fil som innehåller användarinformation och sedan importera filen. När du importerar CSV-filen anger du användarens autentiseringstyp.

Det här ämnet är avsett för platsadministratörer och beskriver hur du importerar användare till en viss plats. Information om hur du som molnadministratör importerar användare på klientnivå i Tableau Cloud Manager finns i [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm).

**Obs!** Det här avsnittet innehåller importstegen och förutsätter att du redan har skapat CSV-filen. Om du inte har skapat filen än öppnar du [Riktlinjer för import av CSV-fil](https://help.tableau.com/current/online/sv-se/csvguidelines.htm) för en lista över filformatskrav och importalternativ.

## Lägga till användare från en CSV-fil

1. Välj **Användare** när du har loggat in på platsen Tableau Cloud.
2. Klicka på Lägg till användare och sedan på Importera användare från fil.
    
    ![En platsadministratör kan lägga till användare via e-post eller genom att importera dem från en fil.](/tableau/current/sv-se/online/sv-se/Img/users_add_online.png)
    
    Vilka alternativ du har i dialogrutan Importera användare beror på hur användare loggar in på platsen.
3. Om du inte har skapat eller aktiverat någon autentiseringskonfiguration på platsen går du till nästa steg.
    
    Om du har skapat eller aktiverat en autentiseringskonfiguration på platsen kan du välja en autentiseringsmetod för nya användare.
    
    - Välj autentiseringsmetoden om du har skapat och aktiverat Google-, OIDC-, SAML- eller Salesforce-autentisering och vill att de importerade användarna ska logga in på Tableau Cloud via den externa identitetsprovidern (IdP).
    - Välj Tableau med MFA om du vill att de här användarna ska använda standardautentisering med användarnamn (e-postadress) och lösenord.
4. För Filnamn klickar du på Bläddra, går till CSV-filen och klickar på **Öppna**.
5. Välj Visa detaljer för att se kontospecifik information.
    
    Du går vidare genom att klicka på Importera användare och sedan på Avsluta i den sista dialogrutan.
    
    Om en användare redan finns på Tableau Cloud\-platsen och importfilen anger en annan platsroll för honom eller henne får användaren den nya platsrollen enligt CSV-filen, även om den är mer begränsad än den aktuella platsrollen. Detta omfattar befintliga platsadministratörer.