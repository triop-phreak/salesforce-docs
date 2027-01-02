---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09660cc8c59a4f6a5addcadd076a6e1e1045c308b77e0615be6883a413b5e881
title: Content Migration Tool von Tableau Einstellungen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/cmt-settings.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/cmt-settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e7f80da75f5ca8ef82c7d4154d4bcdd596e4c08a7c5083a0f209a64094c33f3
description: View and update Content Migration Tool settings, including logs and diagnostics.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Content Migration Tool von Tableau Einstellungen

Die Content Migration Tool von Tableau Standardeinstellungen funktionieren in den meisten Fällen. Sie können diese jedoch ändern, wenn dies erforderlich ist oder wenn Sie mit dem Tableau Support arbeiten und Sie aufgefordert werden, Änderungen vorzunehmen.

Anzeigen oder Aktualisieren der Content Migration Tool Einstellungen:

1. Öffnen Content Migration Tool.
2. Klicken Sie auf Help > Settings. Das Dialogfeld "Einstellungen" wird geöffnet:
    
    ![Registerkarte "Erweitert" des Einstellungsfensters mit erweiterten Optionen für das Content-Management-Tool.](/tableau/next/de-de/server-linux/de-de/Img/cmt-settings.png)  
    
    Diagnostics\-Klicken Sie auf Open Log Folder, um den Speicherort der Protokolle zu öffnen. Hier können Sie die Protokolle einsehen und komprimieren, wenn Sie sie an Tableau senden möchten. Für weitere Informationen, siehe [Content Migration Tool von Tableau Protokolldateien](https://help.tableau.com/v0.0/server-linux/de-de/cmt-logfiles.htm).
    
    Wählen Sie Enable Network Tracing aus, wenn Sie mit dem Support arbeiten und Sie aufgefordert werden, eine Netzwerkablaufverfolgung in die Protokolle aufzunehmen. Dies gilt, bis Sie die Auswahl aufheben oder Content Migration Tool neu starten.
    
    Security\-Der Verschlüsselungscode wird bei der Installation automatisch generiert. Wenn Sie den Verschlüsselungsschlüssel ändern, können Migrationspläne mit eingebetteten Kennwörtern, die mit dem vorherigen Schlüssel erstellt wurden, nicht geöffnet werden. Wenn Sie über mehrere Installationen von Content Migration Tool von Tableau verfügen und Migrationspläne gemeinsam nutzen möchten, müssen Sie sicherstellen, dass der von jeder Instanz des Tools verwendete Verschlüsselungsschlüssel identisch ist.
    
    Migration Scripts– Standardmäßig wird eine Warnung angezeigt, wenn ein Migrationsplan ausgeführt wird, der Migrationsskripte oder ausführbare Dateien enthält. Andere Benutzer können diese Dateien bearbeiten. Vergewissern Sie sich daher, dass sie sicher sind, bevor Sie die Migration durchführen. Durch Ein- und Ausschalten dieser Einstellung wird auch Ihre Warneinstellung für den Console Runner aktualisiert. Weitere Informationen finden Sie unter [Verwenden des Content Migration Tool von Tableau Konsolenläufers](https://help.tableau.com/v0.0/server-linux/de-de/cmt-deployment_console_runner.htm).
    
    Tuning\- In fast allen Fällen können Sie diese auf den Standardeinstellungen belassen. Wenn Sie mit dem Support zusammenarbeiten, werden Sie möglicherweise aufgefordert, diese Einstellungen zu ändern.
    
    Temporary Files\- Wählen Sie einen Speicherort für temporäre Dateien aus, wenn Sie den Standard ändern möchten. Dies ist der Speicherort, an dem Inhalte während einer Migration kopiert werden. Möglicherweise sollten Sie diesen ändern, wenn der Standardspeicherort nicht über genügend Speicherplatz verfügt, um migrierten Inhalt vorübergehend zu speichern.
    
    NetworkingWenn Sie Allow Legacy HTTPS Connections auswählen, können Sie eine Verbindung zu Tableau Server-Installationen herstellen, die mit älteren HTTPS-Konfigurationen ausgeführt werden (z. B. SSL v3). Dies wird nicht empfohlen.

## Wer kann dies tun?

In der Regel können die oben aufgeführten Aufgaben nur von einem Benutzer mit Administratorzugriff auf dem Computer ausgeführt werden, auf dem Content Migration Tool installiert ist.