---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29cc2193c0e93ba1984171327598743bd0a00ce996b023a626cb9f42a11cb1a8
title: Hinzufügen eines Administratorkontos
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/startup.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a32ebba5f823e4893f22cb2313398b6dc81757463128486580b721fa3c7ef5e
description: Add the initial administrator account to activate Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen eines Administratorkontos

Der letzte Schritt zur Aktivierung von Tableau Server besteht im Hinzufügen des initialen Administratorkontos. Der Administrator hat uneingeschränkten Zugriff auf den Server und unter Anderem kann Benutzer, Gruppen und Projekte verwalten.

Der Server muss ausgeführt werden, wenn Sie den anfänglichen Benutzer mit Administratorrechten erstellen.

Wenn Sie den Tableau Server-Identitätsspeicher für die Verwendung von LDAP oder Active Directory konfiguriert haben, muss der von Ihnen angegebene anfängliche Benutzer mit Administratorrechten ein Konto im Verzeichnis sein. Der anfängliche Benutzer mit Administratorrechten ist im Allgemeinen vom Benutzerkonto auf dem Tableau Server-Computer getrennt, den Sie zum Ausführen von `tsm` verwenden.

Diese Konten können jedoch identisch sein, wenn Sie den Tableau Server-Identitätsspeicher für die Verwendung von Active Directory konfiguriert haben und der anfängliche Benutzer mit Administratorrechten ein Mitglied der lokalen Administratorgruppe auf dem Tableau Server-Computer ist.

## Voraussetzungen

Bevor Sie mit den in diesem Thema beschriebenen Vorgehensweisen fortfahren, sollten Sie die unter [Installieren und Konfigurieren von Tableau Server](https://help.tableau.com/v0.0/server/de-de/install_config_top.htm) beschriebenen Voraussetzungen erfüllen:

- [TSM installieren](https://help.tableau.com/v0.0/server/de-de/setup.htm)
- [Aktivieren und Registrieren von Tableau Server](https://help.tableau.com/v0.0/server/de-de/activate.htm)
- [Konfigurieren der Einstellungen für den ursprünglichen Knoten](https://help.tableau.com/v0.0/server/de-de/config_general.htm)

Nachdem das Initialisieren durch Tableau Server abgeschlossen ist, wird im Installationsprogramm eine Seite zum Einrichten des Tableau Server-Administrators angezeigt.

- Haben Sie während des Setups einen lokalen Identitätsspeicher konfiguriert, geben Sie Namen und Kennwort ein, die Sie verwenden möchten.
- Haben Sie während des Setups einen LDAP- oder Active Directory-Identitätsspeicher konfiguriert, müssen Sie ein Benutzerkonto angeben, das Mitglied im Verzeichnis ist.
- Der Wert von `username` darf kein At-Zeichen (@) enthalten, es sei denn, das Suffix des Benutzernamens stimmt mit der primären Domäne von Tableau Server überein. Wenn Tableau Server beispielsweise eine Verbindung zur Domäne "myco.com" herstellt, kann der Benutzername "user@example.com@myco.com" nicht verwendet werden.

Wenn Sie die Installation per Remoteverbindung durchführen, müssen Sie sich auf dem physischen Computer, auf dem Tableau Server installiert wird, bei TSM anmelden, oder Sie greifen per Remoteverbindung auf den Computer zu und führen den tabcmd-Befehl [initialuser](https://help.tableau.com/v0.0/server/de-de/tabcmd_cmd.htm#initialu) aus einer Shell aus.

Sie müssen das erste Administratorkonto für Tableau Server erstellen.

- Haben Sie während des Setups einen lokalen Identitätsspeicher konfiguriert, geben Sie Namen und Kennwort ein, die Sie verwenden möchten.
- Haben Sie während des Setups einen LDAP- oder Active Directory-Identitätsspeicher konfiguriert, müssen Sie ein Benutzerkonto angeben, das Mitglied im Verzeichnis ist.
- Der Wert von `username` darf kein At-Zeichen (@) enthalten, es sei denn, das Suffix des Benutzernamens stimmt mit der primären Domäne von Tableau Server überein. Wenn Tableau Server beispielsweise eine Verbindung zur Domäne "myco.com" herstellt, kann der Benutzername "user@example.com@myco.com" nicht verwendet werden.

Um den anfänglichen Benutzer zu erstellen, führen Sie den folgenden `tabcmd`\-Befehl aus:

`tabcmd initialuser --server http://localhost --username "<new-admin-username>"`

Beispiel:

`tabcmd initialuser --server http://localhost --username "tableau-admin"`

Wenn Sie das HTTP-Protokoll auf einem anderen Port als 80 ausführen, geben Sie den Port nach dem Hostnamen an, z. B.:`--server http://localhost:8080`.

Nach der Ausführung des Befehls fordert Sie die Shell zur Eingabe eines Administratorkennworts auf.

## Nächste Schritte

Fahren Sie nach Erstellen des Tableau Server-Administratorkontos mit Ihrer Bereitstellung fort, indem Sie die Konfigurationsthemenseiten unter [Aufgaben nach der Installation](https://help.tableau.com/v0.0/server/de-de/config_post_install.htm) abarbeiten.