---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2136a7d9163ab6c65ccb3c421145153d4feea5b02ae0bbbabfa2ddcd9ef4b657
title: Windows-konton och behörigheter
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/security_windows_accounts_perms.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/security_windows_accounts_perms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01198d28428c40b14a5912b87052d162113bc2926c732fcc5fe6908cee61fc88
description: Understand Windows accounts and folder permissions used by Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Windows-konton och behörigheter

Det här avsnittet beskriver kontona som används av Tableau Server och mappbehörigheterna som ställs in av Tableau Server Setup.

## Konton

Följande konton används av Tableau Server:

**Lokal administratörskonto**: Kontot som du använder för att installera Tableau Server måste vara medlem av den lokala administratörsgruppen. Om kontot ska kunna köra TSM-kommandon eller få åtkomst till TSM-webbgränssnittet måste det vara medlem i den lokala administratörsgruppen. Se [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/v0.0/server/sv-se/sign_in_tsm.htm).

**Kör som tjänst-konto**: Många tjänster körs under kontot som är konfigurerat som Kör som tjänst-konto. Som standard är nätverkstjänstkontot konfigurerat som Kör som tjänst-konto. Men om Tableau Server måste få åtkomst till resurser i Active Directory måste du konfigurera Kör som tjänst-kontot till att använda ett Active Directory-användarkonto. När du anger ett domänanvändarkonto för Kör som tjänst-kontot ställer Tableau Server in lämpliga behörigheter på den lokala datorn för det användarkonto som du har angett. Kontot bör inte vara medlem i den lokala administratörsgruppen. Läs mer i [Kör som tjänst-konto](https://help.tableau.com/v0.0/server/sv-se/runas.htm).

**Nätverkstjänst**: Följande tjänster körs alltid som nätverkstjänst:

- Samordningstjänst för Tableau Server
- Klientfiltjänst (CFS) för Tableau Server
- Tableau Server Administration Controller

**Lokal tjänst**: Licenstjänsten körs under det lokala tjänstkontot.

**System**: Tjänsten Administrationsagent för Tableau Server körs under systemkontot. Administrationsagenttjänsten ansvarar för tjänstinstallation, konfiguration och övervakning.

## Behörigheter

Windows tilldelar standardbehörigheter till roten på varje hårddisk. Dessa behörigheter är inställda på att ärvas av undermappar och filer. Tableau Server-funktionaliteten är beroende av dessa behörighetsmodeller för standardinstallationer.

- Lokal administratörsgrupp: Denna grupp får fullständig behörighet till alla kataloger på datorn. Systemkontot tillhör implicit den lokala administratörsgruppen. Som nämnts i föregående avsnitt måste kontot som du använder för att installera och köra TSM ha full åtkomst till datorn som beviljats genom medlemskap i den lokala administratörsgruppen. Du kan dock ange en Windows-grupp för TSM-administration efter att Tableau Server har installerats. Läs mer i [Konfigurera en anpassad TSM-administrationsgrupp](https://help.tableau.com/v0.0/server/sv-se/security_tsm_admin_group.htm).
- Den lokala användargruppen får läskörningsbehörighet. Kontot som du anger som Kör som tjänst-konto måste vara medlem i den lokala användargruppen. Nätverkstjänst och lokal tjänst tillhör implicit den lokala användargruppen.

Mer information om hur katalogstrukturen implementeras i en anpassad installation finns i [Innan du installerar …](https://help.tableau.com/v0.0/server/sv-se/requ.htm#Non-defa).