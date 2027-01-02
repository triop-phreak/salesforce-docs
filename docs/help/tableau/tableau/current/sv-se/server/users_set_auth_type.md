---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42187616daee5b8728802324da4c9a935e9f311c155ed30f18867c4d41579a0e
title: Ange användarautentiseringstyp för SAML
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/server/sv-se/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ac2415835671257003f6bca283f01fef9d30e7821b3cdabdaffc381d23dd159
description: Set the authentication method for users on a Tableau Cloud site.
---
[Hoppa till huvudinnehåll](#main-content)

# Ange användarautentiseringstyp för SAML

På en plats som har konfigurerats för platsspecifik SAML kan administratörer ange användarnas autentiseringstyp. Till exempel, om Tableau Server har konfigurerats för platsspecifik SAML och serveromfattande SAML, kan administratörer ange vilka användare som ska autentiseras med platsspecifik SAML och vilka användare som ska autentiseras med serveromfattande SAML.

Du kan tilldela autentiseringsmetod när du lägger till användare i Tableau Server och när som helst efteråt.

1. Välj **Användare** när du har loggat in på platsen Tableau Server.
2. På sidan Platsanvändare markerar du kryssrutorna bredvid de användare som du vill tilldela en autentiseringstyp.
3. På menyn Åtgärder väljer du Autentisering.
    
    ![En åtgärdsmeny med alternativet för autentisering.](/tableau/current/sv-se/server/sv-se/Img/users_set_authentication.png)
4. I dialogrutan Autentisering väljer du Plats-SAML eller Serverstandard.

## Anmärkningar

- Användare som autentiserar med platsspecifik SAML kan bara tillhöra en plats. Om en användare måste tillhöra flera platser ställer du in dennes autentiseringstyp till serverns standard. Beroende på hur platsspecifik SAML konfigurerades av serveradministratören är serverstandarden antingen lokal autentisering eller serveromfattande SAML.
- Om du ändrar användarnas autentisering till platsspecifik SAML kommer de vid nästa inloggningstillfälle att dirigeras till din identitetsproviders webbplats för att ange sina inloggningsuppgifter.