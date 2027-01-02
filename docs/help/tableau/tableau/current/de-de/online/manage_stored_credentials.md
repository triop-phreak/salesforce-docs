---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: daaeeb197a06e8f8854d2ee29e4149638515ed7a2fdc2b6749cb7679704a6f99
title: Anmeldeinformationen verwalten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/manage_stored_credentials.md
canonical_url: https://help.tableau.com/current/online/de-de/manage_stored_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9637d274da837f11695945e5f9376103013995ba6191aefb28ac1ec9bb27802b
description: Manage saved credentials for data connections on your account settings page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten gespeicherter Anmeldeinformationen für Datenverbindungen

Mithilfe von gespeicherten Anmeldeinformationen können Sie eine Verbindung mit einer Datenquelle herstellen, ohne zur Eingabe Ihrer Anmeldeinformationen aufgefordert zu werden. Die für Ihre Verbindung gespeicherten Anmeldeinformationen können OAuth-Zugangstoken oder andere Anmeldeinformationen wie Benutzername und Kennwort sein. Sie können gespeicherte Anmeldeinformationen auf Ihrer Seite „Kontoeinstellungen“ verwalten.

In Tableau Cloud können Sie gespeicherte Anmeldeinformationen auf Ihrer Seite Kontoeinstellungen verwalten.

**Hinweis:** Beim Bearbeiten von Tableau Prep-Schemas im Internet werden Sie möglicherweise dennoch aufgefordert, sich erneut zu authentifizieren.

## Testen von Verbindungen mithilfe von gespeicherten Anmeldeinformationen

Wenn der Connector die Testfunktionalität unterstützt, können Sie die Verbindung mithilfe gespeicherter Anmeldeinformationen testen.

1. Zeigen Sie die Seite "Kontoeinstellungen" an, während Sie bei Tableau Server oder Tableau Cloud angemeldet sind.
2. Klicken Sie im Abschnitt "Gespeicherte Anmeldeinformationen" neben der gespeicherten Verbindung, die Sie prüfen möchten, auf den Link Prüfen.

Bei diesem Test wird bestätigt, dass Tableau Cloud oder Tableau Server mithilfe der entsprechenden gespeicherten Anmeldeinformationen auf Ihr Konto zugreifen kann. Wenn Sie trotz erfolgreichem Test über diese verwaltete Verbindung nicht auf Ihre Daten zugreifen können, bestätigen Sie, dass die für die Verbindung angegebenen Anmeldeinformationen für einen Zugriff auf Ihre Daten geeignet sind.

Wenn Sie zum Beispiel die Verbindung versehentlich mit Ihrem persönlichen Gmail-Konto erstellt haben, aber über ein anderes Konto auf eine Google Analytics-Datenbank zugreifen, müssen Sie die gespeicherten Anmeldeinformationen löschen und sich bei den Daten mit dem entsprechenden Gmail-Konto anmelden.

## Aktualisierung gespeicherter Anmeldeinformationen

Um einen unterbrechungsfreien Datenzugriff von vorhandenen Tableau-Inhalten zu gewährleisten, nachdem ein benutzerdefinierter OAuth-Client für Ihre Site konfiguriert wurde, empfehlen wir Ihnen, Ihre gespeicherten Anmeldeinformationen zu aktualisieren. Um gespeicherte Anmeldeinformationen zu aktualisieren, können Sie die zuvor gespeicherten Anmeldeinformationen für einen bestimmten Connector löschen und dann erneut hinzufügen.

Wenn Sie gespeicherte Anmeldeinformationen erneut hinzufügen, greifen sowohl neue als auch vorhandene Tableau-Inhalte über den benutzerdefinierten OAuth-Client auf die Daten zu, der von Ihrem Site-Administrator konfiguriert wurde. Weitere Informationen zu benutzerdefinierten OAuth-Clients finden Sie unter [OAuth-Verbindungen](https://help.tableau.com/current/online/de-de/protected_auth.htm#custom_oauth).

1. Melden Sie sich bei Tableau Server an und navigieren Sie zur Seite Meine Kontoeinstellungen.
2. Gehen Sie unter Gespeicherte Anmeldeinformationen für Datenquellen wie folgt vor:
    
    1. Klicken Sie neben den gespeicherten Anmeldeinformationen für einen Connector auf Löschen.
    2. Klicken Sie neben demselben Connector auf Hinzufügen und folgen Sie den Anweisungen, um 1) eine Verbindung mit dem benutzerdefinierten OAuth-Client herzustellen, über den Ihr Site-Administrator Sie benachrichtigt hat, und 2) die neuesten Anmeldeinformationen zu speichern.

## Löschen aller gespeicherten Anmeldeinformationen

Wenn Sie die Option Alle gespeicherten Anmeldeinformationen löschen auswählen, werden folgende Elemente aus Ihrem Benutzerkonto entfernt:

- Alle gespeicherten Anmeldeinformationen für Verbindungen, die in Ihrem Konto gespeichert sind.
    
    **Vorsicht:** Werden solche gespeicherten Anmeldeinformationen mit veröffentlichten Arbeitsmappen oder Datenquellen gespeichert, so ist auch der Zugriff auf die Datenquellen von diesen Orten nicht mehr möglich. Hierdurch wird im Endeffekt das Design der Umgebung, in der die betroffenen gespeicherten Anmeldeinformationen verwendet werden, geändert.
- Kennwörter, die Sie für den Zugriff auf veröffentlichte Datenextrakte oder damit verbundene Arbeitsmappen genutzt haben.

## Entfernen gespeicherter Anmeldeinformationen

Wenn Sie den Tableau-Zugriff auf Daten entfernen möchten, löschen Sie die zugehörigen gespeicherten Anmeldeinformationen für diese Daten aus Ihrem Konto. Nach der Löschung der Anmeldeinformationen müssen Sie sich beim nächsten Zugriff bei den Daten anmelden. Dadurch werden neue gespeicherte Anmeldeinformationen erstellt.

Ihr Administrator legt möglicherweise für alle Benutzer die Verwendung derselben gemeinsamen Anmeldeinformationen zum Herstellen einer Verbindung zu einer Datenquelle fest. In diesem Fall sind die gespeicherten Anmeldeinformationen mit der Datenverbindung für alle Benutzer verknüpft, und sie erscheinen nicht unter "Gespeicherte Anmeldeinformationen" auf der Seite "Kontoeinstellungen".

**Hinweis:** Wenn Sie ein Tableau Server-Benutzer sind und die gespeicherten Anmeldeinformationen nicht löschen können, fragen Sie bei Ihrem Administrator nach, ob er die Option "Benutzern erlauben, Datenquellenzugriffstoken zu speichern" in den Servereinstellungen deaktiviert hat.