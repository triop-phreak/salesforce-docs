---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40caacfe34501c23a99d108ef46a6ec86a4575273fedb5b2f7f227eb7f47e169
title: Installieren über die Benutzeroberfläche
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/desktopdeploy/desktop_deploy_download_and_install.md
canonical_url: https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_download_and_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0ad501547303fe390596c2a400c123fe7956991dbc59cd4259b54d20c288a68
description: Install Tableau Desktop, Prep Builder, or Public Edition from the user interface.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Installieren über die Benutzeroberfläche

Die Artikel in diesem Abschnitt beschreiben, wie Sie Tableau Desktop oder Tableau Prep Builder über die Benutzeroberfläche installieren. Ebenfalls enthalten sind Anweisungen zur Installation der Tableau Desktop Public Edition, für die keine Aktivierung erforderlich ist.

Informationen zur Aktivierung Ihres Produkts finden Sie:

- Für die Befehlszeile unter [Installieren über die Befehlszeile](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_automate.htm).
- Für die die Benutzeroberfläche unter [Registrieren und Aktivieren über die Benutzeroberfläche](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_activate_license.htm).

**Hinweis**: Wenn Sie ein Upgrade durchführen, finden Sie unter [Aktualisieren von Tableau Desktop und Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_upgrade.htm) Informationen zur Vorbereitung eines Upgrades.

Tableau legt bei der Installation eine Standardkonfiguration für die Anzeigesprache und den Repository-Ordner fest. Falls gewünscht, können Sie diese Einstellungen nach Abschluss der Installation ändern. Tableau aktiviert standardmäßig auch bestimmte Features für Sie, wie zum Beispiel die Nutzungsberichterstattung oder automatische Produktaktualisierungen (nur Tableau Desktop). Informationen zur Deaktivierung dieser Funktionen wie auch zur Änderung weiterer Standardeinstellungen finden Sie unter [Ändern der Installationseinstellungen nach der Installation](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_setting_changes.htm).

## Voraussetzungen

- **Installationsprogramme**: Informationen darüber, wo Sie die Installationsprogramme für Tableau Desktop, Tableau Desktop Public Edition, Tableau Prep Builder und Tableau Reader finden und herunterladen können, finden Sie unter [Wo finde ich das richtige Installationsprogramm?](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_download.htm).
- **Kompatibilität mit Server**: Tableau-Produkte werden nicht immer gleichzeitig veröffentlicht. Wenn Sie eine neue Version von Tableau Desktop installieren, stellen Sie sicher, dass diese mit Tableau Server kompatibel ist. Siehe [Suchen und Lösen von Kompatibilitätsproblemen](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_compatibility.htm).
- **Installieren von Tableau Desktop und Prep auf demselben Computer**: Tableau Prep Builder ist für die Arbeit mit Tableau Desktop konzipiert. Es wird empfohlen, Tableau Prep Builder auf dem gleichen Computer wie Tableau Desktop zu installieren.
- **Installieren Sie Tableau Prep Builder nicht auf demselben Computer, auf dem Tableau Server ausgeführt wird**: Der Tableau Server-Ressourcen-Manager (SRM) kann nicht zwischen dem Protokollserverprozess von Tableau Server und dem Protokollserverprozess von Tableau Prep Builder unterscheiden. Wenn die Computerressourcen zur Neige gehen, beendet SRM möglicherweise den Protokollserverprozess von Tableau Prep Builder, der jedoch über keinen Wiederherstellungsmechanismus verfügt.
- **Anforderung bezüglich des Windows-Installationsprogramms**: Wenn Sie für die Installation von Tableau Desktop oder Tableau Prep Builder ein Bereitstellungstool verwenden, für das ein Windows-Installationsprogramm (`.msi`\-Datei) erforderlich ist, folgen Sie den Anweisungen unter [Extrahieren und Ausführen des Windows-Installationsprogramms (MSI)](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_automate.htm#msi), um die `.msi`\-Datei aus der `.exe`\-Datei des Tableau-Installationsprogramms zu extrahieren.

## Installieren von Tableau Desktop

1. Melden Sie sich auf dem Computer, auf dem Sie Tableau Desktop installieren möchten, als Administrator an.
2. Der nächste Schritt richtet sich nach dem verwendeten Betriebssystem:
    
    - **Unter Windows:** Führen Sie das Installationsprogramm aus und folgen Sie den Eingabeaufforderungen.
    - **Unter Mac**: Öffnen Sie die Datenträger-Image-Datei (DMG) und doppelklicken Sie auf das Installationspaket (PKG), um die Installation zu starten.
    
    Treiber für viele Datenquellen werden nicht automatisch mit Tableau Desktop installiert. Weitere Informationen finden Sie unter [Datenbanktreiber](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_intro.htm#Data_source_drivers).
3. Wenn Sie die Nutzungsberichterstattung aktivieren oder deaktivieren möchten, führen Sie die folgenden Schritte für Ihr Betriebssystem aus.
    
    Mithilfe dieser Option können wir das Nutzungsmuster erfassen, um das Produkt zu verbessern. Weitere Informationen zu dieser Option und zu deren Deaktivierung nach der Installation finden Sie unter [Deaktivieren der Nutzungsberichterstattung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_setting_changes.htm#usage). Weitere Informationen zum Typ der von uns erfassten Daten finden Sie unter [Tableau-Produktnutzungsdaten](https://www.tableau.com/de-de/product-usage-data).
    
    **Windows**
    
    - Um die Bereitstellung von Nutzungsdaten abzulehnen, aktivieren Sie das Kontrollkästchen Keine Produktnutzungsdaten senden.
    
    **Mac**
    
    - Klicken Sie unter dem Schritt Installationstyp unten links im Installationsassistenten auf Anpassen. Um das Senden von Produktnutzungsdaten abzulehnen, aktivieren Sie das Kontrollkästchen Keine Produktnutzungsdaten senden.
4. (Optional) Klicken Sie in Windows zum Anpassen der Installation auf dem Begrüßungsbildschirm Installieren auf Anpassen, und ändern Sie eine der folgenden Optionen:
    
    **Windows**
    
    ![In einem Setup-Fenster von Tableau 2023.2 werden benutzerdefinierte Installationsoptionen angezeigt.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_install_win_23_2.png)
    
    - Installationsort: Geben Sie einen anderen Speicherort für die Installation von Tableau Desktop an.
        
        **Wichtig**: Wenn Sie ein benutzerdefiniertes Verzeichnis als Installationsspeicherort angeben und planen, künftige Versionen unter demselben Speicherort zu installieren, müssen Sie einen versionsspezifischen Unterordner angeben, in dem die Installation erfolgen soll. Andernfalls müssen Sie zunächst die vorherige Version deinstallieren. Parallele Installationen mehrerer Versionen im selben Unterverzeichnis werden nicht unterstützt.
    - **Desktopverknüpfung erstellen**: Deaktivieren Sie das Kontrollkästchen, wenn automatisch eine Desktopverknüpfung für Tableau erstellt werden soll.
    - **Startmenüverknüpfung erstellen**: Deaktivieren Sie das Kontrollkästchen, wenn automatisch eine Verknüpfung für Tableau zum Startmenü hinzugefügt werden soll.
    - Auf Tableau-Produktaktualisierungen prüfen: Deaktivieren Sie das Kontrollkästchen, wenn Sie das Produktaktualisierungsfeature deaktivieren möchten. Dieses Feature sucht nach Wartungsaktualisierungen und installiert sie automatisch. Wenn Sie diese Option bei der Installation deaktivieren, wird auch die Menüoption für Benutzer deaktiviert. Weitere Informationen über das Produktaktualisierungsfeature finden Sie unter [Steuern von Produktaktualisierungen für Tableau Desktop](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_product_updates_admin.htm).
    
    **Mac**
    
    ![Benutzerdefinierte Paketinstallationsoptionen für Tableau Deskop für Mac.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_install_mac23_2.png)
    
    - Desktopverknüpfung erstellen: Aktivieren Sie dieses Kontrollkästchen, um automatisch eine Desktopverknüpfung für Tableau Prep Builder erstellen zu lassen.
    - Produktnutzungsdaten nicht senden: Aktivieren Sie dieses Kontrollkästchen, um das Senden von Produktnutzungsdaten zu unterbinden.
    - Erweiterungen aktivieren Deaktivieren Sie das Kontrollkästchen, um Dashboard-Erweiterungen zu deaktivieren und die Dashboard-Funktionalität mit Hilfe von Webanwendungen zu erweitern, die von Tableau und Drittentwicklern erstellt wurden.
    - Netzwerkfähige Erweiterungen aktivieren Deaktivieren Sie das Kontrollkästchen, um netzwerkfähige Dashboard-Erweiterungen zu deaktivieren. Netzwerkfähige Dashboarderweiterungen sind Erweiterungen, die auf Webservern ausgeführt werden, die sich innerhalb oder außerhalb Ihres lokalen Netzwerks befinden können.
    
    **Hinweis**: Nur der PostgreSQL-Treiber wird automatisch installiert. Wenn Sie andere Datenbanktreiber benötigen, können Sie diese von der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) aus installieren. Weitere Informationen finden Sie unter [Datenbanktreiber](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_intro.htm#Data_source_drivers).
5. Klicken Sie auf Installieren, um mit der Installation zu beginnen. Sollten Probleme auftreten, lesen Sie [Fehlerbehebung für Ihre Installation von Tableau Desktop oder Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_troubleshoot.htm).
6. In Windows-Umgebungen können Sie das Produkt über das Startmenü oder den Desktop starten, wenn Sie die Option zum Hinzufügen einer Startmenü- oder Desktop-Verknüpfung gewählt haben. Um das Produkt über die ausführbare Datei zu starten, wechseln Sie in das Installationsverzeichnis (standardmäßig: `C:\Program Files\Tableau\Tableau <_version_>\bin`) und wählen `tableau.exe` aus.

## Installieren von Tableau Prep Builder

1. Melden Sie sich auf dem Computer, auf dem Sie Tableau Prep Builder installieren möchten, als Administrator an.
2. Der nächste Schritt richtet sich nach dem verwendeten Betriebssystem:
    
    - **Unter Windows:** Führen Sie das Installationsprogramm aus und folgen Sie den Eingabeaufforderungen.
    - **Unter Mac**: Öffnen Sie die Datenträger-Image-Datei (DMG) und doppelklicken Sie dann auf das Installationspaket (PKG), um die Installation zu starten.
3. Akzeptieren Sie auf Aufforderung die Lizenzvereinbarung, um die Installation fortzusetzen.
4. Wenn Sie die Nutzungsberichterstattung aktivieren oder deaktivieren möchten, führen Sie die folgenden Schritte für Ihr Betriebssystem aus.
    
    Mithilfe dieser Option können wir das Nutzungsmuster erfassen, um das Produkt zu verbessern. Weitere Informationen zu dieser Option und zu deren Deaktivierung nach der Installation finden Sie unter [Deaktivieren der Nutzungsberichterstattung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_setting_changes.htm#usage). Weitere Informationen zum Typ der von uns erfassten Daten finden Sie unter [Tableau-Produktnutzungsdaten](https://www.tableau.com/de-de/product-usage-data).
    
    **Windows**
    
    - Um die Bereitstellung von Nutzungsdaten abzulehnen, aktivieren Sie das Kontrollkästchen Keine Produktnutzungsdaten senden.
    
    **Mac**
    
    - Klicken Sie unter dem Schritt Installationstyp unten links im Installationsassistenten auf Anpassen. Um das Senden von Produktnutzungsdaten abzulehnen, aktivieren Sie das Kontrollkästchen Keine Produktnutzungsdaten senden.
5. (Optional) Wenn Sie die Installation anpassen möchten, klicken Sie im Begrüßungsbildschirm Installieren für Windows oder im Schritt Installationstyp für den Mac auf Anpassen und ändern Sie die folgenden Optionen beliebig:
    
    **Windows**
    
    ![Ein Setup-Fenster für Tableau Prep Builder mit Optionen zum Anpassen der Installation.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_install_prep_mac_23_2.png)
    
    - Installationsort: Geben Sie einen anderen Speicherort für die Installation von Tableau Prep Builder an.
    - Desktopverknüpfung erstellen: Deaktivieren Sie dieses Kontrollkästchen, um die automatische Erstellung einer Desktopverknüpfung für Tableau Prep Builder zu unterbinden.
    - Startmenüverknüpfung erstellen: Deaktivieren Sie dieses Kontrollkästchen, um das automatische Hinzufügen einer Verknüpfung für Tableau Prep Builder zum Startmenü zu unterbinden.
    - Fehlerberichterstattung aktivieren: Wenn mit Tableau Prep Builder ein Problem besteht und das Programm unerwartet heruntergefahren wird, werden Absturzabbilddateien sowie Protokolle generiert und in folgenden Ordnern abgelegt: Eigenes Tableau Prep Builder-Repository > Protokolle und Eigenes Tableau Prep Builder-Repository > Protokolle > Absturzabbilddateien.
        
        Wenn diese Funktion bei der Installation deaktiviert sein soll, lassen Sie dieses Kontrollkästchen während der Installation deaktiviert. Informationen zum Deaktivieren dieser Funktion nach der Installation finden Sie unter [Deaktivieren der Fehlerberichterstattung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_setting_changes.htm#error_off).
    - > [!IMPORTANT]
        > 
        > **Wichtig:** Tableau Prep Builder ist nur als 64-Bit-Version verfügbar. Wenn Sie bereits 32-Bit-Treiber installiert haben, müssen Sie die 64-Bit-Version dieser Treiber installieren, um Ihre Daten mit Tableau Prep Builder zu verbinden.
    
    **Mac**
    
    ![Benutzerdefinierte Paketinstallationsoptionen für Tableau Prep Builder für Mac.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_install_prep_23_2.png)
    
    - Desktopverknüpfung erstellen: Aktivieren Sie dieses Kontrollkästchen, um automatisch eine Desktopverknüpfung für Tableau Prep Builder erstellen zu lassen.
    - Produktnutzungsdaten nicht senden: Aktivieren Sie dieses Kontrollkästchen, um das Senden von Produktnutzungsdaten zu unterbinden.
    - Wiederherstellung nach Absturz aktivieren: Deaktivieren Sie das Kontrollkästchen, um die Dateiwiederherstellung zu deaktivieren. Bei einem Absturz werden Schemadateien nicht automatisch gespeichert. Weitere Informationen zum Verwalten dieser Option nach der Installation finden Sie unter [Deaktivieren der Dateiwiederherstellung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_setting_changes.htm#autosave_off).
6. Klicken Sie auf Installieren, um mit der Installation des Produkts zu beginnen.
7. In Windows-Umgebungen können Sie das Produkt über das Startmenü oder den Desktop starten, wenn Sie die Option zum Hinzufügen einer Startmenü- oder Desktop-Verknüpfung gewählt haben. Um das Produkt über die ausführbare Datei zu starten, wechseln Sie in das Installationsverzeichnis (standardmäßig: `C:\Program Files\Tableau\Tableau Prep Builder<_version_`\> und wählen `Tableau Prep Builder.exe` aus.

## Installieren von Tableau Desktop Public Edition

1. Melden Sie sich auf dem Computer, auf dem Sie Tableau Desktop Public Edition installieren möchten, als Administrator an.
2. Der nächste Schritt richtet sich nach dem verwendeten Betriebssystem:
    
    - **Unter Windows:** Führen Sie das Installationsprogramm aus und folgen Sie den Eingabeaufforderungen.
    - **Unter Mac**: Öffnen Sie die Datenträger-Image-Datei (DMG) und doppelklicken Sie dann auf das Installationspaket (PKG), um die Installation zu starten.
3. Vergewissern Sie sich auf dem Willkommensbildschirm, dass es sich bei dem Produkt um die Tableau Desktop Public Edition handelt, und akzeptieren Sie die Lizenzvereinbarung, um die Installation fortzusetzen.
    
    ![Das Setup-Fenster für Tableau Desktop Public Edition mit einer Aufforderung, den Lizenzbedingungen zuzustimmen.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_install_pub.png)
4. Wenn Sie die Nutzungsberichterstattung aktivieren oder deaktivieren möchten, führen Sie die folgenden Schritte für Ihr Betriebssystem aus.
    
    Mithilfe dieser Option können wir das Nutzungsmuster erfassen, um das Produkt zu verbessern. Weitere Informationen zu dieser Option und zu deren Deaktivierung nach der Installation finden Sie unter [Deaktivieren der Nutzungsberichterstattung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_setting_changes.htm#usage). Weitere Informationen zum Typ der von uns erfassten Daten finden Sie unter [Tableau-Produktnutzungsdaten](https://www.tableau.com/de-de/product-usage-data).
    
    **Windows**
    
    - Um die Bereitstellung von Nutzungsdaten abzulehnen, aktivieren Sie das Kontrollkästchen Keine Produktnutzungsdaten senden.
    
    **Mac**
    
    - Klicken Sie unter dem Schritt Installationstyp unten links im Installationsassistenten auf Anpassen. Um das Senden von Produktnutzungsdaten abzulehnen, aktivieren Sie das Kontrollkästchen Keine Produktnutzungsdaten senden.
5. (Optional) Wenn Sie die Installation anpassen möchten, klicken Sie im Begrüßungsbildschirm Installieren für Windows oder im Schritt Installationstyp für den Mac auf Anpassen und ändern Sie die folgenden Optionen beliebig:
    
    **Windows**
    
    ![Das Setup-Fenster von Tableau Public 2023.2 mit Installationsoptionen.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_install_pub_cust.png)
    
    - Installationsort: Geben Sie einen anderen Speicherort für die Installation von Tableau Prep Builder an.
    - Desktopverknüpfung erstellen: Deaktivieren Sie dieses Kontrollkästchen, wenn Sie nicht möchten, dass automatisch eine Desktopverknüpfung für Tableau Desktop Public Edition erstellt wird.
    - Startmenüverknüpfung erstellen: Deaktivieren Sie dieses Kontrollkästchen, wenn Sie nicht möchten, dass automatisch eine Startmenüverknüpfung für Tableau Desktop Public Edition erstellt wird.
    - Auf Tableau-Produktaktualisierungen prüfen: Deaktivieren Sie das Kontrollkästchen, wenn Sie das Produktaktualisierungsfeature deaktivieren möchten. Dieses Feature sucht nach Wartungsaktualisierungen und installiert sie automatisch. Wenn Sie diese Option bei der Installation deaktivieren, wird auch die Menüoption für Benutzer deaktiviert.
    
    **Mac**
    
    ![Ein Tableau Public-Installationsbildschirm mit Installationsoptionen.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_install_pub_mac_23_2.png)
    
    - Desktopverknüpfung erstellen: Aktivieren Sie dieses Kontrollkästchen, um automatisch eine Desktopverknüpfung für Tableau Prep Builder erstellen zu lassen.
    - Produktnutzungsdaten nicht senden: Aktivieren Sie dieses Kontrollkästchen, um das Senden von Produktnutzungsdaten zu unterbinden.
6. Klicken Sie auf Installieren, um mit der Installation des Produkts zu beginnen.

## Andere Artikel in diesem Abschnitt