---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3397b8e4cc7ea99f1818e1706fc80796ea81253a272e48e9b53e00bd2c352191
title: Utgående privat anslutning för Palantir
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/private_connect_setup_aws_palantir.md
canonical_url: https://help.tableau.com/current/online/sv-se/private_connect_setup_aws_palantir.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09867670a5df563958688f701912bc352a3aff96fabef18ae5d0e0b87670349b
description: Set up a private connection for Palantir in Tableau Cloud.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Utgående privat anslutning för Palantir

I det här avsnittet beskrivs konfigurationsinformation som är specifik för dataleverantören. Allmän information om hur du konfigurerar en privat anslutning finns i [Utgående privat anslutning](https://help.tableau.com/current/online/sv-se/private_connect_setup_overview.htm) och information om hur du konfigurerar Tableau Cloud-slutpunkten finns i [Konfigurera Utgående privat anslutning: Tableau Cloud](https://help.tableau.com/current/online/sv-se/private_connect_setup_tableau_cloud.htm).

## Förutsättningar

- **Du har tillgång till en Palantir-representant** för Palantir-konfigurationsuppgifter.
- **Du har en anpassad domän hos Palantir.** Om du vill ha mer information kan du kontakta din Palantir-representant och fråga hur du kan få en anpassad domän och se följande avsnitt i Palantirs dokumentation: [Konfigurera domäner och certifikat](https://www.palantir.com/docs/foundry/administration/configure-domains-and-certificates).
- **Omdirigering för anpassade domäner konfigureras i Tableau Cloud.** Om du vill aktivera omdirigering för anpassade domäner ska du uppge den anpassade domänen från föregående förutsättning till din ansvariga för kundframgångar hos Tableau. Konfigurationen på Tableau-sidan beror på lanseringsschemat för produkten, och tar mellan 2 och 8 veckor att genomföra, beroende på hur lång tid som är kvar till nästa version.

## Tableau Cloud-information för dataleverantören

Din Palantir-representant hanterar inställningarna för privata anslutningar på Palantir-sidan. Du måste känna till det IAM ARN och det Tableau AWS-kontonummer som Palantir ska lägga till i godkännandelistan. Du behöver också den anpassade domän som du uppgav i förutsättningssteget.

### IAM ARN

Så här hämtar du IAM ARN:

1. Logga in på Tableau Cloud Manager (TCM).
2. Gå till Inställningar.
3. Välj fliken Privat anslutning.
4. Utöka IAM-regioner och ARN.
5. Lokalisera regionen för din Tableau Cloud-plats.
6. På menyn Åtgärder (...) väljer du Kopiera IAM ARN.

### Kontonummer

Palantir måste godkänna ett specifikt AWS-kontonummer för anslutning. (Det är inte samma som kontonumret i IAM ARN.) Kontakta kundframgångsansvariga hos Tableau och be att få det här kontonumret.

## Dataleverantörsinformation för Tableau Cloud

När installationen har slutförts på Palantir-sidan kommer din Palantir-representant att förse dig med slutpunktsadressen. Använd slutpunktsadressen som Tjänstnamn för slutpunkt i dialogrutan Skapa privat anslutning i Tableau Cloud. Du kan hitta mer information i avsnittet [Konfigurera Utgående privat anslutning: Tableau Cloud](https://help.tableau.com/current/online/sv-se/private_connect_setup_tableau_cloud.htm).