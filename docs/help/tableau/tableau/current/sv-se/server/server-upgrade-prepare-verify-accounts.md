---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0070dd212aff3f71d0222fcfcf4d93fa12f23700538ccaf2643c95f0040e46a
title: Serveruppgradering – verifiera konton
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server/sv-se/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ecc7469b40628cd5bc73c2851023497f644b0ed1294d1d34185695adc770300
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Serveruppgradering – verifiera konton

Kontrollera att du har lösenord för två konton innan du uppgraderar Tableau Server:

- Ett konto som är medlem i den lokala administratörsgruppen: Kontot som används för att installera Tableau Server måste vara medlem i den lokala administratörsgruppen.
- Kör som tjänst-konto: Om din organisation använder Active Directory som identitetsregister och/eller om du har konfigurerat Tableau Server för att ansluta till datakällor i Active Directory, är det bästa praxis att ha inloggningsuppgifterna för Kör som tjänst-kontot till hands när uppgraderingen utförs.

Tableau Server-installationsprogrammet ändrar inte befintliga katalogbehörigheter under uppgraderingsprocessen. Det är dock bästa praxis att verifiera eventuella icke-standardiserade behörighetskonfigurationer innan installationsprogrammet körs:

- Om du har installerat Tableau Server på en icke-standardenhet (standard är vanligtvis `C:\Program Files`) ska du verifiera att behörigheterna för Kör som tjänst-kontot är kompatibla med de nödvändiga behörigheterna som anges i [Installera på en plats som inte är standard](https://help.tableau.com/current/server/sv-se/runas_confirm_read_ex.htm#Installi).
- Om du dessutom har uppdelade behörigheter på datorn som kör Tableau Server ska du kontrollera att dessa behörigheter är kompatibla med de nödvändiga katalogbehörigheterna som anges i [Windows-konton och behörigheter](https://help.tableau.com/current/server/sv-se/security_windows_accounts_perms.htm).

Fortsätt till [Serveruppgradering – säkerhetskopiera Tableau Server](https://help.tableau.com/current/server/sv-se/server-upgrade-prepare-backup.htm).