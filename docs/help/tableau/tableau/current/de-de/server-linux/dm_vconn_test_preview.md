---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc38025f2925da307c3708d9f84899ef48d4c04d3156e70d2a0b45f6aa628e97
title: Testen von Sicherheit auf Zeilenebene mit Vorschau als Benutzer
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/dm_vconn_test_preview.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/dm_vconn_test_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ffd9af411eb4ef9ea0b3b1e456d95aa18c628a2ebd672961e2815f18d5edde4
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
> **Tipp:** Klicken Sie in „Tabellendetails“ auf ![Bereichssymbol, das den Wertebereich in einer Spalte für eine Datenrichtlinie anzeigt.](/tableau/current/de-de/server-linux/de-de/Img/ipa_Panes_show_16px_medium.png), um den Wertebereich für eine Spalte anzuzeigen, einschließlich Angaben dazu, welche Werte von der Datenrichtlinie angezeigt und welche herausgefiltert werden. Wählen Sie eine oder zwei Spalten aus, die gute Indikatoren dafür sind, dass die Richtlinie die Daten korrekt filtert.

## Wer kann dies tun?

Um eine virtuelle Verbindung zu testen, müssen Sie

- über Anmeldeinformationen für die Datenbank verfügen, mit der die virtuelle Verbindung eine Verbindung herstellt, und
- ein Server- oder Site-Administrator oder Creator sein.

## Nächster Schritt

Wenn Sie Ihre Datenrichtlinie getestet haben und die virtuelle Verbindung für andere freigeben möchten, lesen Sie den Abschnitt [Veröffentlichen einer virtuellen Verbindung und Festlegen von Berechtigungen](https://help.tableau.com/current/server-linux/de-de/dm_vconn_publish_save.htm).