---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6461081324aadafe9c4129dcc3baedf33504a8b4630d1584da153e2866cdd00f
title: Uppdatera produktnyckelns förfallodatum och attribut
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/license_refresh.md
canonical_url: https://help.tableau.com/current/server/sv-se/license_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 442beb3bd35620bb85945a8e7ff4bf1d80a4264bada3b9aaf4246fd13120859d
description: Refresh the expiration date and attributes of a Tableau Server product key.
---
[Hoppa till huvudinnehåll](#main-content)

# Uppdatera produktnyckelns förfallodatum och attribut

När Server ATR och Updateable Subscription Licensing (USL) används behöver du inte uppdatera produktnyckeln vid köp av en ny prenumerationsperiod eller när roller och/eller funktioner läggs till i din driftsättning. Detta beror på att USL-produktnycklar kan uppdateras för att återspegla ändringar i din Tableau Server\-licenskapacitet, -funktion och -prenumerationsperiod över tid samt att Server ATR uppdaterar produktnycklar automatiskt åt dig som en bakgrundsprocess.

**Obs!** Om du nyligen har aktiverats för USL tillsammans med en prenumerationsförnyelse kan licensen inte uppdateras enligt beskrivningen häri. Se istället Tableau-kundportalen för den nya USL-kompatibla produktnyckeln som måste aktiveras inom din driftsättning. Se [Aktivera och registrera Tableau Server](https://help.tableau.com/current/server/sv-se/activate.htm) . De ursprungliga produktnycklarna har inte förnyats och bör inte längre användas i din driftsättning.

Om du inte använder Server ATR kan du uppdatera produktnycklarna manuellt. Om du uppdaterar produktnyckeln för en prenumeration (period) före förfallodatumet så ändras inte produktnyckeln, men däremot förfallodatumet. Detta kan orsaka en obalans mellan de produktnycklar som anges i Tableaus kundportal och de som anges i produktnyckellistan för Tableau Server TSM. Produktnyckeln ändras vid förfallodatumet eller strax därefter. Om en produktnyckel för en prenumeration (tidsbegränsad) inte uppdateras och har upphört slutar Tableau att fungera och du måste aktivera en ny produktnyckel via Tableau-kundportalen för att ge installationen av Tableau Server en ny licens oavsett om du använder Server ATR eller manuella aktiveringsmetoder.

Om produktnyckeln däremot är beständig (äldre) och underhållsperioden för nyckeln har gått ut fungerar Tableau fortfarande, men du måste förnya underhållsplanen för att få åtkomst till uppgraderingar. Om du inte använder Server ATR när du förnyar underhållsperioden måste du uppdatera den befintliga produktnyckeln för att uppdatera dess utgångsdatum för underhåll. Produktnyckeln ändras aldrig. Mer information om olika produktnyckeltyper och associerade licenser finns i [tsm licenses list](https://help.tableau.com/current/server/sv-se/cli_licenses_tsm.htm#TSMLicenseList)

**Obs**! I det här avsnittet beskrivs hur du uppdaterar utgångsdatumet för Tableau Server, Advanced Management och Data Management. Information om hur du uppdaterar underhållsdatumet på Tableau Desktop finns i [Uppdatera produktnyckeln](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_automate.htm#refresh-the-product-key-tableau-desktop-only) i distributionsguiderna för Tableau Desktop and Tableau Prep.

## Innan du börjar

Verifiera utgångsdatumet för dina licenser. Du kan visa utgångsdatumet genom att följa TSM-webbgränssnittsproceduren nedan eller genom att köra [tsm licenses list](https://help.tableau.com/current/server/sv-se/cli_licenses_tsm.htm#TSMLicenseList) i CLI.

- Jämför datumet med det datum som visas i [Tableau-kundportalen](http://customer.tableausoftware.com/).
- Om portalen inte visar det förväntade datumet så kontakta [Kundframgångar](https://www.tableau.com/sv-se/support/customer-success).
- Om du vill förnya en licens går du till webbsidan för [Tableau-förnyelse](https://www.tableau.com/sv-se/support/renew).

Kontakta [Tableau-support](https://www.tableau.com/sv-se/support) om TSM-datumet inte stämmer överens med datumet som visas i Tableau-kundportalen och följande uppdatering misslyckas.

**Obs!** För att uppdatera produktnyckeln i en offline-miljö ska du öppna Tableau-kundportalen för att få aktiverings-ID offline för den senaste förnyelsen. Sedan kan du aktivera den. Mer information om offline-aktivering finns i [Aktivera Tableau Server offline](https://help.tableau.com/current/server/sv-se/activate_off.htm) Aktivera alla produktnycklar innan du startar Tableau Server. Annars kan vissa användare bli olicensierade.

1. Om den dator på vilken du kör Tableau Server har konfigurerats för att ansluta till internet via en proxy för vidarebefordran följer du stegen i avsnittet [Konfigurera produktnyckelåtgärder med proxy för vidarebefordran](https://help.tableau.com/current/server/sv-se/activate_proxy.htm) innan du fortsätter.
2. Öppna TSM i en webbläsare:
    
    https://<tsm-computer-name>:8850
3. Klicka på **Konfiguration** och Licensiering och sedan på Uppdatera allt:
    
    ![En licensieringssida med knappen Uppdatera allt markerad.](/tableau/current/sv-se/server/sv-se/Img/licensing-refresh.png)

1. Öppna en kommandotolk som administratör på den ursprungliga noden (noden där TSM är installerad).
2. Kör följande kommando:
    
    `tsm licenses refresh`