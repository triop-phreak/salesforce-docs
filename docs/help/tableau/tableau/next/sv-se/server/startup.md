---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4e564f9799f908fe975c007f8787d63270f923080b1090aec09e57854e6c90c
title: Lägg till ett administratörskonto
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/startup.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32e66c9a23ada2258dc7c9d871bc5d44b7aae046a7d44887a65fedfa2632a45e
description: Add the initial administrator account to activate Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägg till ett administratörskonto

Det sista steget i aktiveringen av Tableau Server är att lägga till det initiala administratörskontot. Administratören kommer att ha fullständig åtkomst till servern, inklusive möjligheten att hantera användare, grupper och projekt.

Servern måste köras när du skapar den ursprungliga administratörsanvändaren.

Om du har konfigurerat identitetsregistret för Tableau Server för att använda LDAP eller Active Directory måste den första administratörsanvändaren som du anger vara ett konto i den katalogen. Den första administratörsanvändaren är vanligtvis inte samma som det användarkonto på den Tableau Server-dator som du använder för att köra `tsm`.

Dessa konton kan dock vara desamma om du har konfigurerat identitetsarkivet för Tableau Server för att använda Active Directory och den första administratörsanvändaren är medlem i gruppen lokala administratörer på Tableau Server-datorn.

## Förutsättningar

Innan du fortsätter med stegen i det här avsnittet ser du till att följande krav är uppfyllda enligt beskrivningen i [Installera och konfigurera Tableau Server](https://help.tableau.com/v0.0/server/sv-se/install_config_top.htm):

- [Installera TSM](https://help.tableau.com/v0.0/server/sv-se/setup.htm)
- [Aktivera och registrera Tableau Server](https://help.tableau.com/v0.0/server/sv-se/activate.htm)
- [Konfigurera initiala nodinställningar](https://help.tableau.com/v0.0/server/sv-se/config_general.htm)

När Tableau Server har initierats visas en sida där du kan skapa Tableau Server-administratören.

- Om du har konfigurerat ett lokalt identitetsarkiv under installationen ska du ange ett namn och lösenord som du vill använda.
- Om du konfigurerade ett LDAP- eller Active Directory-identitetsarkiv under installationen måste du ange ett användarkonto som är medlem i katalogen.
- Värdet `username` kan inte inkludera ett snabel-a (@) om inte användarnamnets suffix matchar den primära domänen för Tableau Server. Om Tableau Server till exempel ansluter till domänen ”myco.com” kan användarnamnet ”user@example.com@myco.com” inte användas.

Om du fjärrinstallerar måste du logga in på TSM på den fysiska dator där Tableau Server installeras, eller så kan du komma åt datorn på distans och köra kommandot tabcmd [initialuser](https://help.tableau.com/v0.0/server/sv-se/tabcmd_cmd.htm#initialu) från ett skal.

Du måste skapa det första administratörskontot för Tableau Server.

- Om du har konfigurerat ett lokalt identitetsarkiv under installationen ska du ange ett namn och lösenord som du vill använda.
- Om du konfigurerade ett LDAP- eller Active Directory-identitetsarkiv under installationen måste du ange ett användarkonto som är medlem i katalogen.
- Värdet `username` kan inte inkludera ett snabel-a (@) om inte användarnamnets suffix matchar den primära domänen för Tableau Server. Om Tableau Server till exempel ansluter till domänen ”myco.com” kan användarnamnet ”user@example.com@myco.com” inte användas.

Skapa den första användaren genom att köra följande `tabcmd`\-kommando:

`tabcmd initialuser --server http://localhost --username "<new-admin-username>"`

Exempel:

`tabcmd initialuser --server http://localhost --username "tableau-admin"`

Om du kör HTTP-protokollet på en annan port än 80 anger du porten efter värdnamnet, till exempel:  `--server http://localhost:8080`.

När du har kört kommandot uppmanas du att ange ett administratörslösenord.

## Nästa steg

När du har skapat administratörskontot för Tableau Server fortsätter du distributionen genom att gå igenom konfigurationsavsnitten i [Efter installationer](https://help.tableau.com/v0.0/server/sv-se/config_post_install.htm).