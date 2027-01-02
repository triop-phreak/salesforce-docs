---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3431c601e8ab18d5b06c7e212492c1367d2c1c04f50396965e4ebcb9c0569922
title: Testen von Sicherheit auf Zeilenebene mit Vorschau als Benutzer
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/online/dm_vconn_test_preview.md
canonical_url: https://help.tableau.com/v0.0/online/de-de/dm_vconn_test_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f54f347f40eccd6be487d7041e9def6efdbf15b057bf2692c64b2e8ce14c77d
description: Test a virtual connection data policy using Preview as user to verify row-level security.
products:
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Testen von Sicherheit auf Zeilenebene mit Vorschau als Benutzer

Verwenden Sie die Vorschau als Benutzer, um Ihre Datenrichtlinie zu testen. Sie können die Daten so sehen, wie der Benutzer sie sieht, und sicherstellen, dass die Sicherheit auf Zeilenebene wie erwartet funktioniert. Dies ist hilfreich, wenn die Datenrichtlinie Sie daran hindert, die Zeilen in der Tabelle zu sehen (z. B. wenn nur Verkäufer Zeilen sehen können, Sie aber kein Verkäufer sind).

So zeigen Sie eine Vorschau der Daten an, wenn die Datenrichtlinie angewendet wird:

1. Wählen Sie eine Tabelle aus.
2. Aktivieren Sie im Abschnitt "Tabellendetails" das Kontrollkästchen Mit angewendeter Richtlinie.
3. Klicken Sie auf Vorschau als Benutzer, wählen Sie eine Gruppe (optional) und einen Benutzer aus.
4. Überprüfen Sie, ob die Richtlinie die richtigen Daten für diesen Benutzer in den Tabellendetails anzeigt.
5. Wiederholen Sie diesen Vorgang bei Bedarf für weitere Benutzer.

> [!TIP]
> 
> **Tipp:** Klicken Sie in „Tabellendetails“ auf ![Bereichssymbol, das den Wertebereich in einer Spalte für eine Datenrichtlinie anzeigt.](/tableau/next/de-de/online/de-de/Img/ipa_Panes_show_16px_medium.png), um den Wertebereich für eine Spalte anzuzeigen, einschließlich Angaben dazu, welche Werte von der Datenrichtlinie angezeigt und welche herausgefiltert werden. Wählen Sie eine oder zwei Spalten aus, die gute Indikatoren dafür sind, dass die Richtlinie die Daten korrekt filtert.

## Wer kann dies tun?

Um eine virtuelle Verbindung zu testen, müssen Sie

- über Anmeldeinformationen für die Datenbank verfügen, mit der die virtuelle Verbindung eine Verbindung herstellt, und
- ein Server- oder Site-Administrator oder Creator sein.

## Nächster Schritt

Wenn Sie Ihre Datenrichtlinie getestet haben und die virtuelle Verbindung für andere freigeben möchten, lesen Sie den Abschnitt [Veröffentlichen einer virtuellen Verbindung und Festlegen von Berechtigungen](https://help.tableau.com/v0.0/online/de-de/dm_vconn_publish_save.htm).