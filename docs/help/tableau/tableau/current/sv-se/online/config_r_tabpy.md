---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f50e9e5c3a71658799550e2c9fd33161f2afec84acddda805c123ca90a3a00a
title: Konfigurera anslutningar med analystillägg
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/online/sv-se/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b035172c19d05374e74f569b1de6ecae0794b547d3cb5075b2c2f8a9de5cb51b
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera anslutningar med analystillägg

Analystillägg låter dig utöka Tableaus dynamiska beräkningar i en arbetsbok med språk som R och Python, med Einstein Discovery samt med andra externa verktyg och plattformar. Med de här inställningarna för slutpunkter kan du konfigurera analystillägg på din plats i Tableau Cloud. Mer information finns i [API för Analytics-tillägg](https://tableau.github.io/analytics-extensions-api/).

Mer information om användarscenarier och konfigurering av analysanslutningar i Tableau Desktop eller för webbredigering finns i [Pass-uttryck med Analytics-tillägg](https://help.tableau.com/current/pro/desktop/sv-se/r_connection_manage.htm)i _Hjälp för Tableau Desktop och webbredigering_.

**Obs!** Från och med juni 2021 kan du skapa flera analystilläggsanslutningar för en webbplats, inklusive flera anslutningar för samma typ av tillägg (du är för närvarande begränsad till ett enda Einstein Discovery-analystillägg för respektive webbplats). Mer information finns i [Tableau Cloud-versionsinformation](https://help.tableau.com/current/online/sv-se/whatsnew_online.htm#2021-2-multiple-analytics-ext-per-TOLsite).

I detta ämne beskrivs hur du konfigurerar platser på Tableau Cloud med analystillägg.

## Säkerhetskrav och konfiguration

För ökad säkerhet kräver Tableau Cloud en krypterad kanal och autentiserad åtkomst till de externa tjänster som används för analystillägg.

### Certifikat

Servern som kör den externa tjänsten för analystillägg måste konfigureras med ett giltigt TLS/SSL-certifikat från en betrodd tredje parts certifikatutfärdare (CA). Tableau Cloud kommer inte att upprätta en anslutning med externa servrar som är konfigurerade med ett självsignerat certifikat, ett certifikat från en privat PKI eller ett certifikat som inte är betrott av en etablerad tredje parts CA.

### Konfiguration av brandvägg i godkännandelista

Många organisationer använder en brandvägg som kräver undantag från säkerhetslistan för kända värdar utanför nätverket. I detta scenario måste du ange två Tableau Cloud-IP-adresser som undantag. De Tableau Cloud-IP-adresser som används för anslutningar till analystilläggsservrar är `44.224.205.196` och `44.230.200.109`.

## Konfigurera inställningar för analystillägg

1. Logga in på Tableau Cloud som platsadministratör.
2. Klicka på Inställningar.
3. Klicka på fliken Tillägg på sidan Inställningar och bläddra till Analystillägg.
4. Välj Aktivera analystillägg för webbplats.
5. Klicka på Skapa ny anslutning.
6. I dialogrutan Ny anslutning klickar du på den anslutningstyp du vill lägga till och anger sedan konfigurationsinställningar för analystjänsten:
    
    ![Dialogrutan Ny anslutning visas med fyra alternativ för val av anslutningstyp: TabPy, Einstein Discovery, RServe och API för analystillägg.](/tableau/current/sv-se/online/sv-se/Img/analytics-extension-site-cx-type.png)
7. Vilka alternativ du måste konfigurera beror på vilken typ av anslutning du väljer:
    
    - För en Einstein Discovery-anslutning klickar du på Aktivera.
    - Ange följande information för anslutningar till TabPy, Rserve och Analytics Extensions API:
        - Anslutningsnamn: Ange vilken servertyp du ansluter till. RSERVE har stöd för anslutningar till R med Rserve-paketet. TABPY har stöd för anslutningar till Python med TabPy eller till andra analystillägg.
        - Kräv SSL: Välj det här alternativet för att kryptera anslutningen till analystjänsten. Om du anger en `HTTPS`\-URL i fältet Värdnamn måste du välja det här alternativet.
        - Värdnamn: Ange namnet på den dator eller den URL där analystjänsten körs. Det här fältet är skiftlägeskänsligt.
        - Port: Ange en port för tjänsten.
        - Logga in med användarnamn och lösenord: Välj det här alternativet för att ange det användarnamn och lösenord som används för att autentisera till analystjänsten.
    
    **Viktigt:** Från och med version 2026.3.0 använder nya Rserve-anslutningar HTTP som standard i stället för TCP.Du kan fortfarande konfigurera Rserve-anslutningar över TCP, och även om det för närvarande inte finns något utfasningsdatum för TCP-anslutningar så _kommer_ de så småningom att bli inaktuella.
    
    När de har blivit inaktuella krävs HTTP för alla anslutningar till Rserve.Vi rekommenderar att du migrerar befintliga Rserve TCP-anslutningar till HTTP innan de blir inaktuella.Om du gör det nu behöver du inte göra några ytterligare ändringar när Rserve TCP väl blivit inaktuellt.Mer information om hur du växlar en befintlig Rserve-anslutning från TCP till HTTP finns i
8. Klicka på Spara.

### Redigera eller ta bort en anslutning till ett analystillägg

Om du vill redigera eller ta bort en konfiguration går du till Analystillägg på fliken Tillägg för din plats.

![Ikonerna för redigering och radering är markerade i alternativen för analystillägg.](/tableau/current/sv-se/online/sv-se/Img/analytics-extension-edit-delete.png)

Klicka på ikonen Redigera eller Ta bort och följ anvisningarna för att ändra konfigurationen.

## Skriptfel

Tableau kan inte verifiera att arbetsböcker som använder ett analystillägg återges korrekt på Tableau Cloud. Det kan finnas scenarier där ett obligatoriskt statistiskt bibliotek är tillgängligt på en användares dator men inte på analysutökningsinstansen som Tableau Cloud använder.

En varning visas om du publicerar en arbetsbok med vyer som använder ett analystillägg.

Det här arbetsbladet innehåller externa skript som inte kan visas på målplattformen förrän administratören konfigurerar en anslutning till den externa tjänsten.

## Andra artiklar i det här avsnittet