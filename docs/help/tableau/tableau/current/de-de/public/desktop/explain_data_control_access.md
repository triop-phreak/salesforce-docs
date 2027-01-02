---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0cb3d0bc2feda2e16232f462071533d0b94030156885e44129c8e94b59b0d1b3
title: Steuern des Zugriffs auf "Erklär die Daten"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/explain_data_control_access.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/explain_data_control_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6765e4eaa34d038dbecb5fa6fad2fccce8fee3b50551115a2da2331d5de0431a
description: Control who can access Explain Data and which explanation types and fields appear.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Steuern des Zugriffs auf "Erklär die Daten"

Ihr Zugriff auf die Funktion "Erklär die Daten" hängt von Ihrer Site-spezifischen Rolle und Ihren Inhaltsberechtigungen ab. "Erklär die Daten" steht Autoren in Tableau Desktop immer zur Verfügung. Autoren mit entsprechenden Berechtigungen können "Erklär die Daten" im Bearbeitungsmodus in Tableau Cloud und Tableau Server ausführen.

Autoren können auch steuern, ob "Erklär die Daten" im Anzeigemodus in veröffentlichten Arbeitsmappen verfügbar sein soll und welche Erklärungstypen angezeigt werden sollen.

Beachten Sie, dass "Erklär die Daten" Werte aus Dimensionen und Kennzahlen in der Datenquelle anzeigen kann, die in der Ansicht nicht dargestellt werden. Als Autor sollten Sie "Erklär die Daten" ausführen und die resultierenden Erklärungen testen, um sicherzustellen, dass in Ihren veröffentlichten Arbeitsmappen keine sensiblen Daten offengelegt werden.

## Wer auf "Erklär die Daten" zugreifen kann

"Erklär die Daten" ist standardmäßig auf Site-Ebene aktiviert. Serveradministratoren (Tableau Server) und Site-Administratoren (Tableau Cloud) können steuern, ob "Erklär die Daten" für eine Site verfügbar ist. Weitere Informationen finden Sie unter [Deaktivieren oder Aktivieren von "Erklär die Daten" für eine Site](https://help.tableau.com/current/public/desktop/de-de/explain_data_enable.htm).

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">Modus</th><th class="table--plain" style="text-align: left;">Wer zugreifen kann</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Anzeigemodus</b></p></td><td class="table--plain"><p>Tableau-<b>Viewer</b>, -<b>Explorer</b> und <b>-Creators</b>, die über die Berechtigung zum Ausführen dieser Funktion verfügen, können "Erklär die Daten"-Erklärungen im Anzeigemodus ausführen und untersuchen.</p></td></tr><tr><td class="table--plain"><p><b>Bearbeitungsmodus</b></p><p style="font-weight: bold;">&nbsp;</p></td><td class="table--plain"><p>Tableau-<b>Creators</b> können "Erklär die Daten" ausführen, wenn sie eine Ansicht in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Cloud oder Tableau Server bearbeiten. <b>Explorer</b>, die über die Berechtigung zum Ausführen von "Erklär die Daten" und über Bearbeitungsberechtigungen verfügen, können "Erklär die Daten" ausführen, wenn sie eine Arbeitsmappe in Tableau Cloud oder Tableau Server bearbeiten.</p><p>Creators und Interaktoren mit Bearbeitungsberechtigungen können neue Arbeitsblätter zur weiteren Analyse öffnen.</p><p>Außerdem können Sie auch mithilfe von "Erklär die Daten"-Einstellungen steuern, wer die Funtion "Erklär die Daten" verwenden kann und was sichtbar sein soll.</p></td></tr></tbody></table>

## Steuern, wer "Erklär die Daten" verwenden kann und was sichtbar sein soll

Damit "Erklär die Daten" im Bearbeitungs- und Anzeigemodus in Tableau Cloud und Tableau Server verfügbar ist, muss eine Reihe von Einstellungen aktiviert werden.

### Bearbeitungsmodus

Voraussetzungen für Autoren, um "Erklär die Daten" ausführen oder Einstellungen für "Erklär die Daten" im Bearbeitungsmodus bearbeiten zu können:

- Site-Einstellung: Verfügbarkeit von "Erklär die Daten" muss auf Aktivieren festgelegt sein. Ist standardmäßig aktiviert.
- Site-spezifische Rolle: Creator oder Explorer (kann veröffentlichen)
- Berechtigungen: Die Fähigkeit "Erklär die Daten" ausführen, muss auf Erlaubt festgelegt sein. Ist standardmäßig nicht angegeben. Wenn Sie eine Arbeitsmappe (Tableau-Version 2022.1 oder früher) öffnen, die diese Berechtigung in Tableau ab der Version 2022.2 verwendet hat, müssen Sie die Fähigkeit ""Erklär die Daten" ausführen" auf "Erlaubt" zurücksetzen.

**Hinweis:** Die Fähigkeit Vollständige Daten herunterladen für einen Creator oder Explorer (kann veröffentlichen) steuert, ob ihm die Option "Vollständige Daten anzeigen" in den Erläuterungen zu Extremwerten angezeigt wird. Viewern wird die Fähigkeit "Vollständige Daten herunterladen" immer verweigert. Alle Benutzer können jedoch Details auf Datensatzebene anzeigen, wenn der Erklärungstyp "Extremwerte" in den Einstellungen für "Erklär die Daten" aktiviert ist.

Creators und Explorers mit Bearbeitungsberechtigungen und der Berechtigung ""Erklär die Daten" ausführen" können auf die **Einstellungen für "Erklär die Daten"** zugreifen, die Optionen zum Steuern folgender Punkte bieten:

- Die [Erklärungstypen](#ControlExpTypes), die im Bereich "Datenhandbuch" angezeigt werden sollen.
- Die [Felder, die in statistischen Analysen ein- oder ausgeschlossen sein sollen](#ControlFields).

Diese Optionen werden für die gesamte Arbeitsmappe festgelegt und können nur im Dialogfeld "Einstellungen für "Erklär die Daten"" festgelegt werden.

### Anzeigemodus

Voraussetzungen für alle Benutzer, um "Erklär die Daten" im Anzeigemodus ausführen zu können:

- Site-Einstellung: Verfügbarkeit von "Erklär die Daten" muss auf Aktivieren festgelegt sein. Ist standardmäßig aktiviert.
- Site-spezifische Rolle: Creator, Explorer oder Viewer
- Berechtigungen: Die Fähigkeit "Erklär die Daten" auszuführen, muss auf Erlaubt festgelegt sein. Ist standardmäßig nicht angegeben. Wenn Sie eine Arbeitsmappe (Tableau-Version 2022.1 oder früher) öffnen, die diese Berechtigung in Tableau ab der Version 2022.2 verwendet hat, müssen Sie die Fähigkeit ""Erklär die Daten" ausführen" auf "Erlaubt" zurücksetzen.

**Hinweis**: Damit Erklärungen zu entdeckten Ausreißern in dem Datenhandbuch angezeigt werden, müssen Benutzer einer Visualisierung über die Berechtigung "Erklär die Daten" für die Arbeitsmappe oder Ansicht verfügen. Der Eigentümer der Arbeitsmappe muss die Berechtigungseinstellungen für diese Arbeitsmappe in Tableau Server oder Tableau Cloud öffnen und diesem Benutzer die Berechtigung "Erklär die Daten" erteilen.

### Öffnen des Dialogfelds "Einstellungen für "Erklär die Daten""

1. Wählen Sie im Menü Analyse den Eintrag Einstellungen für "Erklär die Daten" aus. Oder klicken Sie im Bereich "Datenhandbuch" auf das Symbol für Einstellungen (unten rechts).  
      
    ![Symbol für die "Erklär die Daten"-Einstellungen, dargestellt als Zahnrad.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_settingsbutton.png)

### Ein- oder Ausschließen von Erklärungstypen, die von "Erklär die Daten" angezeigt werden

Creators und Interaktoren mit Bearbeitungsberechtigungen können Erklärungstypen auswählen, die für alle Arbeitsmappenbenutzer ausgeschlossen (oder eingeschlossen) werden sollen.

1. Klicken Sie im Dialogfeld **[Einstellungen für "Erklär die Daten"](#OpenEXDsettings)** auf die Registerkarte Erklärungstypen.  
      
    ![Eine Liste mit Typen von "Erklär die Daten"-Erklärungen mit Kontrollkästchen zum Auswählen oder Abwählen jedes Typs.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_explanationtypes.png)
2. Aktivieren oder deaktivieren Sie die gewünschten Erklärungstypen in der Liste der Erklärungstypen.
3. Klicken Sie auf OK.

Testen Sie die Einstellung, indem Sie die veröffentlichte Arbeitsmappe speichern und schließen und dann eine Ansicht aus der Arbeitsmappe im Anzeigemodus öffnen. Wählen Sie eine Markierung aus, die normalerweise Erklärungen zu Extremwerten enthält, und führen Sie dann "Erklär die Daten" aus, um die Erklärungsergebnisse zu überprüfen.

### Ein- oder Ausschließen von Feldern, die für statistische Analysen verwendet werden

Creators oder Interaktoren mit Bearbeitungsberechtigungen können Felder auswählen (oder ausschließen), die für Analysen in Frage kommen sollen.

1. Wählen Sie im Bereich "Datenhandbuch" (unten rechts) das Symbol für Einstellungen aus. Oder klicken Sie auf die Schaltfläche Bearbeiten in der Ansicht [Analysierte Felder](https://help.tableau.com/current/public/desktop/de-de/explain_data_lm_status.htm#ViewAnalyzed).  
      
    ![Schaltfläche „Bearbeiten“ im Bereich „Analysierte Felder“.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_editfields.png)
2. Klicken Sie im Dialogfeld **[Einstellungen für "Erklär die Daten"](#OpenEXDsettings)** auf die Registerkarte Felder.
3. Klicken Sie in der Liste der Felder unter Einschließen auf den Dropdown-Pfeil und wählen Sie Automatisch aus, um ein geeignetes Felder bei jeder Ausführung von "Erklär die Daten" für diese Arbeitsmappe einzuschließen.  
      
    Beachten Sie, dass Felder weniger als 500 eindeutige Werte enthalten dürfen, um in die Analyse aufgenommen zu werden.  
      
    ![Fenster mit den Einstellungen für „Erklär die Daten“ mit einer ausgewählten Kennzahl und dem erweiterten Dropdown-Menü, um Optionen zum Ein- oder Ausschließen des Felds anzuzeigen.](/tableau/current/de-de/public/desktop/de-de/Img/explaindata_excludefield.png)  
      
    Wählen Sie Nie einschließen aus, um das Feld explizit auszuschließen.  
    Wählen Sie Keine einschließen aus, um eine statistische Analyse der Daten durchzuführen, ohne Felder zu berücksichtigen.  
    Wählen Sie Zurücksetzen aus, um zu den Standardeinstellungen zurückzukehren.
4. Klicken Sie auf OK.

Testen Sie die Einstellung, indem Sie die veröffentlichte Arbeitsmappe speichern. Wählen Sie eine Markierung aus und führen Sie dann "Erklär die Daten" aus, um die Erklärungsergebnisse zu überprüfen.

## Konfigurieren von Tableau, damit Benutzer Erklärungen per E-Mail und Slack teilen dürfen

Tableau-Administratoren können steuern, ob Erklärungen im Ansichtsmodus per E-Mail oder Slack mit anderen Tableau-Benutzern geteilt werden können.

Gehen Sie wie folgt vor, um Benachrichtigungen und Freigaben per E-Mail und Slack in Tableau Cloud oder Tableau Server zu erlauben:

1. Klicken Sie auf Einstellungen.
2. Führen Sie auf der Registerkarte "Allgemein" einen Bildlauf nach unten zu Benachrichtigungen verwalten durch.
3. Wählen Sie für "Zusammenarbeit" die Option Freigeben für In Tableau, E-Mail und Slack aus.

Um Erklärungen über Slack zu teilen, muss die Tableau-App für Ihren Slack-Arbeitsbereich eingerichtet sein. Das Teilen von Erklärungen mit Slack ist in Tableau Cloud standardmäßig aktiviert.

In Tableau Server muss ein Administrator die Tableau-App für Slack einrichten. Weitere Informationen finden Sie unter [Integrieren von Tableau mit einem Slack-Workspace](https://help.tableau.com/current/server/de-de/slack_admin.htm).