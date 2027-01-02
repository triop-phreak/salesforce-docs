---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8041cd0e874b8616bccf775ab1219d98e873a92b36a41c7de16e40b6062bf97
title: Selbstständige Bereitstellung einer einzelnen Tableau Server-Installation in Microsoft Azure
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/ts_azure_single_server.md
canonical_url: https://help.tableau.com/current/server/de-de/ts_azure_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3f0a031c3fd7a18743be7e5a020035a24609677ab3c2fb044d3fce3216193fe
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Selbstständige Bereitstellung einer einzelnen Tableau Server-Installation in Microsoft Azure

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Sie können Tableau Server auf einem virtuellen Microsoft Azure-Computer (VM) installieren und ausführen. Tableau Server ist eine Online-Lösung, mit der Benutzer die in Tableau erstellten Inhalte teilen, weitergeben und gemeinsam nutzen können.

Führen Sie die folgenden Aufgaben durch, um Tableau Server auf einem virtuellen Microsoft Azure-Computer zu installieren und auszuführen:

## Schritt 1: Einrichten eines virtuellen Azure-Computers

Erstellen Sie einen virtuellen Computer (VM) für Microsoft Azure, auf dem Sie Tableau Server installieren werden.

1. Melden Sie sich beim [Microsoft Azure-Portal](https://portal.azure.com/) (https://portal.azure.com) an.
2. Klicken Sie auf dem Microsoft Azure-Dashboard auf **Neu**.
3. Wählen Sie unter **Azure Marketplace** die Option **Berechnen** aus, und klicken Sie auf dem Blatt **Neu** auf **Alle anzeigen**.
4. Wählen Sie auf dem Blatt **Berechnen** den Eintrag **Windows Server** aus, und wählen Sie dann auf dem Blatt **Windows Server** den Eintrag **Windows Server 2016 Datacenter** aus.
5. Überprüfen Sie die Informationen auf dem Blatt **Windows Server 2016 Datacenter**. Wählen Sie in der Dropdown-Liste **Bereitstellungsmodell auswählen** den Eintrag **Ressourcen-Manager** aus, und klicken Sie dann auf **Erstellen**.
6. Geben Sie auf dem Blatt **Virtuellen Computer erstellen** – **Grundlagen** die folgenden Informationen an:
    
    1. **Name:** Geben Sie einen Namen für Ihren virtuellen Computer (VM) ein. Der Name darf maximal 15 Zeichen enthalten.
    2. **VM-Datenträgertyp:** Wählen Sie "SSD" aus.
    3. **Benutzername:** Geben Sie Ihren Benutzernamen ein. Mithilfe dieses Benutzernamens melden Sie sich per Remote Desktop Protocol (RDP) bei dem virtuellen Computer an.
    4. **Kennwort:** Geben Sie Ihr Kennwort ein. Mithilfe dieses Kennworts melden Sie sich per RDP bei dem virtuellen Computer an.
    5. **Abonnement:** Das Azure-Abonnement, dem dieser virtuelle Computer zugeordnet werden soll.
    6. **Ressourcengruppe:** Wählen Sie **Neu erstellen** aus, und geben Sie dann den Namen einer neuen Ressourcengruppe ein, die die Ressourcen des virtuellen Computers hostet.
    7. **Speicherort:** Der Speicherort der neuen Ressourcengruppe.
7. Klicken Sie am unteren Rand des Blatts **Grundlagen** auf **OK**.
8. Klicken Sie auf dem Blatt **Virtuellen Computer erstellen** – **Größe auswählen** auf **Alle anzeigen**, um alle verfügbaren Größen für virtuelle Computer anzuzeigen.
9. Wählen Sie einen VM aus, der die [Systemanforderungen](https://help.tableau.com/current/server/de-de/ts_azure_virtual_machine_selection.htm) für Tableau Server erfüllt. Wählen Sie beispielsweise die Größe **DS13\_V2** aus, und klicken Sie dann auf **Auswählen**.
10. Klicken Sie auf dem Blatt **Virtuellen Computer erstellen** – **Einstellungen** unter **Netzwerk** auf **Netzwerksicherheitsgruppe (Firewall)**.
11. Klicken Sie auf dem Blatt **Netzwerksicherheitsgruppe erstellen** auf **Eingangsregel hinzufügen**.
12. Als Nächstes erstellen Sie die Eingangsregeln, die zulassen, dass bestimmte Typen des internen Datenverkehrs Ihren virtuellen Computer erreichen. Wählen Sie auf dem Blatt **Eingangssicherheitsregel hinzufügen** im Dropdown-Listenfeld **Dienst** den Eintrag **HTTP** aus.
13. Weisen Sie der Regel im Feld **Priorität** eine Priorität zu, beispielsweise 100. Kleinere Zahlen werden zuerst verarbeitet. Eine Regel mit der Priorität 100 wird beispielsweise vor einer Regel mit der Priorität 110 verarbeitet.
14. Geben Sie im Feld **Name** einen Namen für die Eingangsregeln ein, beispielsweise HTTP Port-80, und klicken Sie dann auf **OK**.
15. Wiederholen Sie die Schritte 11 bis 14, um eine zweite Regel für den HTTPS-Dienst mit der Priorität 101 zu erstellen.
16. Wenn der Vorgang abgeschlossen ist, sollte das Dialogfeld **Netzwerksicherheitsgruppe erstellen** drei Regeln beinhalten, die den RDP-, HTTP- und HTTPS-Zugriff zulassen. Klicken Sie auf **OK**.
17. Überprüfen Sie auf dem Blatt **Virtuellen Computer erstellen** – **Erstellen** unter **Zusammenfassung** Ihre Einstellungen, und klicken Sie auf **Erstellen**.
    
    Sobald der VM-Bereitstellungsprozess abgeschlossen ist und der virtuelle Computer ausgeführt wird, klicken Sie im Azure-Dashboard auf die Kachel Ihres virtuellen Computers.
18. Klicken Sie unter **Einstellungen** auf **Datenträger**.
    
    **Hinweis:** Ihr virtueller Computer wurde nur mit einem Datenträger bereitgestellt. Es wird empfohlen, einen zweiten Datenträger hinzuzufügen und Tableau Server auf einem eigenen Datenträger zu installieren.
19. Klicken Sie auf dem Blatt **Datenträger** unter **Datenträger** auf **Datenträger hinzufügen**. Wählen Sie in der Spalte **Name** in der Dropdown-Liste **Keine verwalteten Datenträger verfügbar** die Option **Datenträger erstellen** aus.
20. Geben Sie auf dem Blatt **Verwalteten Datenträger erstellen** im Feld **Name** einen Namen für den Datenträger ein.
21. Legen Sie den Wert im Feld **Größe (GiB)** auf **128**, **512** oder **1024** fest, und klicken Sie dann auf **Erstellen**.
    
    **Hinweis:** Obwohl für das Feld **Größe** beliebige Zahlen zulässig sind, rundet Azure den bereitgestellten Speicher gemäß den aktuellen drei Optionen für die Premium-Speicherdatengröße auf einen dieser Werte auf. Es wird empfohlen, mindestens **512** GiB auszuwählen. Diese Einstellung gewährleistet eine minimal akzeptable IOPS- und Durchsatzmenge.
22. Wählen Sie in der Spalte **Hostzwischenspeicherung** den Eintrag **Keine** aus, und klicken Sie dann auf **Speichern**.

## Schritt 2: Herstellen einer Verbindung zum virtuellen Azure-Computer

Verwenden Sie Remote Desktop Protocol (RDP) auf einem Computer mit Microsoft Windows, um eine Verbindung zu Ihrem virtuellen Azure-Computer mit Microsoft Windows herzustellen. Wenn Sie sich über einen Computer verbinden, auf dem Linux ausgeführt wird, können Sie über [rdesktop](http://www.rdesktop.org/) eine Verbindung zu Ihrem virtuellen Azure-Computer herstellen, auf dem Microsoft Windows installiert ist. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu und Anmelden bei einem virtuellen Azure-Computer mit Windows](https://docs.microsoft.com/de-de/azure/virtual-machines/windows/connect-logon) auf der Microsoft Azure-Website.

1. Klicken Sie auf dem Azure Dashboard auf die Kachel Ihres virtuellen Computers, und klicken Sie dann auf **Verbinden**, um die RDP-Datei für Ihren virtuellen Computer herunterzuladen und zu verwenden.
    
    **Hinweis:** Sie können die RDP-Datei speichern, sodass Sie jederzeit eine Verbindung zu dem virtuellen Computer herstellen können.
2. Doppelklicken Sie auf die RDP-Datei. Wenn eine Warnung angezeigt wird mit dem Hinweis, dass der Herausgeber der Remote-Verbindung nicht identifiziert werden kann, klicken Sie auf **Verbinden**.
3. Geben Sie im Dialogfeld **Windows-Sicherheit** den Namen und das Kennwort ein, die Sie zuvor beim Erstellen der Instanz angegeben haben, und klicken Sie dann auf **OK**.
    
    **Hinweis:** Wenn Sie bereits bei einer Windows-Domäne angemeldet sind, enthält das Dialogfeld möglicherweise Optionen zum Herstellen der Verbindung als Domänenbenutzer. Ist dies der Fall, sollten Sie die Anmeldeinformationen unter **Anderer Benutzer** eingeben. Wählen Sie unter dem Kennwortfeld Ihren lokalen Computer als Domäne aus.

## Schritt 3: Hinzufügen eines zweiten Datenträgers zu Ihrem virtuellen Azure-Computer

Sie müssen den zuvor von Ihnen hinzugefügten Datenträger konfigurieren, bevor er von Windows Server erkannt wird. Sie installieren Tableau Server auf diesem Datenträger in [Selbstständige Bereitstellung einer einzelnen Tableau Server-Installation in Microsoft Azure](#Step4).

1. Klicken Sie auf dem virtuellen Azure-Computer mit Microsoft Windows mit der rechten Maustaste auf die Schaltfläche **Start**, und wählen Sie **Ausführen** aus.
2. Öffnen Sie die **Datenträgerverwaltung**. Geben Sie **diskmgmt.msc** ein, und drücken Sie dann die **Eingabetaste**.
3. Klicken Sie im Dialogfeld **Datenträgerinitialisierung** auf **OK**.
4. Klicken Sie mit der rechten Maustaste auf Datenträger 2, und wählen Sie **Neues einfaches Volume** aus.
5. Klicken Sie im **Assistenten zum Erstellen neuer einfacher Volumes** auf den einzelnen Bildschirmen auf **Weiter**, und akzeptieren Sie die Standardwerte, bis Sie den letzten Bildschirm erreichen. Klicken Sie dann auf **Fertig stellen**.
6. Wenn eine Eingabeaufforderung zum Formatieren des Datenträgers angezeigt wird, klicken Sie auf **Datenträger formatieren**, und klicken Sie dann im Dialogfeld **Neues Volume formatieren** auf **Start**.

## Schritt 4: Installieren von Tableau Server auf dem virtuellen Azure-Computer

Das Installieren von Tableau Server auf Ihrem virtuellen Computer (VM) für Microsoft Azure ähnelt der Installation auf einem beliebigen anderen Server.

**Hinweis:**

- Sie können die lokale Authentifizierung oder die Active Directory-Authentifizierung auswählen. Wenn Sie jedoch die Active Directory-Authentifizierung auswählen, muss Active Directory für Azure eingerichtet werden. Weitere Informationen dazu finden Sie unter [Installieren eines Active Directory-Replikat-Domänencontrollers in einem virtuellen Azure-Netzwerk](https://azure.microsoft.com/de-de/documentation/articles/virtual-networks-install-replica-active-directory-domain-controller/) in der Microsoft Azure-Dokumentation.
- Der Benutzer für "Als Benutzer ausführen" muss ein lokaler Benutzer der Serverinstanz sein.

1. Kopieren Sie das Tableau Server-Installationsprogramm auf den Datenträger, den Sie dem virtuellen Computer hinzugefügt haben, indem Sie einen der folgenden Schritte ausführen:
    
    - Kopieren Sie das Tableau Server-Installationsprogramm auf den Datenträger, den Sie dem virtuellen Computer hinzugefügt haben, indem Sie einen der folgenden Schritte ausführen:
        
        - **Laden Sie das Installationsprogramm direkt herunter**. Während Sie bei dem virtuellen Computer angemeldet sind, öffnen Sie einen Browser, navigieren Sie zur [Tableau Server-Downloadseite](http://www.tableau.com/de-de/products/server/download), und laden Sie die 64-Bit-Version von Tableau Server herunter.
            
            **Hinweis:** Laut der erweiterten Standard-Sicherheitskonfiguration von Windows Server ist Internet Explorer für die Internetzone immer auf "Hoch" festgelegt. Diese Einstellung kann für die jeweilige Zone nicht geändert werden. Demzufolge müssen Sie beim Navigieren zu öffentlichen Sites mit Internet Explorer diese Sites der Liste der vertrauenswürdigen Sites hinzufügen.
        - **Kopieren Sie das Installationsprogramm auf den virtuellen Computer**. Wenn auf Ihrem Computer bereits eine Kopie des Tableau Server\-Installationsprogramms vorhanden ist, kopieren Sie es auf den Datenträger, den Sie Ihrer VM zugefügt haben. Erstellen Sie auf dem virtuellen Computer einen Ordner für das Installationsprogramm. Laden Sie die Tableau Server\-Installationsprogrammdatei (z. B. "TableauServer-64bit-10.5.exe") von Ihrem Computer auf den virtuellen Computer hoch.
    - **Kopieren Sie das Installationsprogramm auf den virtuellen Computer**. Wenn auf Ihrem Computer bereits eine Kopie des Tableau Server\-Installationsprogramms vorhanden ist, kopieren Sie es auf den virtuellen Computer. Erstellen Sie auf dem virtuellen Computer einen Ordner für das Installationsprogramm. Laden Sie die Tableau Server\-Installationsprogrammdatei (z. B. "TableauServer-64bit-10.5.exe") von Ihrem Computer auf den virtuellen Computer hoch.
2. Führen Sie das Tableau Server\-Installationsprogramm auf dem virtuellen Computer aus, um den Server-Installationsprozess zu starten. Der Installationsprozess funktioniert genau so wie auf jedem anderen Server. Weitere Informationen finden Sie unter [Installieren und Konfigurieren von Tableau Server](https://help.tableau.com/current/server/de-de/install_config_top.htm).

## Schritt 5: Zugreifen auf den virtuellen Azure-Computer über einen Remote-Browser

Stellen Sie sicher, dass Benutzer auf den virtuellen Azure-Computer (VM) zugreifen können, wo Sie Tableau Server installiert haben.

1. Navigieren Sie im Microsoft Azure-Portal zur Seite **Übersicht** des virtuellen Computers. Beachten Sie die öffentliche IP-Adresse des virtuellen Computers.
2. (Optional) Wenn Sie Ihrem virtuellen Computer einen Hostnamen zuordnen möchten, klicken Sie auf die öffentliche IP-Adresse.
3. Öffnen Sie auf einem anderen Computer (nicht auf dem virtuellen Computer) einen Browser.
4. Geben Sie im Browser die IP-Adresse oder den DNS-Namen der Tableau Server\-Installation auf dem virtuellen Computer ein.
    
    Beispiele:
    
    `http://13.64.47.61` oder `http://tableauonazure.westus.cloudapp.azure.com`
5. Wenn Sie keine Verbindung zu der Instanz herstellen können, schlagen Sie unter [Fehlerbehebung für Tableau Server in Microsoft Azure](https://help.tableau.com/current/server/de-de/ts_azure_troubleshooting.htm) nach.

## Schritt 6: Veröffentlichen von Daten in Tableau Server auf dem virtuellen Azure-Computer

Nachdem Sie Tableau Server auf Ihrem virtuellen Microsoft Azure-Computer eingerichtet haben, können die Benutzer in Ihrer Organisation Arbeitsmappen und Datenquellen in Tableau Server auf dem virtuellen Computer veröffentlichen. Der Prozess ist identisch mit dem der lokalen Installation von Tableau Server. Die Ausnahme dabei ist, dass sich Benutzer bei dem Server anmelden müssen, der auf dem virtuellen Computer ausgeführt wird.

Bevor Sie Veröffentlichungen durch Benutzer zulassen, stellen Sie sicher, dass die einzelnen Benutzer in Tableau Server mit der Site-spezifischen Rolle des Herausgebers erstellt wurden und dass sie über Herausgeber-Berechtigungen verfügen. Weitere Informationen finden Sie unter [Hinzufügen von Benutzern zu Tableau Server](https://help.tableau.com/current/server/de-de/users_add.htm).

Zum Veröffentlichen von Arbeitsmappen und Datenquellen in Tableau Server müssen sich die Benutzer mithilfe der IP-Adresse (oder des optionalen DNS-Hostnamens), die Sie für den virtuellen Computer erstellt haben (z. B. `http://13.64.47.61` oder `http://tableauonazure.westus.cloudapp.azure.com`), und ihres zugewiesenen Benutzernamens und Kennworts bei dem Server anmelden. Weitere Informationen dazu finden Sie unter [Veröffentlichen von Arbeitsmappen auf einem Tableau Server](https://help.tableau.com/current/pro/desktop/de-de/help.htm) in der Tableau-Dokumentation.

## Schritt 7: Verwalten der Tableau Server-Lizenzen beim Herunterfahren oder Löschen des virtuellen Microsoft Azure-Computers

Stellen Sie sicher, dass Ihr virtueller Microsoft Azure-Computer (VM) eine statische MAC-Adresse oder statische VM-ID verwendet. Wenn Ihr virtueller Microsoft Azure-Computer keine statische MAC-Adresse oder statische VM-ID verwendet, müssen Sie die Tableau Server-Lizenz deaktivieren, bevor Sie die Instanz beenden. Andernfalls ist Ihr Tableau Server beim Herunterfahren des virtuellen Microsoft Azure-Computers möglicherweise nicht mehr lizenziert, wodurch Sie Ihre Lizenz beim Neustart des virtuellen Computers erneut aktivieren müssen. Wenn Sie den virtuellen Computer über das Azure-Portal anhalten, wird zudem die Ressourcenzuweisung aufgehoben und es fallen keine weiteren Gebühren an, außer für die Speicherung. Falls Sie jedoch den virtuellen Computer anhalten, indem Sie das Betriebssystem herunterfahren, wird die Ressourcenzuweisung nicht von Azure aufgehoben, und es fallen weiterhin Gebühren an.

Durch das Löschen eines virtuellen Computers werden alle Ressourcenzuweisungen aufgehoben, einschließlich des externen Speichers. Sie können Ihren virtuellen Computer löschen, wenn Sie ihn nicht mehr benötigen. Deaktivieren Sie stets Ihre Tableau Server\-Lizenz, bevor Sie Ihren virtuellen Computer herunterfahren und löschen.

Führen Sie die folgenden Schritte aus, bevor Sie Ihren virtuellen Computer löschen:

1. Melden Sie sich bei Ihrem virtuellen Computer an.
2. Erstellen Sie eine Sicherung von Tableau Server, und kopieren Sie anschließend die `.tsbak`\-Datei in ein anderes Verzeichnis, das auch dann zugänglich ist, wenn der virtuelle Computer nicht mehr verfügbar ist. Weitere Informationen dazu finden Sie unter [Durchführen einer vollständigen Sicherung und Wiederherstellen von Tableau Server](https://help.tableau.com/current/server/de-de/backup_restore.htm).
3. Verwenden Sie den Befehl [tsm licenses deactivate](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm#TSMDeactivate), um Ihren Tableau Server\-Lizenzschlüssel zu deaktivieren. Sie können Ihren virtuellen Computer nun herunterfahren und löschen.