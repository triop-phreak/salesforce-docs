---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67e05f37b98868e4b0e8d37987468c98dc28db94f11c3cae920fa5607d1d8dca
title: Registrieren und Aktivieren über die Benutzeroberfläche
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/desktopdeploy/desktop_deploy_activate_license.md
canonical_url: https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_activate_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 088631264a5e1d6df80e67f720d28bd6e707d989b31f1593f38bccf462b697cb
description: Register and activate Tableau Desktop from the UI, including offline activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Registrieren und Aktivieren über die Benutzeroberfläche

Nach Abschluss des Installationsvorgangs müssen Sie sich registrieren und Ihr Produkt aktivieren.

**Hinweis:** Tableau Desktop Free Edition braucht nicht aktiviert zu werden, Sie werden jedoch aufgefordert, sich bei Tableau.com anzumelden, um sich zu registrieren.

Sie können Ihre Lizenz auf eine der folgenden Arten aktivieren:

- **Über die Benutzeroberfläche**: Folgen Sie den Anweisungen in diesem Thema. Sie benötigen den zuvor gespeicherten Product Key. Wenn der Computer, auf dem Sie das Produkt installieren, über Internetzugriff verfügt, werden Sie während der Installation bei der Produktaktivierung angeleitet.
- **Mit** Anmeldungsbasierte Lizenzverwaltung: Wenn Sie Tableau Server mit einem Produktschlüssel verwenden, der eine Login-basierte Lizenzverwaltung unterstützt, können Sie Tableau Desktop und Tableau Prep Builder mit einem Klick aktivieren. Weitere Information finden Sie unter [Login-basierte Lizenzverwaltung](https://help.tableau.com/current/server/de-de/license_lblm.htm).
- **Offline-Installation**: Wenn Sie das Produkt auf einem Computer ohne Internetzugriff installieren oder wenn Ihre Unternehmensfirewall oder Ihr Proxy den Zugriff auf die Site `licensing.tableau.com` unterbindet, müssen Sie für die [Offline-Aktivierung des Produkts](#offline) einige zusätzliche Schritte ausführen. Um Tableau Prep Builder offline zu aktivieren, müssen Sie Tableau Desktop verwenden.
- **Über die Befehlszeile**: Anweisungen finden Sie unter [Aktivieren von Tableau Desktop und Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_automate.htm#license) und [Registrieren von Tableau Desktop und Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_automate.htm#register).
- **Online aktivieren**: Wenn Sie Tableau Cloud haben, melden Sie sich bei Tableau Cloud an, um Tableau Desktop oder Tableau Prep Builder zu aktivieren und zu verwenden. Weitere Informationen finden Sie unter [Aktivieren Ihrer Tableau Cloud-Site](https://www.tableau.com/de-de/support/online-admin/license-based-management).

**Hinweis**: Wie Sie Ihren Produktschlüssel verschieben oder deaktivieren können, erfahren Sie unter [Verschieben oder Deaktivieren von Product Keys](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_move_or_deactivate.htm)

Wenn Sie ein Tableau Cloud\-Kunde sind oder LBLM (Login-basiertes Lizenzmanagement) für Tableau Server aktiviert oder eine Creator-Lizenz erworben haben, folgen Sie diesen Schritten.

1. Öffnen Sie nach Abschluss des Installationsvorgangs Tableau Desktop. Hierdurch wird das Formular für die Tableau-Registrierung geöffnet, über das Sie sich registrieren und Ihr Produkt aktivieren können.
2. Füllen Sie die Felder auf dem Registrierungsformular aus und klicken Sie auf Tableau aktivieren.
    
    ![Das Anmeldeformular für die Testversion von Tableau Prep Builder.](/tableau/current/de-de/desktopdeploy/de-de/Img/OfflineActivation_ActivateDialogRegTab.png)
3. Wählen Sie eine der folgenden Optionen aus:
    
    - Tableau kostenlos verwenden: Nutzen Sie Tableau Desktop Free Edition, wann immer Sie möchten. Sie können eine jederzeit kostenpflichtige Lizenz aktivieren, um auf alle Funktionen, einschließlich Freigeben und Veröffentlichen, zugreifen zu können.
    - Mit einem Produktschlüssel aktivieren: Verwenden Sie diese Option, wenn Sie die Aktivierung über die Benutzeroberfläche vornehmen und über einen Product Key verfügen.
    - Durch Anmelden auf einem Server aktivieren: Verwenden Sie diese Option, wenn Sie Anmeldungsbasierte Lizenzverwaltung verwenden, um Ihr Produkt zu aktivieren.
    
    ![Bildschirm zur Tableau-Aktivierung mit Optionen zur Verwendung eines Produktschlüssels oder zur Anmeldung bei einem Server](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_offline_act.png)

- **Tableau kostenlos verwenden**: Melden Sie sich bei Tableau an oder erstellen Sie ein Tableau-Konto, um Tableau Desktop Free Edition zu installieren.
- **Aktivierung mit einem Produktschlüssel**: Wenn Sie die Aktivierung mit einem Produktschlüssel vornehmen, löschen Sie den vorhandenen Text im Feld Product Key eingeben. Kopieren Sie Ihren Produktschlüssel (aus dem Speicherort, an dem Sie ihn beim [Auffinden des Product Keys](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_product_key.htm) gespeichert haben), fügen Sie ihn in das Textfeld ein, und klicken Sie dann auf Aktivieren.
    
    ![Eine Seite zur Tableau-Aktivierung, auf der Sie nach einem Produktschlüssel gefragt werden.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_activation_product_key.png)
    
    Ein zweiter Bildschirm zum Abschließen des Aktivierungsvorgangs wird angezeigt. Klicken Sie auf Weiter, um den Vorgang abzuschließen.
    
    ![Ein grünes Häkchen bestätigt die erfolgreiche Aktivierung von Tableau.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_activation_success.png)
    
    Wenn Tableau keine Verbindung zu der Site herstellen kann, die diesen Product Key authentifiziert, kann die Aktivierung nicht abgeschlossen werden. Schließen Sie den Aktivierungsprozess nach den Anweisungen unter [Offline-Aktivierung des Produkts](#offline) ab.

- **Aktivierung durch Anmeldung bei einem Server**: Geben Sie bei Aktivierung mit Anmeldungsbasierte Lizenzverwaltung die URL für Ihren Server ein und klicken Sie auf Verbinden.
    
    ![Das Tableau-Server-Anmeldefenster mit Feldern zur Eingabe Ihrer Serveradresse und Schaltflächen zum Verbinden oder Abbrechen.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_activate_reg.png)
    
    Melden Sie sich bei Ihrem Server an, füllen Sie bei Bedarf die Registrierungsseite aus und klicken Sie auf Registrieren.
    
    ![Eine Tableau-Anmeldeseite mit Feldern für Benutzernamen, Kennwort und einer Anmeldeschaltfläche.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_activate_lblm2.png)

- **Aktivierung durch Anmeldung bei einem Server für Tableau Cloud**: Wenn Sie die Aktivierung über Tableau Cloud vornehmen, klicken Sie auf Tableau Cloud.
    
    ![Das Tableau-Server-Anmeldefenster mit Feldern zur Eingabe Ihrer Serveradresse und Schaltflächen zum Verbinden oder Abbrechen.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_activate_reg.png)
    
    Melden Sie sich bei Ihrem Tableau Cloud\-Konto an.
    
    ![Ein Tableau Cloud-Anmeldebildschirm mit einem Formular, in das Benutzer ihre E-Mail-Adresse eingeben und sich anmelden können.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_activate_cloud.png)

1. Starten Sie Tableau Prep Builder.
2. Wählen Sie auf der Aktivierungsseite eine der folgenden Optionen:
    
    - Testversion starten: Wählen Sie diese Option, wenn Sie keinen Product Key haben, aber Tableau Prep Builder testen möchten.
    - Mit einem Produktschlüssel aktivieren: Verwenden Sie diese Option, wenn Sie die Aktivierung über die Benutzeroberfläche vornehmen und über einen Product Key verfügen.
    - Durch Anmelden auf einem Server aktivieren: Verwenden Sie diese Option, wenn Sie Anmeldungsbasierte Lizenzverwaltung verwenden, um Ihr Produkt zu aktivieren.
    - Lizenz kaufen: Wählen Sie diese Option, um zur Tableau-Website zu navigieren und eine Lizenz zu erwerben.
    
    ![Im Aktivierungsfenster von Tableau Prep Builder wird die Aktivierung der Software erläutert.](/tableau/current/de-de/desktopdeploy/de-de/Img/prep_activate.png)

- **Aktivierung mit einem Produktschlüssel**: Löschen Sie bei Aktivierung über einen Produktschlüssel den gesamten Text im Feld Product Key eingeben, kopieren Sie Ihren Produktschlüssel (von dem Ort, an dem Sie ihn während des Vorgangs zum [Auffinden des Product Keys](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_product_key.htm) gespeichert haben) und fügen Sie ihn in das Textfeld ein. Klicken Sie dann auf Aktivieren.

> ![Dialogfeld zur Aktivierung des Produktschlüssels von Tableau Prep Builder.](/tableau/current/de-de/desktopdeploy/de-de/Img/prep_productkey.png)

> Füllen Sie das Registrierungsformular aus und klicken Sie dann auf Registrieren.
> 
> ![Das Anmeldeformular für die Testversion von Tableau Prep Builder.](/tableau/current/de-de/desktopdeploy/de-de/Img/OfflineActivation_ActivateDialogRegPrep.png)

- **Aktivierung mit Anmeldungsbasierte Lizenzverwaltung**: Geben Sie bei Aktivierung mit Anmeldungsbasierte Lizenzverwaltung die URL für Ihren Tableau Server oder Tableau Cloud ein und klicken Sie auf Verbinden.

> ![Aktivierungsbildschirm von Tableau Prep Builder mit einer Eingabeaufforderung zur Eingabe der Server-URL zur Aktivierung des Produkts.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_prep_activate.png)

> Melden Sie sich bei Ihrem Server an.

> ![Eine Tableau-Anmeldeseite mit Feldern für Benutzernamen, Kennwort und einer Anmeldeschaltfläche.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_activate_lblm2.png)
> 
> Tableau Cloud\-Kunden werden umgeleitet, um sich beim Cloud-Server anzumelden.
> 
> ![Ein Tableau Cloud-Anmeldebildschirm mit einem Formular, in das Benutzer ihre E-Mail-Adresse eingeben und sich anmelden können.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_activate_cloud.png)

> Füllen Sie die Registrierungsseite aus, falls erforderlich, und klicken Sie auf Registrieren. Wenn Ihre Registrierung abgeschlossen ist, öffnet sich Tableau Prep Builder und Sie können mit der Aufbereitung Ihrer Daten beginnen.

> Sie sind neu bei Tableau Prep Builder? Testen Sie das [Tutorial zu den ersten Schritten](https://help.tableau.com/current/prep/de-de/help.htm#prep_get_started.htm), um zu erfahren, wie Sie Ihr erstes Schema erstellen.

## Offline-Aktivierung des Produkts

**Hinweis:** Apple Silicon-Installationsprogramme für Tableau Desktop und Tableau Prep Builder unterstützen derzeit keine Offline-Aktivierung. Diese Funktionalität ist für eine zukünftige Version geplant. Wenn Sie die Aktivierung offline durchführen müssen, verwenden Sie die Intel-basierten Installationsprogramme.

Wenn Sie das Produkt auf einem Computer ohne Internetzugriff installieren oder wenn Ihre Unternehmensfirewall oder Ihr Proxy den Zugriff auf die Site `licensing.tableau.com` unterbindet, müssen Sie für die Aktivierung Ihres Produkts die nachfolgenden Schritte ausführen. Für die Ausführung dieser Schritte benötigen Sie Zugriff auf einen Computer mit Internetzugang.

Wenn Sie Versionen aktualisieren und Ihre Wartungsgebühren seit Abschluss der letzten Offline-Aktivierung bezahlt haben (nur Tableau Desktop), wenden Sie sich per E-Mail an den [Tableau-Kundenservice](mailto:customerservice@tableau.com), um einen aktualisierten Produktschlüssel zu erhalten, bevor Sie mit der Offline-Aktivierung fortfahren.

Zur Offline-Aktivierung von Tableau Prep Builder benötigen Sie Ihren Produktschlüssel. Außerdem muss auf dem gleichen Computer, der offline ist, Tableau Desktop 2018.1 oder höher installiert sein.

1. Klicken Sie im Dialogfeld "Tableau aktivieren" auf Mit einem Produktschlüssel aktivieren.
    
    ![Bildschirm zur Tableau-Aktivierung mit Optionen zur Verwendung eines Produktschlüssels oder zur Anmeldung bei einem Server](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_offline_act.png)
2. Geben Sie Ihren Produktschlüssel ein und klicken Sie auf Aktivieren.
    
    ![Ein Tableau-Aktivierungsfenster. Geben Sie einen Produktschlüssel ein, um Ihre Software zu aktivieren. Ein Link zur Tableau-Supportsite wird bereitgestellt.](/tableau/current/de-de/desktopdeploy/de-de/Img/Offline_activate_prod_key.png)
3. Sie werden von Tableau aufgefordert, eine Datei zu speichern, die Sie für die Offline-Aktivierung verwenden können. Klicken Sie auf Speichern.
    
    ![Eine Fehlermeldung bezüglich der Tableau-Aktivierung.](/tableau/current/de-de/desktopdeploy/de-de/Img/OfflineActivation_SaveDialog.png)
    
    **Hinweis:** Wenn Sie die Offline-Aktivierung aufgrund von Firewall- oder Proxyeinschränkungen vornehmen, werden Sie möglicherweise nicht aufgefordert, die Aktivierungsdatei zu speichern. Trennen Sie den Computer in diesem Fall manuell vom Netzwerk, und starten Sie diese Prozedur anschließend neu, damit Sie aufgefordert werden können, die Aktivierungsdatei zu speichern.
4. Speichern Sie die Datei an einem Speicherort, auf den Sie über einen Computer ohne Internetzugriff zugreifen können. Verwenden Sie den standardmäßigen Dateinamen (`offline.tlq`).
5. Klicken Sie auf **Beenden**.
6. Öffnen Sie auf einem Computer mit Internetzugang einen Webbrowser und rufen Sie die Seite [Aktivierung](http://www.tableau.com/de-de/support/activation) auf der Website von Tableau auf.
7. Befolgen Sie die Anweisungen auf der Seite für die Offline-Aktivierung, um Ihre `offline.tlq`\-Datei zu senden und eine `activation.tlf`\-Datei zu erstellen.
8. Speichern Sie die Datei `activation.tlf`, und kopieren Sie sie dann auf den Computer, auf dem Sie Tableau Desktop installiert haben.
9. Doppelklicken Sie auf dem Offline-Computer auf die Datei `activation.tlf`, um die Offline-Aktivierung durchzuführen.

1. Starten Sie Tableau Desktop.
2. Wählen Sie im oberen Menü Hilfe > Product Keys verwalten aus.
3. Klicken Sie im Dialogfeld Product Keys verwalten auf Aktivieren.
    
    ![Dialogfeld „Produktschlüssel verwalten“ mit hervorgehobener Schaltfläche „Aktivieren“.](/tableau/current/de-de/desktopdeploy/de-de/Img/prep_offlineactivate.png)
4. Klicken Sie auf Mit einem Produktschlüssel aktivieren, geben Sie Ihren Product Key für Tableau Prep Builder ein und klicken Sie dann auf **Aktivieren**.
    
    ![Bildschirm zur Tableau-Aktivierung mit Optionen zur Verwendung eines Produktschlüssels oder zur Anmeldung bei einem Server](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_offline_act.png)
5. Tableau Desktop erkennt, dass Sie offline sind, und zeigt die folgende Meldung an. Klicken Sie auf Speichern, um eine Aktivierungsdatei zu erstellen.
    
    ![Offline-Aktivierungsfenster von Tableau Prep mit der Meldung, dass das Produkt nicht aktiviert werden konnte.](/tableau/current/de-de/desktopdeploy/de-de/Img/prep_offline_activation2.png)
6. Speichern Sie die Datei unter einem Verzeichnis, auf das Sie mit dem Offline-Computer zugreifen können. Verwenden Sie den standardmäßigen Dateinamen (`offline.tlq`).
7. Öffnen Sie auf einem Computer mit Internetzugang einen Webbrowser und rufen Sie die Seite [Aktivierung](http://www.tableau.com/de-de/support/activation) auf der Website von Tableau auf.
8. Befolgen Sie die Anweisungen, wählen Sie die eben erstellte Datei aus (`offline.tlq`) und laden Sie sie hoch, um eine Datei vom Typ `activation.tlf` zu erstellen. Diese Datei wird zur Aktivierung von Tableau Prep Builder benötigt.
    
    ![Schritte zur Fehlerbehebung bei der Offline-Aktivierung von Tableau Prep.](/tableau/current/de-de/desktopdeploy/de-de/Img/prep_offline_activation3.png)
9. Klicken Sie auf Aktivierungsdatei hochladen. Daraufhin sollte ein Bestätigungsdialogfeld mit dem Hinweis angezeigt werden, dass der Upload erfolgreich war.
    
    ![Bestätigungsmeldung: Offline-Aktivierung von Tableau Prep erfolgreich.](/tableau/current/de-de/desktopdeploy/de-de/Img/prep_offline_activation4.png)
10. Klicken Sie im Bestätigungsdialogfeld auf den Link zum Herunterladen der Aktivierungsdatei, um den Aktivierungsprozess abzuschließen.
11. Kopieren Sie die Datei activation.tlf auf dem Computer, auf dem Sie Tableau Prep Builder installiert haben.
12. Doppelklicken Sie auf dem Offline-Computer auf die Datei activation.tlf, um die Offline-Aktivierung durchzuführen.
13. Schließen Sie Tableau Desktop.
14. Starten Sie Tableau Prep Builder. Sie werden zum Ausfüllen des Formulars für den Registrierungsprozess aufgefordert, um das Produkt zu registrieren. Wenn Sie zuvor bereits ein Tableau-Produkt registriert haben, werden die Felder möglicherweise automatisch ausgefüllt.