---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49fc727789ad3aea22945fbc3c77cc5bdcbc488fa202a77133ac005ca399c7d0
title: tsm licenses
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/cli_licenses_tsm.md
canonical_url: https://help.tableau.com/current/server/sv-se/cli_licenses_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfaef0eeb7ac7ffa856e6030d4bf493ef35e02d78580202c32ed1244c678d527
description: Reference for tsm licenses commands to activate, deactivate, and manage Tableau Server product keys.
---
[Hoppa till huvudinnehåll](#main-content)

# tsm licenses

Du kan använda `tsm licenses` licenskommandon för att hantera serverlicensaktiviteter som att aktivera eller inaktivera en Tableau Server\-produktnyckel online eller offline, samt hämta associerade filer för offline-aktivering eller -inaktivering.

- [tsm licenses activate](#TSMActivate)
- [tsm licenses atr-configuration get](#TSMAtr-configuration-get)
- [tsm licenses atr-configuration set](#TSMAtr-configuration-set)
- [tsm licenses deactivate](#TSMDeactivate)
- [tsm licenses get-offline-activation-file](#TSMActivateFile)
- [tsm licenses get-offline-deactivation-file](#TSMDeactivateFile)
- [tsm licenses list](#TSMLicenseList)
- [tsm licenses refresh](#TSMLicenseRefresh)

## tsm licenses activate

Aktiverar en Tableau Server\-produktnyckel

Om den dator på vilken du kör Tableau Server har konfigurerats för att ansluta till internet via en proxy för vidarebefordran följer du stegen i avsnittet [Konfigurera produktnyckelåtgärder med proxy för vidarebefordran](https://help.tableau.com/current/server/sv-se/activate_proxy.htm) innan du kör det här kommandot.

### Synopsis

`tsm licenses activate --license-key <product-key> [global options]`

### Alternativ

\-f, --license-file <file.tlf>

Krävs vid offline-aktivering.

Anger licensfilen (.tlf) som används för offline-aktivering.

\-k, --license-key <product-key>

Krävs vid aktivering av en giltig produktnyckel.

Anger den produktnyckel som ska användas för online-aktivering.

\-t, --trial

**Obs**! Det här alternativet är endast tillgängligt i versioner före 2023.3.0. Kontakta din kontorepresentant för testlicenser med senare versioner.

Krävs vid aktivering av en utvärderingslicens.

Aktivera licensen för utvärderingsversionen.

## tsm licenses atr-configuration get

Visar varaktigheten för Serverauktorisering att köra (ATR). ATR-varaktigheten är så länge som Tableau Server är auktoriserat att köra innan licensen måste förnyas.

### Synopsis

`tsm licenses atr-configuration get --duration [global options]`

### Alternativ

\--duration

Visar auktorisering att köra (ATR) i sekunder. Till exempel 432 000 (5 dagar).

## tsm licenses atr-configuration set

Anger varaktigheten för Serverauktorisering att köra (ATR). ATR-varaktigheten är så länge som Tableau Server är auktoriserat att köra innan licensen måste förnyas.

### Synopsis

`tsm licenses atr-configuration set --duration <duration_in_seconds> [global options]`

### Alternativ

\--duration <varaktighet\_i\_sekunder>

Anger varaktighet för auktorisering att köra (ATR) i sekunder. Till exempel 432 000 (5 dagar).

## tsm licenses deactivate

Inaktiverar en Tableau Server\-produktnyckel antingen online eller offline.

Om den dator på vilken du kör Tableau Server har konfigurerats för att ansluta till internet via en proxy för vidarebefordran följer du stegen i avsnittet [Konfigurera produktnyckelåtgärder med proxy för vidarebefordran](https://help.tableau.com/current/server/sv-se/activate_proxy.htm) innan du kör det här kommandot.

### Synopsis

`tsm licenses deactivate --license-key <product-key> [global options]`

### Alternativ

\-f, --license-file <return\_file.tlr>

Krävs vid offline-inaktivering.

Anger licensfilen (.tlf) som används för offline-inaktivering.

\-k, --license-key <product-key>

Krävs vid inaktivering av en produktnyckel.

Anger den produktnyckel som ska användas för online-inaktivering.

## tsm licenses get-offline-activation-file

Generera en offline-aktiveringsfil som ska användas för att aktivera Tableau Server\-offline. Du kan läsa mer i [Aktivera Tableau Server offline](https://help.tableau.com/current/server/sv-se/activate_off.htm).

**Obs!** Du kan bara aktivera en produktnyckel åt gången om du inte använder körningsauktorisering för servern. Med körningsauktorisering för servern kan du tillhandahålla en kommaseparerad lista med produktnycklar i offlineaktiveringsfilen för att samtidigt aktivera flera produktnycklar.

### Synopsis

`tsm licenses get-offline-activation-file --license-key <product-key> --output-dir <path> [global options]`

### Alternativ

\-k, --license-key <product-key>

Obligatoriskt.

Anger den produktnyckel som ska användas för offline-aktivering.

\-o, --output-dir <path>

Obligatoriskt.

Den plats där offline-aktiveringsfilen skulle sparas. Platsen måste existera.

## tsm licenses get-offline-deactivation-file

Generera en offline-inaktiveringsfil som ska användas för att inaktivera Tableau Server\-offline. Du kan läsa mer i [Inaktivera Tableau Server offline](https://help.tableau.com/current/server/sv-se/deactivate_off.htm).

### Synopsis

`tsm licenses get-offline-deactivation-file --license-key <product-key> --output-dir <path> [global options]`

### Alternativ

\-k, --license-key <product-key>

Obligatoriskt.

Anger den produktnyckel som ska användas för offline-inaktivering.

\-o, --output-dir <path>

Obligatoriskt.

Den befintliga platsen där offline-inaktiveringsfilen skulle sparas.

## tsm licenses list

Skapar en lista med de licenser som är aktiverade på Tableau Server-distributionen.

En server med fem Creator-licenser, fem Explorer-licenser, 100 Viewer-licenser och Data Management skulle till exempel ge kommandoutdata som liknar följande:

![Lista över fyra Tableau-licenser och information om deras utgångsdatum.](/tableau/current/sv-se/server/sv-se/Img/license_list.png)

Följande fält returneras:

- **NYCKEL**: En globalt unik sträng med 16 tecken som identifierar licensen.
- **TYP**: Beskriver typen av licens
    - Löptid: Licenser med löptid länkas till ett prenumerationsschema och måste förnyas. Utgångsdatumet anges under fältet LIC EXP.
    - Evig: Eviga licenser köps en gång och behöver inte förnyas. De måste dock uppdateras för att uppdatera MAINT EXP eller underhållets utgångsdatum.
    - Kärnor: Kärnlicenser är licenser som länkas till antalet kärnor på de datorer som kör specifika Tableau Server-tjänster. Kärnlicenser erbjuder en gästanvändare tillgång till vyer på servern eller som finns inbäddade på andra webbservrar. Kärnlicenser tillåter även obegränsade användare av Explorer och Viewer (Visare).
- **CREATOR**: Antalet Creator-licenser som har utfärdats till Tableau Server-driftsättningen.
- **EXPLORER**: Antalet Explorer-licenser som har utfärdats till Tableau Server-driftsättningen.
- **VIEWER (Visare)**: Antalet licenser för Viewer (Visare) som har utfärdats till Tableau Server-driftsättningen.
- **DATA MANAGEMENT**: Tableau Server licensieras med Data Management (`True`/`False`). Läs mer i [Om Data Management](https://help.tableau.com/current/server/sv-se/dm_overview.htm).
- **GÄSTÅTKOMST**: Tableau Server är licensierat för en gästanvändare. Se [Gästanvändare](https://help.tableau.com/current/server/sv-se/users_guest.htm). Möjligheten att kunna nyttja en gästanvändare kräver kärnlicenser. Se fältet TYPE.
- **LIC EXP**: Det datum då licensen löper ut och Tableau Server slutar fungera. Licenser med löptid löper ut. Se fältet TYPE. Besök Tableaus [kundportal](https://customer.tableausoftware.com/) för att uppdatera licenserna.
- **MAINT EXP**: Tillämpas endast på äldre eviga licenser (TYPE = evig). För licenser med löptid visas detta fält `N/A`. MAINT EXP visar datumet då underhållsavtalet för Tableau Server-driftsättningen löper ut. Se [Uppdatera produktnyckelns förfallodatum och attribut](https://help.tableau.com/current/server/sv-se/license_refresh.htm) för att uppdatera licensens underhållsnyckel. Besök Tableaus [kundportal](https://customer.tableausoftware.com/) för att se köphistoriken gällande underhåll och för att köpa ytterligare underhåll.
- **UPDATABLE**: Anger om licensen är en uppdateringsbar prenumerationslicens(`True`/`False`).
- **LBLM**: Anger om inloggningsbaserad licenshantering (LBLM) är aktiverad för Tableau Server-driftsättning (`True`/`False`). När det är aktiverat låter LBLM användare logga in i Tableau Server för att licensiera sin instans av Tableau Desktop eller Prep – istället för att ange en produktnyckel. Se [Inloggningsbaserad licenshantering](https://help.tableau.com/current/server/sv-se/license_lblm.htm) för mer information om LBLM.
- **SERVER MANAGEMENT**: Tableau Server licensieras för Advanced Management (hette tidigare Server Management Add-on) (`True`/`False`). Läs mer om Advanced Management i [Om Tableau Advanced Management på Tableau Server](https://help.tableau.com/current/server/sv-se/itm_intro.htm).

### Synopsis

`tsm licenses list [global options]`

## tsm licenses refresh

Uppdatera underhållets förfallodatum för alla produktnycklar på Tableau Server.

Om den dator på vilken du kör Tableau Server har konfigurerats för att ansluta till internet via en proxy för vidarebefordran följer du stegen i avsnittet [Konfigurera produktnyckelåtgärder med proxy för vidarebefordran](https://help.tableau.com/current/server/sv-se/activate_proxy.htm) innan du kör det här kommandot.

### Synopsis

`tsm licenses refresh [global options]`

## Globala alternativ

\-h, --help

Valfritt.

Visa hjälp för kommandot.

\-p, --password <lösenord>

Krävs tillsammans med `-u` eller `--username` om ingen session är aktiv.

Ange lösenordet för användaren som anges i `-u` eller `--username`.

Ange lösenordet inom citattecken om det innehåller mellanslag eller specialtecken.

`--password "my password"`

\-s, --server https://<värdnamn>:8850

Valfritt.

Använd den angivna adressen för Tableau Services Manager. Webbadressen måste börja med `https`, inkludera port 8850 och använda servernamnet inte IP-adressen. Till exempel `https://<tsm_hostname>:8850`. Om ingen server finns angiven antas `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Valfritt.

Använd den här flaggan för att lita på det självsignerade certifikatet på TSM-styrenheten. Mer information om certifikatförtroende och CLI-anslutningar finns i [Ansluta TSM-klienter](https://help.tableau.com/current/server/sv-se/tsm_overview.htm#Connecti).

\-u, --username <användare>

Krävs tillsammans med `-p` eller `--password` om ingen session är aktiv.

Ange ett användarkonto. Om du inte inkluderar det här alternativet körs kommandot med de autentiseringsuppgifter du loggat in med.