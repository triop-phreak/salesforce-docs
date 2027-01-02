---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a132dacd13ddae90f088301e8254208294090e9108b02e4b769ce815c847cfa
title: Verwalten von Tableau Mobile-Daten auf Geräten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/mobile/mobile-admin/admin_mobile_snapshots.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/de-de/admin_mobile_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75eba245725f0335deafdf417faab434db302b2be262a03ed23e9647f6e18fb2
description: Wenn Mobilgeräte-Benutzer mit dem Inhalt in Tableau Server oder Tableau Cloud interagieren, verarbeitet der Server die zugrunde liegenden Geschäftsdaten, und die Tableau Mobile-App rendert diese für die Anzeige
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten von Tableau Mobile-Daten auf Geräten

## Verstehen von zwischengespeicherten Momentaufnahmen und Metadaten

Wenn Mobilgeräte-Benutzer mit dem Inhalt in Tableau Server oder Tableau Cloud interagieren, verarbeitet der Server die zugrunde liegenden Geschäftsdaten, und die Tableau Mobile-App rendert diese für die Anzeige. Zum schnelleren Anzeigen von Inhalt nimmt Tableau Mobile Zwischenspeicherungen des folgenden Inhalts auf dem Gerät des Benutzers vor:

- Voransichten von Arbeitsmappen und Ansichten, die als Startseiten festgelegt wurden, von bevorzugten Arbeitsmappen und Ansichten sowie von Arbeitsmappen und Ansichten, die sich in Favoritensammlungen befinden
- Metadaten zu bevorzugten Arbeitsmappen und Ansichten, z. B. Name und Uhrzeit der letzten Synchronisierung mit dem Server

Dieser Inhalt wird zusammen mit anderen vertraulichen Daten von Tableau Mobile verschlüsselt. Weitere Informationen finden Sie unter [Datenverschlüsselung auf Mobilgeräten](https://help.tableau.com/current/mobile/mobile-admin/de-de/admin_mobile_secure_communication.htm#encryption-at-rest).

Als weitere Schutzmaßnahme werden lokal gespeicherte Daten in den folgenden Fällen vollständig gelöscht:

- Ein Benutzer meldet sich vom Server ab oder deinstalliert die Tableau Mobile-App.
- Sie entfernen ein Benutzerkonto von Tableau Server oder Tableau Cloud und der Benutzer versucht, sich mit Tableau Mobile anzumelden.

Für maximale Kontrolle empfehlen wir, die Geräte mit einem MDM- oder MAM-System zu verwalten. Diese bieten Ihnen die Möglichkeit, die Tableau Mobile-App zusammen mit den gesamten Offline-Inhalten zurückzusetzen.

## Deaktivieren der Offline-Vorschau für eine Website

Standardmäßig ist die Offline-Vorschau für alle Sites aktiviert. Tableau-Administratoren können die Offline-Vorschau für bestimmte Sites deaktivieren und so verhindern, dass Arbeitsmappen und Ansichten auf den Geräten der Benutzer gespeichert werden. Wenn Offline-Vorschauen deaktiviert sind, zeigt Tableau Mobile Vorschauen als Miniaturbilder mit niedriger Auflösung an, wodurch Details der Daten nicht erkennbar sind.

1. Melden Sie sich in einem Webbrowser als Administrator beim Server und bei der Site an.
2. Wählen Sie im Navigationsbereich die Option Einstellungen aus.
3. Deaktivieren Sie unter den Einstellungen für Tableau Mobile Offline-Vorschauen aktivieren.

**Hinweis:** Einzelne Benutzer können die Offline-Vorschau auch in den [App-Einstellungen](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_get_started.htm#Change) deaktivieren.

## Optimieren Sie das clientseitige Rendering mit Tableau Server.

Wenn Sie ein Tableau Server-Administrator sind, können Sie die Leistung optimieren, indem Sie steuern, wann Ansichten auf dem Server statt auf Mobilgeräten gerendert werden. Die Auswahl hängt von der Komplexität einer Ansicht ab, die durch die Anzahl der Markierungen, Zeilen, Spalten und mehr bestimmt wird. Wenn eine Ansicht weniger komplex ist,stellen mobile Geräte die Ansicht schneller dar. Wenn eine Ansicht komplexer ist, ist es schneller, eine Anfrage an Tableau Server zu senden und die Vorteile der höheren Rechenleistung des Servers zu nutzen.

Als Serveradministrator können Sie konfigurieren, wann das clientseitige Rendering auf mobilen Geräten stattfindet, indem Sie die Komplexitätsschwelle anpassen. Beispielsweise können Sie den Schwellenwert für mobile Geräte senken, wenn Sie feststellen, dass die Ansichten auf ihnen langsam angezeigt werden. Oder Sie erhöhen den Schwellenwert, um die Anzahl der Anfragen an den Tableau Server zu reduzieren.

Standardmäßig liegt die Komplexitätsschwelle für mobile Geräte bei 60. Um den Komplexitätsschwellenwert anzupassen, geben Sie in der Befehlszeilenschnittstelle für Tableau Services Manager folgendes ein:

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v [new value]`

Um beispielsweise den mobilen Schwellenwert auf 40 zu ändern, geben Sie den folgenden Befehl ein:

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v 40`

Für weitere Informationen, siehe die Themenseiten in der Tableau Server-Hilfe:

- [Clientseitiges Rendering konfigurieren](https://help.tableau.com/current/server/de-de/browser_rendering.htm)
- [Optionen für die TSM-Konfigurationseinstellungen](https://help.tableau.com/current/server/de-de/cli_configuration-set_tsm.htm)