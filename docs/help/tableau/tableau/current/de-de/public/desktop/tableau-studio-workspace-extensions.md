---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83c47f9cfe9f8a8cf9411df2eca480a1b52d99e039b7d6498297551b11d2dbf3
title: Verwenden von Arbeitsbereichserweiterungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/tableau-studio-workspace-extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/tableau-studio-workspace-extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdb8be2d4c586c9f44aaba086c0562a76f8225e94a22d432c800f52623fc9293
description: Arbeitsbereichserweiterungen werden auf der Arbeitsbereichsebene anstatt innerhalb einzelner Arbeitsmappen ausgeführt und ermöglichen es Ihnen, Tableau Studio durch Hinzufügen von Seitenbereichs-Apps anzupassen
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von Arbeitsbereichserweiterungen

Arbeitsbereichserweiterungen werden auf der Arbeitsbereichsebene anstatt innerhalb einzelner Arbeitsmappen ausgeführt und ermöglichen es Ihnen, Tableau Studio durch Hinzufügen von Seitenbereichs-Apps anzupassen.

Im Gegensatz zu Dashboard- und Visualisierungs-Erweiterungen, die für ein einzelnes Dashboard oder Arbeitsblatt gelten, können Sie mit Arbeitsbereichs-Erweiterungen externe Tools mit Ihrem Workflow verbinden und benutzerdefinierte Erstellungsfunktionen hinzufügen.

## Hinzufügen einer Arbeitsbereichserweiterung

Arbeitsbereichserweiterungen können als Sammlung von Erweiterungen oder DataApp-Ressourcen, die von anderen Tableau-Benutzern als Tableau-Paketdatei freigegeben werden, importiert werden oder einzeln zu Ihrem Ordner „Eigenes Tableau-Repository“ im Ordner „Erweiterungen“ hinzugefügt werden.

### Eine eigenständige Arbeitsbereichserweiterung

1. Laden Sie die .trex-Datei der Erweiterung in den Ordner „Erweiterungen“ in Ihrem Ordner „Eigenes Tableau-Repository“ herunter.
2. Wählen Sie in Tableau Studio Erweiterungen und dann Arbeitsbereichserweiterung hinzufügen aus.
3. Navigieren Sie zu Ihrem Tableau-Repository-Ordner, wählen Sie die Erweiterung aus, und klicken Sie dann auf Öffnen.

Die Erweiterung wird in Ihren Arbeitsbereich geladen, und ein Symbol erscheint in der Symbolleiste.

### Eine Arbeitsbereichserweiterung als Teil eines Pakets

Mithilfe von Paketen können Sie Webinhalte zusammen mit DataApps und Erweiterungen – wie Arbeitsbereichs-, Visualisierungs- und Dashboard-Erweiterungen – direkt in einer .tpkg-Datei bündeln, um das Freigeben zu vereinfachen.

1. Laden Sie die Paketdatei in Ihren Tableau-Repository-Ordner herunter.
2. Wählen Sie in Tableau Studio Datei und dann Paket importieren aus.
3. Navigieren Sie zu Ihrem Tableau-Repository-Ordner, wählen Sie das Paket aus, und klicken Sie dann auf Öffnen.

Das Paket wird in Ihren Arbeitsbereich geladen, und in der Symbolleiste wird ein Symbol angezeigt.

## Verwalten von Arbeitsbereichserweiterungen

Sie können Ihre Arbeitsbereichserweiterungen jederzeit deaktivieren oder löschen.

1. Wählen Sie in Tableau Studio Erweiterungen und dann Arbeitsbereichserweiterungen verwalten aus.
2. Suchen Sie in dem daraufhin geöffneten Dialogfeld nach der Arbeitsbereichserweiterung.
3. Um die Erweiterung zu deaktivieren, stellen Sie die Schaltfläche Aktiviert auf „Aus“, und klicken Sie dann auf OK.
4. Um die Erweiterung zu löschen, wählen Sie das Papierkorbsymbol rechts neben der Erweiterung aus.
5. Klicken Sie in dem daraufhin angezeigten Bestätigungsdialogfeld auf Ja, um den Löschvorgang zu bestätigen.

**Hinweis**: Wenn Sie eine Erweiterung aus Ihrem Arbeitsbereich entfernen, werden dadurch die in Ihrem Tableau-Repository gespeicherten .trex- oder .tpgk-Dateien gelöscht.Um einen gut organisierten Arbeitsbereich zu gewährleisten, empfehlen wir, die Dateien in diesem Ordner regelmäßig zu überprüfen und zu bereinigen.