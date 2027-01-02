---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4eb457d62a77104d7a92841f54d3b2d4f739fa355db48c8b0dce4d4c558b8c4
title: Alternativ för RMT-agentens initieringsskript
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-install-init-agent-opts.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-install-init-agent-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8b34454caa78a8e776296f9eae95769e5dc925a53c566b12bc20fb0a5534b6a
description: Reference for RMT Agent initialization script options.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Alternativ för RMT-agentens initieringsskript

När RMT-agenten har installerats måste den initieras. Som standard är `--accepteula` den enda obligatoriska flaggan som måste inkluderas när initieringsskriptet körs. Det finns även andra alternativ som du kan använda för att anpassa installationen utifrån miljön och företagets säkerhetskrav.

## Initieringsalternativ för RMT-agenten

\--accepteula

Obligatoriskt.

Indikerar att du har läst och accepterat villkoren i slutanvändaravtalet (EULA).

\-a <användarnamn>

Valfritt.

Lägg till det angivna användarnamnet i lämpliga grupper i stället för den användare som kör initieringsskriptet. Detta ger användaren tillgång till de resurser som ägs av grupperna. Detta är inte samma som användarkontot Kör som.

Standard: den användare som kör initieringsskriptet

\-f

Valfritt.

Förbigå varningsmeddelanden eller kontroll av versionen som driftsätts.

\-h | -?

Valfritt.

Visar skriptets hjälptext.

\-q

Valfritt.

Tyst, döljer utdata förutom vid fel och varningar.

\--debug

Valfritt.

Skriv ut varje kommando när det körs i felsökningssyfte. Skapar omfattande utdata.

\--default-group=<värde>

**Version:** tillagt i version 2023.1.0.

Valfritt.

Namnet på gruppen som ger behörighet att komma åt Tableau RMT-agenten. Om specificerat måste även `--unprivileged-user` anges.

\---disable-account-creation

**Version:** tillagt i version 2023.1.0.

Valfritt.

Konton/grupper, som inte finns, kommer inte att skapas. Om det anges måste du även ange parametern `--unprivileged-user` och en kombination av parametrarna `--default-group` och/eller `--rmt-<...>-group`. Användar-ID och -grupper som dessa parametrar hänvisar till måste redan vara skapade.

\--rmt-authorized-group=<värde>

**Version:** tillagt i version 2023.1.0.

Valfritt.

Namnet på den grupp som äger installationens basinstallationskatalog och mappen `install_dir/prerequisites`. Om specificerat måste även `--unprivileged-user` anges.

Standard: värdet ”`rmtagentapp`” eller `--default-group`

\--rmt-config-group=<värde>

**Version:** tillagt i version 2023.1.0.

Valfritt.

Namnet på gruppen som äger katalogen `install_dir/agent/config`. Om specificerat måste även `--unprivileged-user` anges.

Standard: värdet ”`rmtagentconfig`” eller `--default-group`

\--rmt-logs-group=<värde>

**Version:** tillagt i version 2023.1.0.

Valfritt.

Namnet på gruppen som äger katalogen `install_dir/agent/logs`. Om specificerat måste även `--unprivileged-user` anges.

Standard: värdet ”`rmtagentlogs`” eller `--default-group`

\--unprivileged-user=<värde>

**Version:** tillagt i version 2023.1.0.

Valfritt.

Namnet på det ej privilegierade användarkontot som användes för att köra Tableau RMT-agenten. Kontot kan inte ändras efter initialiseringen av RMT.

Standard: ”`tabrmt-agent`”