---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9adaa2e8a1f384b700eb4318381ca317390bc4560c32bcd612477dd6851c3846
title: Konfigurera anslutningar med analystillägg
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e69812411f6aa83e74a5945c84d68a2ef1ca1dcd29d849ea2239baa6a2e709f6
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera anslutningar med analystillägg

Tableau har stöd för en uppsättning funktioner som användarna kan använda för att skicka uttryck till analystillägg för integrering med R, Python och Einstein Discovery.

**Obs!** Du kan använda R- och Python-skript för att utföra komplexa rensningsåtgärder i dina Tableau Prep-flöden, men konfiguration och funktionalitet som stöds kan vara annorlunda. För information se [Använd R- och Python-skript i ditt flöde](https://help.tableau.com/current/prep/sv-se/prep_scripts.htm) i hjälpen för Tableau Prep.

Detta ämne beskriver hur du konfigurerar webbplatser på Tableau Server med analystillägg.

Eftersom Tableau Server tillhandahåller en autentiseringsmekanism kan det vara säkrare att exponera analystilläggsfunktionalitet för användare via Tableau Server än i Tableau Desktop.

Mer information om användarscenarier och konfigurering av Tableau Desktop eller Tableau Cloud finns i [Lägga till uttryck med analystillägg](https://help.tableau.com/current/pro/desktop/sv-se/r_connection_manage.htm) i _Hjälp om Tableau Desktop och webbredigering_.

Konfigurationsstegen i den här artikeln är specifika för arbetsböcker. För information om hur du kan använda R- och Python-skript för att integrera prediktiva modelleringsdata i ditt flöde, se [Använd R- och Python-skript i ditt flöde](https://help.tableau.com/current/prep/sv-se/prep_scripts.htm) i _Tableau Prep-hjälpen_.

## Server-SSL

För att konfigurera SSL för analysändelser måste du installera ett giltigt certifikat på datorn som kör Tableau Server. Certifikatet måste vara betrott av datorn som kör Tableau Server. Fältet för certifikatämne eller en av SAN-posterna på måste exakt matcha URI:n för tjänstekonfigurationen för analystillägg.

## Aktivera analystillägg

Innan du konfigurerar tillägg måste du aktivera analystillägg för hela servern.

1. [Logga in till administrationsdelen av Tableau Server](https://help.tableau.com/current/server-linux/sv-se/sign_in_server_admin.htm).
    - Om du bara har en enda webbplats (standard) på din server klickar du på Inställningar och går sedan till steg 2.
    - Om du har flera webbplatser på din server:
        1. Klicka på Hantera alla platser under Alla platser.
        2. Klicka på fliken Tillägg.
2. Bläddra till Analytics-tillägg, välj Aktivera Analytics-tilläggoch klicka sedan på Spara.
    
    ![Alternativ för analystillägg visas med kryssrutan Aktivera analystillägg markerad.](/tableau/current/sv-se/server-linux/sv-se/Img/analytics-extension-server.png)

## Konfigurera inställningar för analystillägg

1. [Logga in till administrationsdelen av Tableau Server](https://help.tableau.com/current/server-linux/sv-se/sign_in_server_admin.htm).
2. Klicka på fliken Tillägg på sidan Inställningar och bläddra till Analystillägg. (På flerplatsdistributioner av Tableau Server navigerar du till den webbplats där du vill konfigurera analystillägg och klickar sedan på Inställningar\>Tillägg.)
3. **Endast flerplatsdistributioner**: du måste aktivera Analytics-tillägg på respektive webbplats. Under Analytics-tillägg väljer du Aktivera analystillägg för webbplats.
4. Under Analytics-tillägg klickar du på Skapa ny anslutning.
5. I dialogrutan Ny anslutning klickar du på den anslutningstyp du vill lägga till och anger sedan konfigurationsinställningar för analystjänsten:
    
    ![Dialogrutan Ny anslutning visas med fyra alternativ för val av anslutningstyp: TabPy, Einstein Discovery, RServe och API för analystillägg.](/tableau/current/sv-se/server-linux/sv-se/Img/analytics-extension-site-cx-type.png)
6. Vilka alternativ du måste konfigurera beror på vilken typ av anslutning du väljer:
    
    - För en Einstein Discovery-anslutning klickar du på Aktivera.
    - Ange följande information för anslutningar till TabPy, Rserve och Analytics Extensions API:
        - Anslutningsnamn (obligatoriskt): Ange vilken servertyp du ansluter till. RSERVE har stöd för anslutningar till R med Rserve-paketet. TABPY har stöd för anslutningar till Python med TabPy eller till andra analystillägg.
        - Kräv SSL (rekommenderas): Välj det här alternativet för att kryptera anslutningen till analystjänsten. Om du anger en `HTTPS`\-URL i fältet Värdnamn måste du välja det här alternativet.
        - Värdnamn (obligatoriskt): Ange namnet på den dator eller den URL där analystjänsten körs. Det här fältet är skiftlägeskänsligt.
        - Port (obligatoriskt): Ange en port för tjänsten.
        - Logga in med användarnamn och lösenord (rekommenderas): Välj det här alternativet för att ange det användarnamn och lösenord som används för att autentisera till analystjänsten.
    
    **Viktigt:** Från och med version 2026.3.0 använder nya Rserve-anslutningar HTTP som standard i stället för TCP.Du kan fortfarande konfigurera Rserve-anslutningar över TCP, och även om det för närvarande inte finns något utfasningsdatum för TCP-anslutningar så _kommer_ de så småningom att bli inaktuella.
    
    När de har blivit inaktuella krävs HTTP för alla anslutningar till Rserve.Vi rekommenderar att du migrerar befintliga Rserve TCP-anslutningar till HTTP innan de blir inaktuella.Om du gör det nu behöver du inte göra några ytterligare ändringar när Rserve TCP väl blivit inaktuellt.Mer information om hur du växlar en befintlig Rserve-anslutning från TCP till HTTP finns i
7. Klicka på Skapa.

### Redigera eller ta bort en anslutning till ett analystillägg

Om du vill redigera eller ta bort en konfiguration går du till Analystillägg på fliken Tillägg för din plats.

![Ikonerna för redigering och radering är markerade i alternativen för analystillägg.](/tableau/current/sv-se/server-linux/sv-se/Img/analytics-extension-edit-delete.png)

Klicka på ikonen Redigera eller Ta bort och följ anvisningarna för att ändra konfigurationen.

## Kundkrav: Mellanliggande certifikatkedja för extern Rserve-tjänst

Du måste installera en fullständig certifikatkedja på Tableau Desktop\-datorer (Windows och Mac) som ansluter till en extern Rserve-anslutning via Tableau Server. Det här kravet beror på hur Rserve hanterar handskakningen vid säkra anslutningar.

Det räcker inte att importera ett rotcertifikat på Tableau Desktop. Hela certifikatkedjan måste importeras till klientdatorn.

## Skriptfel

Tableau kan inte verifiera att arbetsböcker som använder ett analystillägg återges korrekt på Tableau Server. Det kan finnas scenarier där ett obligatoriskt statistiskt bibliotek är tillgängligt på en användares dator men inte på analysutvidgningen som Tableau Server använder.

En varning visas om du publicerar en arbetsbok med vyer som använder ett analystillägg.

Det här arbetsbladet innehåller externa skript som inte kan visas på målplattformen förrän administratören konfigurerar en anslutning till den externa tjänsten.

## Bestämma användning av analystillägg

Från och med version 2021.2 kartläggs tilläggskonfigurationer för analys på arbetsboksnivå. Detta gör att administratörer kan använda anpassade vyer för att fråga Tableau-lagringsplatsen och avgöra vilka arbetsböcker som använder vilka tillägg, samt hur ofta de används.

För att göra detta måste du ansluta arbetsbokens anslutningstabell till tabeller som visar arbetsbokens användning. För mer information om hur du skapar och använder anpassade administrativa vyer, se [Samla in data med Tableau Server-lagringsplatsen](https://help.tableau.com/current/server-linux/sv-se/perf_collect_server_repo.htm) och [Skapa anpassade administratörsvyer](https://help.tableau.com/current/server-linux/sv-se/adminview_postgres.htm).

## Andra artiklar i det här avsnittet