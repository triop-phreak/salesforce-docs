---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e4d53fb868e8a8e1b51e7889d068e86b74981b123a2a5a5f31c491e20ac5ff7
title: Veröffentlichen einer Arbeitsmappe
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/publish_workbooks_howto.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_howto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 140910b72115b28bfbfcf7e1f29149c7d15599aeb0cdc2e86c9e7e3527a67d66
description: Comprehensive steps and options for publishing a workbook to Tableau.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Umfassende Anleitung zum Veröffentlichen einer Arbeitsmappe

1. Öffnen Sie in Tableau Desktop die Arbeitsmappe, die Sie veröffentlichen möchten.
2. Wählen Sie **Server** \> **Arbeitsmappe veröffentlichen**.
    
    Wenn die Option Arbeitsmappe veröffentlichen im Menü Server nicht angezeigt wird, stellen Sie sicher, dass eine Arbeitsblatt- oder Dashboard-Registerkarte aktiv ist (nicht die Registerkarte „Datenquelle“).
    
    Melden Sie sich falls nötig bei einem Server an. Geben Sie für Tableau Cloud **https://online.tableau.com** ein. Weitere Informationen finden Sie unter [Anmelden bei Tableau Server oder Tableau Cloud über Tableau Desktop](https://help.tableau.com/current/pro/desktop/de-de/sign_in_server.htm).
3. Wählen Sie im Dialogfeld Arbeitsmappe veröffentlichen das Projekt aus, geben Sie einen Namen für die Arbeitsmappe ein, und fügen Sie Suchtags hinzu.
    
    Tags dienen Benutzern als Unterstützung beim Auffinden verwandter Arbeitsmappen auf dem Server. Mehrere Tags müssen mit einem Komma oder mit einer Leerstelle voneinander getrennt werden. Wenn ein Tag ein Leerzeichen enthält, setzen Sie es in Anführungszeichen.
    
    ![](/tableau/current/de-de/pro/desktop/de-de/Img/publish-add-tags.png)
4. Akzeptieren Sie für Berechtigungen die standardmäßigen Projekteinstellungen.
    
    Für gewöhnlich verwaltet ein Site-Administrator Berechtigungen auf dem Server. Wenn Sie der Meinung sind, dass Ihre Arbeitsmappe eine Ausnahme bildet, wenden Sie sich an Ihren Administrator, um festzustellen, was zu tun ist. Informationen dazu finden Sie unter [Einstellen von Berechtigungen beim Veröffentlichen von Datenquellen oder Arbeitsmappen](https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_permissions_add.htm#permissions).
5. Für Datenquellen: Wählen Sie Bearbeiten aus, um zu ändern, ob die Daten in die Arbeitsmappe eingebettet sind oder separat veröffentlicht werden, oder um zu ändern, wie sich Benutzer bei Datenquellen authentifizieren.
    
    - Wenn Sie einen Extrakt veröffentlichen und einen Aktualisierungszeitplan einrichten möchten, müssen Sie die Option Kennwort einbetten oder Aktualisierungszugriff zulassen auswählen.
    - Wenn Ihre Arbeitsmappe eine Verbindung zu einer Tableau-Datenquelle herstellt, sollten Sie das Kennwort einbetten. Wenn Sie stattdessen möchten, dass Benutzer zur Eingabe von Anmeldeinformationen aufgefordert werden, müssen diese Benutzer über zusätzliche Berechtigungen für die Datenquelle verfügen.
    
    Weitere Informationen finden Sie unter [Einrichten von Anmeldeinformationen für den Zugriff auf Ihre veröffentlichten Daten](https://help.tableau.com/current/pro/desktop/de-de/publishing_sharing_authentication.htm).
6. Konfigurieren Sie [Variable Veröffentlichungsoptionen](#variable-options), die für diese Arbeitsmappe verfügbar sind.
7. Klicken Sie auf Veröffentlichen.
8. (Optional) Legen Sie einen Aktualisierungszeitplan für jeden Extrakt fest, den Sie veröffentlicht haben.
    
    Der Veröffentlichungs-Workflow führt Sie durch diese Schritte. Bei einigen Datentypen wird bei der Veröffentlichung in Tableau Cloud Tableau Bridge auf Ihrem Computer gestartet.
    
    Weitere Informationen finden Sie unter [Planen von Extraktaktualisierungen beim Veröffentlichen einer Arbeitsmappe](https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_schedules.htm).

## Variable Veröffentlichungsoptionen

Die folgenden Optionen werden angezeigt, wenn sie für die Arbeitsmappe angemessen sind.

### Ein- oder Ausblenden von Blättern

Tableau Desktop veröffentlicht alle Blätter standardmäßig in einer Arbeitsmappe mit mehreren Blättern. Im Abschnitt Blätter des Dialogfelds "Arbeitsmappe veröffentlichen" können Sie die einzuschließenden Blätter angeben. Wenn ein Dashboard oder eine Story veröffentlicht werden soll, ohne die Arbeitsblätter, mit denen dieses Dashboard bzw. diese Story erstellt wurde, ebenfalls zu veröffentlichen, können Sie Blätter ausblenden.

**Wichtig:** Das Ausblenden von Arbeitsblättern ist keine Sicherheitsmaßnahme. Jeder beliebige Benutzer, der über die Funktion Arbeitsmappe herunterladen/Kopie speichern verfügt, kann auf ausgeblendete Blätter zugreifen. Auch weitere Bearbeitungsberechtigungen eröffnen ggf. den Zugriff auf ausgeblendete Blätter. Weitere Informationen finden Sie unter [Zugang zu und Besitzrecht von Inhalt](https://help.tableau.com/current/server/de-de/permissions.htm) in der Tableau Server-Hilfe.

### Anzeigen von Arbeitsblättern als Registerkarten

Beim Auswählen von mehreren anzuzeigenden Blättern können Sie angeben, wie Benutzer in ihnen navigieren.

- Aktivieren Sie das Kontrollkästchen Blätter als Registerkarten anzeigen zum Bereitstellen einer registerkartenbasierten Navigation.
    
    ![](/tableau/current/de-de/pro/desktop/de-de/Img/pubilsh_sheets_as_tabs.png)
- Deaktivieren Sie das Kontrollkästchen, um Personen das Öffnen von jeweils nur einer Ansicht zu ermöglichen.

Auf Berechtigungen wirkt sich auch aus, wie Blattregisterkarten konfiguriert sind. Wenn eine Arbeitsmappe Blätter als Registerkarten anzeigt, werden Berechtigungsregeln auf Arbeitsmappenebene auf die Blätter angewendet. Wenn die Blätter nicht als Registerkarten angezeigt werden, gelten an Arbeitsmappenberechtigungen vorgenommenen Berechtigungen nicht für die einzelnen Blätter („Ansichten“). Berechtigungen auf Ansichtsebene müssen unabhängig voneinander festgelegt werden. Siehe Registerkarte [Inhaltsberechtigungen festlegen](https://help.tableau.com/current/server/de-de/permissions.htm#set-permissions) im Thema [Berechtigungen](https://help.tableau.com/current/server/de-de/permissions.htm) für weitere Informationen.

### Anzeigen von Auswahlen

Verwenden Sie „Auswahl anzeigen“, damit ein bestimmter Teil der Ansicht hervorgehoben wird, wenn andere die Arbeitsmappe öffnen. Nehmen Sie Ihre Auswahlen in Tableau Desktop vor, bevor Sie den Veröffentlichungsvorgang starten.

### Einbeziehen von externen Dateien

Im Allgemeinen können Sie, wenn Ihre Ansichten Informationen enthalten, die auf dem Server nicht zur Verfügung stehen, beim Veröffentlichen die Option Externe Dateien einbeziehen verwenden. Mit dieser Option können Sie eine lokale Flatfile einbeziehen. Wenn Sie Externe Dateien einbeziehen aktivieren, packt Tableau eine Kopie der lokalen Datei (z. B. Excel oder CSV) in die Arbeitsmappe. Dadurch können andere die Daten sehen, aber es wird ein statischer Snapshot erstellt.

Ob die Option Externe Dateien einbeziehen verfügbar ist, hängt davon ab, wo Sie veröffentlichen – in Tableau Server oder in Tableau Cloud.

**Für Tableau Server**

Wenn Sie in Tableau Server Inhalte veröffentlichen, die auf Daten oder Bilder auf einem zugeordneten Laufwerk verweisen, können Sie die Option Externe Dateien einbeziehen beim Veröffentlichen aktivieren. Alternativ können Sie die Verbindungsinformationen so ändern, dass die Arbeitsmappe auf den UNC-Pfad zu den Daten verweist. Sie könnten beispielsweise **D:\\datasource.xls** zu **\\\\filesrv\\datasource.xls** ändern.

**Für Tableau Cloud**

Sie können eine Arbeitsmappe veröffentlichen, die mit lokalen Daten (z. B. Excel) oder mit privaten Textnetzwerkdaten (z. B. Excel-Dateien und SQL Server-Daten) verbunden ist, zu denen Tableau Cloud keine direkte Verbindung herstellen kann. Überprüfen Sie, ob die Verbindungen in der Datenquelle von Tableau Bridge unterstützt werden. Weitere Informationen finden Sie unter [Unterstützte Connectoren](https://help.tableau.com/current/online/de-de/to_sync_local_data.htm#supported-connectors).

Führen Sie einen der folgenden Schritte aus:

- Wenn alle Connectoren von Tableau Bridge unterstützt werden, können Sie das Kontrollkästchen **Externe Dateien einbeziehen**, aber Sie müssen Bridge verwenden, um die Daten aktuell zu halten. Weitere Informationen finden Sie unter [Verwenden von Tableau Bridge, um Tableau Cloud-Daten auf dem neuesten Stand zu halten](https://help.tableau.com/current/online/de-de/qs_refresh_local_data.htm).
- Wenn eine der Verbindungen in der Datenquelle nicht von Tableau Bridge unterstützt wird, können Sie das Kontrollkästchen **Externe Dateien einbeziehen** aktivieren. Tableau Cloud kann dann die Daten aktualisieren, mit denen eine direkte Verbindung hergestellt werden kann. Dateibasierte Daten können nicht aktualisiert werden, und deren Daten bleiben in diesem Fall statisch.
- Bei Flatfiles (Excel, .csv, .txt) können Sie das Aktivieren des Kontrollkästchens Externe Dateien einbeziehen überspringen. Ein Schattenextrakt wird erstellt und die Ansicht sollte ordnungsgemäß angezeigt werden.   
    Wenn Sie eine Datenquelle unabhängig veröffentlichen (nicht in eine Arbeitsmappe eingebettet), wird die Datei durch Aktivieren des Kontrollkästchens Externe Dateien einbeziehen nicht auf dem Server gespeichert. Um eine veröffentlichte Datenquelle auf dem neuesten Stand zu halten, müssen Sie Tableau Bridge verwenden und sicherstellen, dass die Datei an einem erreichbaren Netzwerkspeicherort (UNC-Pfad) gehostet wird.

### Vorschau für Geräte-Layouts

Wenn Sie sehen möchten, wie Ihre Designs auf mobilen Geräten angezeigt werden, klicken Sie im Browser auf Vorschau für Geräte-Layouts, wenn die Veröffentlichung abgeschlossen ist. Wählen Sie dann einen Gerätetyp über die Visualisierung und ein bestimmtes Dashboard aus dem Menü rechts aus.

Wenn Sie keine Geräte-Vorschau wünschen, öffnen Sie die Arbeitsmappe in Tableau Desktop, [passen Sie die Geräte-Layouts](https://help.tableau.com/current/pro/desktop/de-de/dashboards_dsd_create.htm) an, und veröffentlichen Sie sie erneut.

![Vorschau der Geräte-Layouts mit Registerkarten für Desktop, Tablet und Telefon.](/tableau/current/de-de/pro/desktop/de-de/Img/dashboard_dsd_web_preview.png)

### Auswählen, wie Miniaturbilder für Arbeitsmappen mit Benutzerfiltern generiert werden

Auf dem Server können Benutzer Tableau-Inhalt mit einer Miniaturansicht durchsuchen. Diese Miniaturbilder basieren auf Arbeitsmappenblättern. Wenn Ihre Arbeitsmappe Benutzerfilter enthält, können Sie angeben, welcher Filter welches Benutzers für das Erstellen der Miniaturansichten verwendet werden soll. Wenn zum Beispiel das Miniaturbild alle drei Regionen einer Umsatzprognose zeigen soll, generieren Sie Miniaturbilder basierend auf einem Benutzer, der über die Berechtigung zum Anzeigen aller Regionen verfügt.

In den folgenden Szenarien wird statt der Miniaturansicht ein allgemeines Bild angezeigt.

- Der von Ihnen ausgewählte Benutzer verfügt nicht über die Berechtigung zum Anzeigen der Daten.
- Die Daten stammen aus einer Tableau Server-Datenquelle, die Datenquellenfilter, Benutzerberechnungen, Identitätswechsel oder andere Benutzerreferenzen nutzt.

![Ein Cursor über der Schaltfläche für die benutzerspezifische Ansicht, wodurch eine Miniaturansicht mit weiteren Details eingeblendet wird.](/tableau/current/de-de/pro/desktop/de-de/Img/thumbnails2.png)

Weitere Informationen zu Benutzerfiltern finden Sie unter [Beschränken des Zugriffs auf Datenzeilenebene](https://help.tableau.com/current/pro/desktop/de-de/publish_userfilters.htm).