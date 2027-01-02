---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16c5771cecb3d1d3933f5e12042caa0497c88c57209df1d7dae476a8c2671572
title: Anmeldeinformationen verwalten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/manage_stored_credentials.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/manage_stored_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8cda5cfef9777cca85cc69be14409613645232612bfb8cf1915dd1105463132
description: Manage saved credentials for data connections on your account settings page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten gespeicherter Anmeldeinformationen für Datenverbindungen

Mithilfe von gespeicherten Anmeldeinformationen können Sie eine Verbindung mit einer Datenquelle herstellen, ohne zur Eingabe Ihrer Anmeldeinformationen aufgefordert zu werden. Die für Ihre Verbindung gespeicherten Anmeldeinformationen können OAuth-Zugangstoken oder andere Anmeldeinformationen wie Benutzername und Kennwort sein. Sie können gespeicherte Anmeldeinformationen auf Ihrer Seite „Kontoeinstellungen“ verwalten.

In Tableau Server können Sie, wenn Ihr Serveradministrator Ihnen das Speichern von Anmeldeinformationen erlaubt hat, diese im Abschnitt Gespeicherte Anmeldeinformationen auf Ihrer Seite Eigene Kontoeinstellungen finden und verwalten. Wenn der Abschnitt Gespeicherte Anmeldeinformationen nicht angezeigt wird, bitten Sie Ihren Administrator, Ihnen das Speichern von Anmeldeinformationen zu erlauben. Weitere Informationen finden Sie unter [Gespeicherte Zugriffstoken erlauben](https://help.tableau.com/current/server/de-de/allow_saved_tokens.htm).

**Hinweis:** Beim Bearbeiten von Tableau Prep-Schemas im Internet werden Sie möglicherweise dennoch aufgefordert, sich erneut zu authentifizieren.

## Testen von Verbindungen mithilfe von gespeicherten Anmeldeinformationen

Wenn der Connector die Testfunktionalität unterstützt, können Sie die Verbindung mithilfe gespeicherter Anmeldeinformationen testen.

1. Zeigen Sie die Seite "Kontoeinstellungen" an, während Sie bei Tableau Server oder Tableau Cloud angemeldet sind.
2. Klicken Sie im Abschnitt "Gespeicherte Anmeldeinformationen" neben der gespeicherten Verbindung, die Sie prüfen möchten, auf den Link Prüfen.

Bei diesem Test wird bestätigt, dass Tableau Cloud oder Tableau Server mithilfe der entsprechenden gespeicherten Anmeldeinformationen auf Ihr Konto zugreifen kann. Wenn Sie trotz erfolgreichem Test über diese verwaltete Verbindung nicht auf Ihre Daten zugreifen können, bestätigen Sie, dass die für die Verbindung angegebenen Anmeldeinformationen für einen Zugriff auf Ihre Daten geeignet sind.

Wenn Sie zum Beispiel die Verbindung versehentlich mit Ihrem persönlichen Gmail-Konto erstellt haben, aber über ein anderes Konto auf eine Google Analytics-Datenbank zugreifen, müssen Sie die gespeicherten Anmeldeinformationen löschen und sich bei den Daten mit dem entsprechenden Gmail-Konto anmelden.

## Aktualisierung gespeicherter Anmeldeinformationen

Um einen unterbrechungsfreien Datenzugriff von vorhandenen Tableau-Inhalten zu gewährleisten, nachdem ein benutzerdefinierter OAuth-Client für Ihre Site konfiguriert wurde, empfehlen wir Ihnen, Ihre gespeicherten Anmeldeinformationen zu aktualisieren. Um gespeicherte Anmeldeinformationen zu aktualisieren, können Sie die zuvor gespeicherten Anmeldeinformationen für einen bestimmten Connector löschen und dann erneut hinzufügen.

Wenn Sie gespeicherte Anmeldeinformationen erneut hinzufügen, greifen sowohl neue als auch vorhandene Tableau-Inhalte über den benutzerdefinierten OAuth-Client auf die Daten zu, der von Ihrem Server-Administrator konfiguriert wurde. Weitere Informationen zu benutzerdefinierten OAuth-Clients finden Sie unter [Konfigurieren von benutzerdefiniertem OAuth für eine Site](https://help.tableau.com/current/server-linux/de-de/protected_auth.htm#custom_oauth_server).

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