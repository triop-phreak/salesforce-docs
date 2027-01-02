---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 921c8b47c01abc781a776fb3f079004e491a69ad58669e089643ec32e402c755
title: Hinzufügen eines Projektbilds
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/custom_projectimage.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/custom_projectimage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8bccf665cce79b70f77e9203b0807cee90b5b549bef91ceb7dfc4fa8215dc88b
description: Add a project image thumbnail to help users find projects on Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen eines Projektbilds

Zur Unterscheidung Ihrer mit Tableau Server verwalteten Projekte und auch, um Ihren Benutzern das Auffinden bestimmter Projekte zu erleichtern, können Sie ein Bild hinzufügen, das als Miniaturbild angezeigt wird. Ihr Bild muss die folgenden Anforderungen erfüllen:

- Das Bild muss über das HTTPS-Protokoll zugänglich sein. Das gemeinsame Netzwerkverzeichnis und die zugehörigen Protokolle (UNC, SMB, AFP, NFS, etc.) werden nicht unterstützt. Das HTTP-Protokoll für Projektbilder wird von Google Chrome nicht unterstützt.
- Alle Benutzer, die auf das Projekt zugreifen, müssen mindestens die Berechtigung "Read-only" auf dem Zieldokument besitzen.
- Das Bild muss im gängigen Internetformat vorliegen: .jpg, png oder gif.

![Benutzerdefinierte Seite „Erkunden“ mit Projekten, sortiert nach IT, Entwicklung, Kundenlösungen und Statistik.](/tableau/next/de-de/server-linux/de-de/Img/custom_projectimage.png)

## Festlegen eines Projektbilds

1. Melden Sie sich bei einer Site in Tableau Server an. Wählen Sie aus der Liste der Top-Level-Projekte, auf die Sie Zugriff haben, das Projekt aus, das Sie aktualisieren möchten. In diesem Beispiel werden wir ein Bild zum Projektordner "Statistik" hinzufügen.
    
    Wenn Sie nicht sicher sind, wo ein untergeordnetes Projekt gesucht werden soll, verwenden Sie die Dropdown-Liste Untersuchen, und wählen Sie Alle Projekte aus.
2. Klicken Sie auf das Symbol Details (i), um das Dialogfeld Projektdetails zu öffnen, und klicken Sie dann auf Bearbeiten.
    
    ![Projektdetailseite mit Eigentümer, Erstellungsdatum und Optionen zum Bearbeiten, Ändern des Eigentümers und Löschen des Projekts.](/tableau/next/de-de/server-linux/de-de/Img/custom_projectimage_2.png)
3. Im Feld Über können Sie eine Beschreibung für Ihr Projekt eingeben (optional), z.B. "Global and US statistics" Fügen Sie am Ende der Projektbeschreibung die URL für Ihr Bild mit der folgenden Syntax hinzu:
    
    `!http://www.example.com/image.png!`
    
    ![Projektdetailseite mit globalen und US-Statistiken mit Optionen für Projektdetails und -bearbeitung.](/tableau/next/de-de/server-linux/de-de/Img/custom_projectimage_3.png)
    
    Wählen Sie Formatierungshinweise anzeigen aus, um zu erfahren, wie Sie den Beschreibungstext formatieren können.
    
    **Hinweis:** Die Größe der in den Projektbeschreibungen eingebetteten Bilder kann nicht geändert oder positioniert werden. Empfohlene Größe (300 x 184 Pixel). Bilder, die nicht 300 x 184 Pixel groß sind, können gestreckt, verkleinert oder beschnitten werden, um der Breite der Miniaturansicht zu entsprechen. Darüber hinaus müssen sie am Ende der Projektbeschreibung hinzugefügt und in **!** (Ausrufezeichen) eingeschlossen werden, andernfalls werden sie nicht als Miniaturbild angezeigt.
4. Klicken Sie auf Speichern.
    
    ![Benutzerdefinierte Seite „Erkunden“ mit Projekten, sortiert nach IT, Entwicklung, Kundenlösungen und Statistik.](/tableau/next/de-de/server-linux/de-de/Img/custom_projectimage_4.png)