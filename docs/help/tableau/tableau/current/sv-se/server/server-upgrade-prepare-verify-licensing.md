---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c6139cc2ed7c9eba877f6cf60b8a5b0fea32a54d4271ec6de419226fc2069c0
title: Serveruppgradering – Verifiera licensstatus
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/current/server/sv-se/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bec46e4fc9933a9eb2f9f7ac577f471059877cc018e7f24f27d99c8fd2ddf5e7
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Serveruppgradering – Verifiera licensstatus

Innan du uppgraderar Tableau Server ska du granska de produktnycklar som är installerade och jämföra dem med produktnycklarna, samt slutdatum för underhåll och licens som anges i Tableau-kundportalen.

Det är viktigt att alla förfallo- och slutdatum som är kopplade till produktnycklar är aktuella innan du uppgraderar.

**Steg 1: Visa information om när licensen upphör att gälla**.

Kör följande kommando för att visa alla licenser som är installerade på installationen av Tableau Server:

tsm licenses list

Kommandot [tsm licenses list](https://help.tableau.com/current/server/sv-se/cli_licenses_tsm.htm#TSMLicenseList) returnerar alla licenser, var och en med ett antal fält. Vid uppgradering måste du anteckna två fält:

- Notera datumet i fältet LIC EXP för varje prenumerationslicens. LIC EXP visar det datum då licensen upphör att gälla och Tableau Server slutar fungera.
- Notera fältet MAINT EXP för varje beständig äldre nyckel. MAINT EXP visar det datum då underhållsavtalet för Tableau Server-distributionen upphör att gälla.

Steg 2: Jämför licensens förfallodatum från TSM med licenserna i [Tableau-kundportalen](http://customer.tableausoftware.com/).

**Steg 3: Uppdatera licenser vid behov**.

Om ditt TSM-underhållsdatum inte är aktuellt eller om utgångsdatumet inträffar snart eller inte är samma som det datum som anges i Tableau-kundportalen ska du förnya licensen.

Så här förnyar du licensen:

1. Om den dator på vilken du kör Tableau Server har konfigurerats för att ansluta till internet via en proxy för vidarebefordran följer du stegen i avsnittet [Konfigurera produktnyckelåtgärder med proxy för vidarebefordran](https://help.tableau.com/current/server/sv-se/activate_proxy.htm) innan du fortsätter.
2. Öppna TSM i en webbläsare:
    
    http://<tsm-computer-name>:8850
3. Klicka på **Konfiguration** och Licensiering och sedan på Uppdatera allt:
    
    ![Sidan för licenskonfiguration som visar en lista över Tableau Server-licenser och deras upphörandedatum.](/tableau/current/sv-se/server/sv-se/Img/licensing.png)

Om detta inte uppdaterar slutdatumet för underhåll eller utgångsdatumet men fler aktuella slutdatum visas i Tableau-kundportalen ska du kontakta [Tableaus tekniska support](http://www.tableau.com/sv-se/support/request).

Återställningen av produktnyckeln kommer att ingå i uppgraderingsprocessen.

Fortsätt till [Serveruppgradering – verifiera konton](https://help.tableau.com/current/server/sv-se/server-upgrade-prepare-verify-accounts.htm).