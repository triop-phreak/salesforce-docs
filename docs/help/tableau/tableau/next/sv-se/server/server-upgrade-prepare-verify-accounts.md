---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed0666a8f71c461b521ed8e5833a354f12a4a54d094fac9b184c7f6d630b1c6c
title: Serveruppgradering – verifiera konton
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59aaeda17beea398d71211e2b7790fdbf939051eb55563282a87fe1b8c743b43
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Serveruppgradering – verifiera konton

Kontrollera att du har lösenord för två konton innan du uppgraderar Tableau Server:

- Ett konto som är medlem i den lokala administratörsgruppen: Kontot som används för att installera Tableau Server måste vara medlem i den lokala administratörsgruppen.
- Kör som tjänst-konto: Om din organisation använder Active Directory som identitetsregister och/eller om du har konfigurerat Tableau Server för att ansluta till datakällor i Active Directory, är det bästa praxis att ha inloggningsuppgifterna för Kör som tjänst-kontot till hands när uppgraderingen utförs.

Tableau Server-installationsprogrammet ändrar inte befintliga katalogbehörigheter under uppgraderingsprocessen. Det är dock bästa praxis att verifiera eventuella icke-standardiserade behörighetskonfigurationer innan installationsprogrammet körs:

- Om du har installerat Tableau Server på en icke-standardenhet (standard är vanligtvis `C:\Program Files`) ska du verifiera att behörigheterna för Kör som tjänst-kontot är kompatibla med de nödvändiga behörigheterna som anges i [Installera på en plats som inte är standard](https://help.tableau.com/v0.0/server/sv-se/runas_confirm_read_ex.htm#Installi).
- Om du dessutom har uppdelade behörigheter på datorn som kör Tableau Server ska du kontrollera att dessa behörigheter är kompatibla med de nödvändiga katalogbehörigheterna som anges i [Windows-konton och behörigheter](https://help.tableau.com/v0.0/server/sv-se/security_windows_accounts_perms.htm).

Fortsätt till [Serveruppgradering – säkerhetskopiera Tableau Server](https://help.tableau.com/v0.0/server/sv-se/server-upgrade-prepare-backup.htm).