---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3c6eba79c5394e22cff8b3f041d981fd40b5d0419aa69c439d4bc52147c4d62
title: Fehlerbehebung bei der Benutzerauthentifizierung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-troubleshoot-user-signin.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-troubleshoot-user-signin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dece4a7302091fc86714b9c2017a8b0ad60ad2e9e3bd1e2874251dfb10c49a61
description: Troubleshoot user authentication and sign-in issues in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Fehlerbehebung bei der Benutzerauthentifizierung

Wenn sich ein RMT-Benutzer nicht in RMT anmelden kann, kann dies verschiedene Gründe haben. Wie Sie bei der Fehlerbehebung vorgehen müssen, hängt davon ab, welche RMT-Version Sie verwenden und für welche Art von Authentifizierung der Benutzer konfiguriert ist.

## Fehlerbehebung bei Problemen mit der RMT-Benutzerauthentifizierung

Wenn sich ein Benutzer nicht in RMT anmelden kann, überprüfen Sie die folgenden Punkte, um das Problem zu beheben:

- Ist der Benutzername, der eingegeben wurde, als Benutzer in RMT vorhanden?
- Über welche Art von Authentifizierung verfügt der Benutzer in RMT?
    - **Lokal:** Wenn der Benutzer über lokale Authentifizierung verfügt, setzen Sie das Kennwort zurück und teilen Sie das neue Kennwort dem Benutzer mit.
    - **Delegiert** (Version 2023.1.0 und höher)**:**
        - Wenn der Benutzer über delegierte Authentifizierung verfügt, vergewissern Sie sich, dass sein Benutzername korrekt in RMT eingegeben wurde. Die Domäne sollte weder vor noch nach dem Benutzernamen angegeben sein:
            - Richtig: `<username>`
            - Falsch: `<subnet.network>\<username>` oder `<username@<subnet>.<network>`
        - Lassen Sie den Benutzer seine Anmeldeinformationen überprüfen, indem er sich bei einem anderen System anmeldet, das seine Domänenanmeldeinformationen verwendet.
        - Stellen Sie fest, ob der Benutzer vielleicht aufgrund zu vieler fehlgeschlagener Anmeldeversuche gesperrt wurde (dies wird nicht von RMT gehandhabt, dazu müssen Sie mit ihrem IT-Helpdesk zusammenarbeiten).

**Anmerkung:** Ab Version 2025.1.1 haben wir eine Konfiguration zur Vermeidung von Domänensperrungen („Anti-Domain Lockout Configuration“) hinzugefügt, die es Ihnen erlaubt, einen Schwellenwert für aufeinander folgende fehlgeschlagene Anmeldeversuche festlegen können, nach denen RMT den Anmeldeversuch beenden soll. Dies soll Ihnen bei der Konfiguration genügend Flexibilität geben, RMT anzuweisen, zu viele Anmeldeversuche zu beenden, und Domänensperrungen aufgrund zu vieler fehlgeschlagener Versuche zu vermeiden. Weitere Informationen finden Sie unter [Unterstützte Konfigurationsschlüssel](https://help.tableau.com/current/server-linux/de-de/rmt-admin-cmdline.htm#SupportedConfigKeys_rmt).

## Verwenden von Protokollen zum Beheben von Authentifizierungsproblemen

Protokolle für Authentifizierungsprobleme finden Sie unter: `\[Install Directory]\master\logs\web\tabrmt_YYYMMDD.log`.

Suchen Sie nach Fehlerzeichenfolgen, die wie folgt lauten:

- "Invalid password for user" (Ungültiges Kennwort für Benutzer) – Ein Benutzer hat den gültigen Benutzernamen eingegeben, der einem RMT-Benutzer mit lokaler Authentifizierung zugeordnet ist, aber ein ungültiges Kennwort angegeben.
- "User failed to provide the correct password" (Benutzer hat nicht das richtige Kennwort angeben) – Ein Benutzer hat den korrekten Benutzernamen eingegeben, der einem RMT-Benutzer mit delegiertet Authentifizierung zugeordnet ist, aber ein ungültiges Kennwort angegeben.
- "Executing action method \\"Tableau.PowerTools.Server.Master.Web.Controllers.AuthenticationController.Login" (Aktionsmethode "Tableau.PowerTools.Server.Master.Web.Controllers.AuthenticationController.Login" wird ausgeführt) – Ein Anmeldeversuch wird gerade durchgeführt.

## Wer kann dies tun?

Sie müssen Administrator auf dem Computer und ein Resource Monitoring Tool\-Administrator sein, um Benutzerauthentifizierungsprobleme beheben zu können.