---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b16c183ef530d2b2827a38e8099de131f418424c6993a4c5fa0c0c05cba7bba
title: Optionen des RMT-Agent-Initialisierungsskripts
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-install-init-agent-opts.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-install-init-agent-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4d359ec5c0397c1b29d77ff70d2b6b290fc931212ab544f5624e0f530f205eb
description: Reference for RMT Agent initialization script options.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Optionen des RMT-Agent-Initialisierungsskripts

Nach der Installation des RMT-Agenten müssen Sie ihn initialisieren. Standardmäßig ist das einzige erforderliche Flag, das Sie beim Ausführen des Initialisierungsskripts einschließen müssen `--accepteula`. Die anderen Optionen bieten Ihnen die Möglichkeit, die Installation flexibel entsprechend Ihrer Umgebung und den Sicherheitsanforderungen Ihres Unternehmens anzupassen.

## RMT-Agent-Initialisierungsoptionen

\--accepteula

Erforderlich.

Gibt an, dass Sie die Bedingungen der Lizenzvereinbarung für Endbenutzer (EULA) gelesen und akzeptiert haben.

\-a <username>

Optional.

Hinzufügen des angegebenen Benutzernamens zu den entsprechenden Gruppen anstelle des Benutzers, der das Initialisierungsskript ausführt. Dadurch erhält der Benutzer Zugriff auf die Ressourcen, die den Gruppen gehören. Dies ist nicht dasselbe wie das Konto "Als Benutzer ausführen".

Standard: der Benutzer, der das Initialisierungsskript ausführt

\-f

Optional.

Umgehen von Warnmeldungen oder der Überprüfung der Distributionsversion.

\-h | -?

Optional.

Zeigt den Hilfetext des Skripts an.

\-q

Optional.

Leise, unterdrücken der Ausgabe außer bei Fehlern und Warnungen.

\--debug

Optional.

Drucken eines jeden Befehls, während er ausgeführt wird, um eine Fehlerbehebung durchzuführen. Erzeugt ein großes Ausgabevolumen.

\--default-group=<value>

**Version:** Hinzugefügt in Version 2023.1.0.

Optional.

Name der Gruppe, die die Autorisierung für den Zugriff auf Tableau RMT Agent gewährt. Wenn dies spezifiziert wird, muss auch `--unprivileged-user` spezifiziert werden.

\---disable-account-creation

**Version:** Hinzugefügt in Version 2023.1.0.

Optional.

Konten/Gruppen, die nicht existieren, werden nicht erstellt. Wenn sie spezifiziert werden, müssen Sie auch die Parameter `--unprivileged-user` und eine Kombination aus den Parametern `--default-group` und/oder `--rmt-<...>-group` spezifizieren. Die Benutzer-ID und die Gruppen, auf die sich diese Parameter beziehen, müssen bereits vorhanden sein.

\--rmt-authorized-group=<value>

**Version:** Hinzugefügt in Version 2023.1.0.

Optional.

Name der Gruppe, die Eigentümer des Installationsverzeichnisses der Installationsbasis und des Ordners `install_dir/prerequisites` ist. Wenn dies spezifiziert wird, muss auch `--unprivileged-user` spezifiziert werden.

Standardwert: "`rmtagentapp`" oder `--default-group`

\--rmt-config-group=<value>

**Version:** Hinzugefügt in Version 2023.1.0.

Optional.

Name der Gruppe, der das Verzeichnis `install_dir/agent/config` gehört. Wenn dies spezifiziert wird, muss auch `--unprivileged-user` spezifiziert werden.

Standardwert: "`rmtagentconfig`" oder `--default-group`

\--rmt-logs-group=<value>

**Version:** Hinzugefügt in Version 2023.1.0.

Optional.

Name der Gruppe, der das Verzeichnis `install_dir/agent/logs` gehört. Wenn dies spezifiziert wird, muss auch `--unprivileged-user` spezifiziert werden.

Standardwert: "`rmtagentlogs`" oder `--default-group`

\--unprivileged-user=<value>

**Version:** Hinzugefügt in Version 2023.1.0.

Optional.

Name des nicht privilegierten Benutzerkontos, mit dem Tableau RMT Agent ausgeführt wird. Nach der Initialisierung von RMT können Sie das Konto nicht mehr ändern.

Standard: "`tabrmt-agent`"