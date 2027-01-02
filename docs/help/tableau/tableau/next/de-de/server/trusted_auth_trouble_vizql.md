---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1081e84bc94b6f5de2b48054a4ad630271daa339d0fb77d0fab64b40ec46406a
title: Fehler beim Kommunizieren mit dem Server (403)
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b95f1d567fe158248063d3b8dcf2777f42a7d227f5a45e388f9601ce91925dd
description: Resolve the server communication error 403 during trusted authentication.
---
[Zum Hauptinhalt springen](#main-content)

# Fehler beim Kommunizieren mit dem Server (403)

Wenn Tableau Server für vertrauenswürdige Authentifizierung konfiguriert ist, wird diese Fehlermeldung möglicherweise angezeigt, wenn Sie eine neue Ansicht in einem Browser öffnen und versuchen, zu vorher geöffneten Ansichten zurück zu navigieren.

Tableau Server bietet mithilfe der [tsm configuration set-Optionen](https://help.tableau.com/v0.0/server/de-de/cli_configuration-set_tsm.htm)\-Option `vizqlserver.protect_sessions`, die in der Standardeinstellung auf `true` festgelegt ist, Schutz vor der nicht autorisierten Wiederverwendung von VizQL-Sitzungen. Da Tableau Server für eine vertrauenswürdige Authentifizierung konfiguriert ist, benötigen Sie diese Sicherheitsstufe möglicherweise nicht. Um diese Option zu deaktivieren, können Sie [tsm configuration set-Optionen](https://help.tableau.com/v0.0/server/de-de/cli_configuration-set_tsm.htm) verwenden, um `vizqlserver.protect_sessions` auf `false` zu ändern. Ab 2024.2.0 verhindert Tableau Server immer, dass VizQL-Sitzungen wiederverwendet werden, nachdem sich der ursprüngliche Benutzer abgemeldet hat.