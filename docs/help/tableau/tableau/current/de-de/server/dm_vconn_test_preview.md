---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fe5bdc478850e5bec8ad6592a10e71c84021955536b58de064e4b3e6bb4a37f
title: Testen von Sicherheit auf Zeilenebene mit Vorschau als Benutzer
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/dm_vconn_test_preview.md
canonical_url: https://help.tableau.com/current/server/de-de/dm_vconn_test_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25e5435d75317e055fa4d169c245952b26e0f831b7854f1616fbdd91495aa3be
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
> **Tipp:** Klicken Sie in „Tabellendetails“ auf ![Bereichssymbol, das den Wertebereich in einer Spalte für eine Datenrichtlinie anzeigt.](/tableau/current/de-de/server/de-de/Img/ipa_Panes_show_16px_medium.png), um den Wertebereich für eine Spalte anzuzeigen, einschließlich Angaben dazu, welche Werte von der Datenrichtlinie angezeigt und welche herausgefiltert werden. Wählen Sie eine oder zwei Spalten aus, die gute Indikatoren dafür sind, dass die Richtlinie die Daten korrekt filtert.

## Wer kann dies tun?

Um eine virtuelle Verbindung zu testen, müssen Sie

- über Anmeldeinformationen für die Datenbank verfügen, mit der die virtuelle Verbindung eine Verbindung herstellt, und
- ein Server- oder Site-Administrator oder Creator sein.

## Nächster Schritt

Wenn Sie Ihre Datenrichtlinie getestet haben und die virtuelle Verbindung für andere freigeben möchten, lesen Sie den Abschnitt [Veröffentlichen einer virtuellen Verbindung und Festlegen von Berechtigungen](https://help.tableau.com/current/server/de-de/dm_vconn_publish_save.htm).