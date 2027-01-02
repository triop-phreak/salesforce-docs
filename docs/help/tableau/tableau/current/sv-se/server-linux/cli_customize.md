---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f668154b5e2f61a416fcc3f63231ab9f78a51afa9afc45188194bdf83cd3fea9
title: tsm customize
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/cli_customize.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/cli_customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 541ed51eb18057e3fb18b1e2749643a21a7b0d916f04b1efafb683243be1375e
description: Reference for the tsm customize command to brand the Tableau Server browser experience.
---
[Hoppa till huvudinnehåll](#main-content)

# tsm customize

Du kan använda `tsm customize`\-kommandot för att anpassa utseendet och känslan hos Tableau Server-klienten i en webbläsare.

![Sidan Utforska i Tableau Server.](/tableau/current/sv-se/server-linux/sv-se/Img/custom_namelogo.png)

| Logotyp | Alternativflagga | Minimistorlek/maximistorlek i pixlar | Rekommenderad storlek i pixlar |
| --- | --- | --- | --- |
| **A** – Fönsterfliklogotyp | kan inte ändras | kan inte ändras | kan inte ändras |
| **B** – Servernamn | `--server-name` | gäller inte | gäller inte |
| **C** – Huvudlogotyp | `--header-logo` | min 32 ggr 32, max 160 ggr 160 | 48 ggr 48 |
| **Visas inte** – Inloggningslogotyp | `--signin-logo` | max 3 000 ggr 3 000 |   |
| Huvudlogotyp/inloggningslogotyp | `--logo` | min 32 ggr 32, max 160 ggr 160 | 48 ggr 48 |
| **Visas inte** – Logotyp som visas när navigeringsfönstret minskas | `--compact-logo` | max 32 ggr 32 | 32 ggr 32 |

De bildfiler du använder ska vara i GIF-, JPEG- eller PNG-format.

Bakgrundsfärgerna på sidhuvudet och inloggningssidan är inte desamma. Om du använder samma bild för båda platserna (om du till exempel använder alternativet `--logo`) kan din logotyp se annorlunda ut beroende på var den visas i servergränssnittet.

Som en del av din katastrofåterställningsplan rekommenderar vi att du har en säkerhetskopia av anpassningsbildfilerna på en säker plats utanför Tableau Server. De avbildningsfiler som du lägger till i Tableau Server lagras och distribueras till andra noder av klientfiltjänsten. Filerna lagras dock inte i ett återställningsbart format. Läs mer i [Klientfiltjänst (CFS) för Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server_process_cfs.htm).

### Synopsis

`tsm customize [options] [global options]`

När du har kört kommandot `customize` måste du köra följande kommando för att utföra ändringar:

`tsm pending-changes apply`

### Alternativ

**Obs!** Den sökväg och de bildfilsnamn som används får inte innehålla blanksteg.

\--compact-logo ”<path-to-logo>”

Valfritt.

Ange en sökväg till den bildfil som visas när storleken på navigeringsfönstret minimeras. Den maximala (och optimala) storleken är 32 gånger 32 pixlar.

\--header-logo ”<path-to-logo>”

Valfritt.

Ange en sökväg till den bildfil som visas när storleken på navigeringsfönstret minimeras.

\--logo ”<path-to-logo>”

Valfritt.

Sökväg till en enstaka bildfil som visas för både sidhuvudet och inloggningsfönstret.

\--restore-defaults

Valfritt.

Återställ alla anpassningsalternativ till standardtillståndet efter installation.

\--server-name <server\_name>

Valfritt.

Servernamn som visas på webbläsarfliken, verktygstips och meddelanden.

\--signin-logo ”<path-to-logo>”

Valfritt.

Ange en sökväg till den bildfil som endast visas för inloggningsfönstret.

## Globala alternativ

\-h, --help

Valfritt.

Visa hjälp för kommandot.

\-p, --password <lösenord>

Krävs tillsammans med `-u` eller `--username` om ingen session är aktiv.

Ange lösenordet för användaren som anges i `-u` eller `--username`.

Ange lösenordet inom citattecken om det innehåller mellanslag eller specialtecken.

`--password 'my password'`

\-s, --server https://<värdnamn>:8850

Valfritt.

Använd den angivna adressen för Tableau Services Manager. Webbadressen måste börja med `https`, inkludera port 8850 och använda servernamnet inte IP-adressen. Till exempel `https://<tsm_hostname>:8850`. Om ingen server finns angiven antas `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Valfritt.

Använd den här flaggan för att lita på det självsignerade certifikatet på TSM-styrenheten. Mer information om certifikatförtroende och CLI-anslutningar finns i [Ansluta TSM-klienter](https://help.tableau.com/current/server-linux/sv-se/tsm_overview.htm#Connecti).

\-u, --username <användare>

Krävs tillsammans med `-p` eller `--password` om ingen session är aktiv.

Ange ett användarkonto. Om du inte inkluderar det här alternativet körs kommandot med de autentiseringsuppgifter du loggat in med.