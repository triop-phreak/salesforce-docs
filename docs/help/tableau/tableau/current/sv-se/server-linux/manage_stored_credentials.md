---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bab0b7054d9f34e3a6640b4ca72e8902d429b2b09285914cdeae02a51f2eda1f
title: Hantera inloggningsuppgifter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/manage_stored_credentials.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/manage_stored_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1bccd3153bc2733282a997cc9990b422d3eb84e7b5a1d7e3b6f6d3b2f93f795
description: Manage saved credentials for data connections on your account settings page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera sparade inloggningsuppgifter för dataanslutningar

Sparade inloggningsuppgifter låter dig ansluta till en datakälla utan att bli tillfrågad efter dem. Inloggningsuppgifterna som sparas för din anslutning kan vara OAuth-åtkomsttoken eller andra inloggningsuppgifter såsom användarnamn och lösenord. Du kan hantera sparade inloggningsuppgifter på sidan med kontoinställningar.

Om din serveradministratör har tillåtit att du sparar referenser på Tableau Server kan du hitta och hantera dem i avsnittet Sparade inloggningsuppgifter på sidan Mina kontoinställningar. Om du inte ser avsnittet Sparade inloggningsuppgifter kan du kontakta din administratör och be honom eller henne att tillåta att du sparar inloggningsuppgifter. Du hittar mer information i [Tillåta sparade åtkomsttoken](https://help.tableau.com/current/server/sv-se/allow_saved_tokens.htm).

**Obs!** Du kan fortfarande bli ombedd att autentisera dig när du redigerar Tableau Prep-flöden på webben.

## Testa anslutningar med sparade inloggningsuppgifter

Om kopplingen har stöd för testfunktioner kan du testa anslutningen med sparade inloggningsuppgifter.

1. Visa sidan Kontoinställningar medan du är inloggad på Tableau Server eller Tableau Cloud.
2. I avsnittet Sparade inloggningsuppgifter klickar du på testlänken bredvid den sparade anslutning som du vill testa.

Det här testet bekräftar att Tableau Cloud eller Tableau Server kan komma åt ditt konto med motsvarande sparade inloggningsuppgifter. Om testet lyckas, men du fortfarande inte kan komma åt data via den här hanterade anslutningen, kontrollerar du att inloggningsuppgifterna du angav för den här anslutningen har behörighet att komma åt dessa data.

Om du till exempel skapade anslutningen av misstag med ditt personliga Gmail-konto och använder ett annat konto för att komma åt en Google Analytics-databas, måste du ta bort de sparade inloggningsuppgifterna och logga in med rätt Gmail-konto.

## Uppdatera sparade inloggningsuppgifter

Vi rekommenderar att du uppdaterar dina sparade inloggningsuppgifter för att garantera oavbruten dataåtkomst till befintligt Tableau-innehåll efter att en anpassad OAuth-klient har konfigurerats för din plats. För att uppdatera sparade inloggningsuppgifter kan du ta bort tidigare sparade inloggningsuppgifter för en specifik anslutning och sedan lägga till dem igen.

När du lägger till sparade inloggningsuppgifter igen får både nytt och befintligt Tableau-innehåll åtkomst till data med den anpassade OAuth-klienten som har konfigurerats av din serveradministratör. Mer information om anpassade OAuth-klienter finns i [Konfigurera anpassad OAuth för en plats](https://help.tableau.com/current/server-linux/sv-se/protected_auth.htm#custom_oauth_server).

1. Logga in på Tableau Server och gå till sidan Mina kontoinställningar.
2. Gör följande under Sparade inloggningsuppgifter för datakällor:
    
    1. Klicka på Ta bort bredvid de sparade inloggningsuppgifterna för en anslutning.
    2. Klicka på Lägg till bredvid samma koppling och följ anvisningarna för att 1) ansluta till den anpassade OAuth-klienten din platsadministratör informerade dig om och 2) spara de senaste inloggningsuppgifterna.

## Rensa alla sparade inloggningsuppgifter

När du väljer Rensa alla sparade inloggningsuppgifter tas följande objekt bort från ditt användarkonto:

- Alla sparade inloggningsuppgifter för anslutningar som är lagrade på ditt konto.
    
    **Varning:** Om någon av dessa sparade inloggningsuppgifter lagras med publicerade arbetsböcker eller datakällor tas även åtkomsten till datakällan bort från dessa platser. I praktiken är det som att ”byta lås” där de berörda sparade inloggningsuppgifterna används.
- Lösenord som du har använt för att komma åt publicerade dataextrakt eller arbetsböcker som ansluter till dem.

## Ta bort sparade inloggningsuppgifter

För att ta bort Tableaus åtkomst till data ska radera de associerade sparade inloggningsuppgifterna för dessa data, från ditt konto. När du har tagit bort inloggningsuppgifterna måste du logga in till data nästa gång du vill komma åt dem. Då skapas nya sparade inloggningsuppgifter.

Administratören kan välja att alla användare ska använda samma delade inloggningsuppgifter för att ansluta till en datakälla. Om så är fallet kopplas de sparade inloggningsuppgifterna till dataanslutningen för alla användare, och de visas sedan inte under Sparade inloggningsuppgifter på sidan Kontoinställningar.

**Obs!** Om du använder Tableau Server och inte kan ta bort sparade inloggningsuppgifter frågar du administratören om denne har avmarkerat alternativet Allow users to save data source access tokens (Tillåt användare att spara datakällans åtkomsttoken) i serverinställningarna.