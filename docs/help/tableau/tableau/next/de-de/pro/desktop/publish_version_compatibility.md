---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9009f78f945795562f8cc2cdf7ce0c4986bac79438d6b80039703be11e89c1a8
title: Erreichen der Kompatibilität von Arbeitsmappen mit älteren Versionen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/publish_version_compatibility.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/publish_version_compatibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a32a49f3882f4cdb631369e13dce4695523803165a63f65ca0ba4e5ae0920e6
description: Make workbooks compatible with older versions of Tableau by downgrading them.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Erreichen der Kompatibilität von Arbeitsmappen mit älteren Versionen

Sie können Arbeitsmappen herabstufen, um sie für Personen freizugeben, die ältere Versionen von Tableau-Produkten verwenden.

**Wichtig:** Wenn Sie ein Downgrade auf eine ältere Version durchführen, werden aus Kompatibilitätsgründen alle in dieser Version nicht verfügbaren Features oder Funktionen entfernt.Darüber hinaus müssen alle berechneten Felder, die in der neueren Version erstellt wurden und Funktionen verwenden, die in der älteren Version nicht verfügbar sind, manuell korrigiert oder nach dem Downgrade entfernt werden.

## Exportieren in eine frühere Tableau Desktop\-Version

1. Wählen Sie in Tableau DesktopDatei > Als Version exportieren aus, und wählen Sie dann die Version aus, auf die Sie das Downgrade durchführen möchten.(Tableau Desktop 10.5 ist die früheste Version, nach der Sie Daten exportieren können.)

![Dropdown-Menü "Als Version exportieren" mit verfügbaren Exportversionen](/tableau/next/de-de/pro/desktop/de-de/Img/export_as.png)

3. Speichern Sie die Arbeitsmappe unter "Eigenes Tableau-Repository" oder in einem ausgewählten Ordner.

## Downgrade einer Arbeitsmappe beim Veröffentlichen in Tableau Server

Wenn Sie eine neuere Version von Tableau Desktop und eine ältere Version von Tableau Server verwenden, können Sie ein Downgrade auf die ältere Tableau Server-Version durchführen. Wählen Sie dazu Server > Arbeitsmappe veröffentlichen aus.In einer Warnmeldung werden Sie informiert, dass die Arbeitsmappe bei der Veröffentlichung heruntergestuft wird:

![Dialogfeld "Veröffentlichen von Arbeitsmappe in Tableau Server" mit Warnung: "Auf dem Server wird eine ältere Version als Ihre Kopie von Tableau Desktop ausgeführt.Die Arbeitsmappe wird herabgestuft und kann einige Funktionen verlieren.Alle Datenquellen müssen in die Arbeitsmappe eingebettet sein."](/tableau/next/de-de/pro/desktop/de-de/Img/downgrade_workbook.png)

Wenn Sie die herabgestufte Arbeitsmappe in der neueren Version von Tableau Desktop später öffnen, wird eine Meldung angezeigt, die der Abbildung ähnelt.Möglicherweise müssen Sie dann die Funktionen, die beim Herabstufen der Arbeitsmappe entfernt wurden, wieder hinzufügen.

![Warnmeldung: Die Arbeitsmappe wird beim Speichern von Version 10.3 auf Version 10.4 aktualisiert.Die aktualisierte Datei kann von früheren Versionen der Anwendung nicht gelesen werden.](/tableau/next/de-de/pro/desktop/de-de/Img/downgrade_workbook_upgrade.png)

**Hinweis:** Datenquellen werden während der Veröffentlichung nicht herabgestuft.

## Herunterladen einer älteren Version von Tableau Cloud oder Tableau Server

Wenn Sie Tableau Cloud oder Tableau Server verwenden, können Sie eine Arbeitsmappe herunterladen, um sie in einer älteren Version von Tableau Desktop zu öffnen.

1. Um zu ermitteln, welche Version von Tableau Desktop Sie verwenden, wählen Sie im oberen Menü Hilfe > Über Tableau aus.
    
    ![Tableau Desktop-Hilfemenü mit "Über Tableau" ausgewählt](/tableau/next/de-de/pro/desktop/de-de/Img/Desktop_AboutTableau.png)
2. Öffnen Sie in Tableau Server oder Tableau Cloud die Ansicht, die Sie herunterladen möchten.
3. Klicken Sie auf die Schaltfläche **Herunterladen** und anschließend auf **Tableau-Arbeitsmappe**.
4. Wählen Sie die Version aus, in welche die Daten exportiert werden sollen.(Tableau Desktop 10.5 ist die früheste Version, in die Sie Daten herunterladen können.)

Weitere Informationen finden Sie unter [Herunterladen von Ansichten und Arbeitsmappen](https://help.tableau.com/v0.0/pro/desktop/de-de/export.htm).

## Weitere Kompatibilitätsressourcen

Lesen Sie im Tableau-Bereitstellungshandbuch [Erreichen der Kompatibilität von Arbeitsmappen unterschiedlicher Versionen](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_compatibility.htm), um mehr darüber zu erfahren, wie verschiedene Tableau-Produktversionen interagieren.