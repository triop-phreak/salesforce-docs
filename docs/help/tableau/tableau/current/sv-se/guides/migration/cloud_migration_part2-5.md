---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 289e5be1e5de74e086a155ab0cf812e3885c2fa5180d9301f7ee4bd753dd35be
title: Migrera virtuella anslutningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/guides/migration/cloud_migration_part2-5.md
canonical_url: https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2-5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aea8c8c3f3057f0217e94202e1e92b94450c8267bfa2feecbc0bfa21e2cbec1a
description: Du är i Guide till manuell migrering för Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Migrera virtuella anslutningar

Du är i [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm). I den här guiden beskrivs hur du migrerar Tableau Server-distributioner med färre än 100 användare manuellt till Tableau Cloud.

Om din organisation förlitar sig på virtuella anslutningar i Tableau Server måste du migrera dem innan du fortsätter. Om du inte har konfigurerat virtuella anslutningar för Tableau Server hoppar du över den här proceduren.

Att migrera virtuella anslutningar från Tableau Server till Tableau Cloud är en manuell process. Du måste återskapa den virtuella anslutningen (eller den publicerade datakällan och virtuella anslutningen) på din Tableau Cloud-plats, ersätta datakällan i varje arbetsbok med den nya virtuella anslutningen och sedan kopiera/klistra in eventuella beräkningsformler från den ursprungliga arbetsbokens datakälla till den uppdaterade.

**Steg 1: Återskapa och testa den virtuella anslutningen på Tableau Cloud**

Se [Skapa en virtuell anslutning](https://help.tableau.com/current/online/sv-se/dm_vconn_create_conn.htm).

**Steg 2: Återskapa publicerade datakällor som skapats med den virtuella anslutningen**

Du måste återskapa alla publicerade datakällor som använder de virtuella anslutningarna:

1. Följ proceduren som anges på [Använda en virtuell anslutning](https://help.tableau.com/current/online/sv-se/dm_vconn_use.htm).
2. [Skapa en publicerad datakälla](https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources.htm) i Tableau Cloud så att den exakt speglar den ursprungliga Server-datakällan. Följande detaljer måste stämma överens:
    - Alla fält i den ursprungliga datakällan måste finnas i den nya datakällan
    - Fältnamn: skiftläge måste också stämma överens
    - Mått och dimension måste mappas från originalet till nya fält
    - Standardinställningar för fält. Se [Redigera standardinställningarna för fält](https://help.tableau.com/current/pro/desktop/sv-se/datafields_fieldproperties.htm).
3. Notera om Tableau Bridge krävs för datakällan.

**Steg 3: Uppdatera arbetsböcker för att ersätta tidigare datakällor**

Genomför följande procedur från Tableau Desktop för varje arbetsbok som du vill migrera till Tableau Cloud:

1. Logga in på Tableau Server, gå till arbetsboken som du migrerar och ladda sedan ner arbetsboken.
2. I arbetsboken väljer du **Arkiv > Stäng**. Stäng inte Tableau Desktop.
3. Logga ut från Tableau Server: **Server > Inloggad på http://exempel > Logga ut**. Du får en varning om att logga ut när du är ansluten till Tableau Server. Klicka på **OK**.
4. Logga in på Tableau Cloud: **Server > Logga in > Tableau Cloud**.
5. Från startskärmen väljer du arbetsboksfilen för att öppna den igen.
    
    Du får två felmeddelanden som säger att _Det gick inte att slutföra åtgärden_. Stäng felmeddelandena. När kalkylbladet öppnas visas meddelandet _Kalkylblad ej tillgängligt_. Redigera inte anslutningen från huvudfönstret.
6. Om du redan har skapat en ny publicerad datakälla hoppar du till steg 8. Annars uppdaterar du datakällan genom att gå till **Data > Ny datakälla.**
    
    - Gå till den nya virtuella anslutningen som du skapade för den här arbetsboken och klicka sedan **Anslut**.
    - Öppna den ursprungliga Tableau Server-arbetsboken och kopiera formlerna. Klistra in formlerna i den uppdaterade Cloud-arbetsboken.
7. Skapa en ny datakälla som exakt matchar den tidigare datakällan. Fältnamn måste matcha varandra exakt.
8. Ersätt datakälla: Högerklicka på datakällan som du just skapade på fliken Data och klicka sedan **Ersätt datakälla**. I **Ersätt datakälla** anger du rätt källa under **Ersättning** och klickar sedan på **OK**.
9. Högerklicka på den gamla datakällan och välj **Stäng**.
10. Publicera datakällorna:
    - Separat till Tableau Cloud, välj **Publicera > Datakälla > Datakällans namn**.
    - Inbäddad i arbetsboken, välj **Publicera > Arbetsbok**.

## Arbetsflöde för migrering

Den här guiden är ordnad i en stegvis process för migreringen till Tableau Cloud:

1. [Planera migreringen](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part1.htm)
2. [Skapa och konfigurera en Tableau Cloud-plats](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2.htm)
3. **Du är här**: Migrera virtuella anslutningar
4. [Migrera datakällor, arbetsböcker och Prep-flöden till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part3.htm#clou)
5. [Återskapa uppdateringsscheman för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part4.htm)
6. [Konfigurera behörighet och innehållsåtkomst för migrerade användare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part5.htm)
7. [Lägg till återstående användare till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part6.htm)
8. [Checklista för migrering av slutanvändare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part7.htm)