---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4946880894cb6f68822d262add5afc6ec0fc36604ff6b142e5ebfb9aad3984fe
title: Verwalten von Lizenzen für Tableau Desktop und Tableau Prep
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/license_subscriptions_enterprise.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/license_subscriptions_enterprise.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d586ff7ed9bedf721dbec461703e17498420b860ea218c8e10269769497370c1
description: Maintain term licenses for Tableau Desktop and Tableau Prep.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten von Lizenzen für Tableau Desktop und Tableau Prep

Tableau Desktop Und Tableau Prep Builder können unter einem befristeten Lizenzmodell lizenziert werden.Wenn Sie jedoch ein neues Tableau Server\- oder ein neues Tableau Cloud\-Abonnement erwerben, werden keine Produktschlüssel mehr für Tableau Desktop oder Tableau Prep Builder ausgestellt.Stattdessen verwenden Sie Anmeldungsbasierte Lizenzverwaltung, um Tableau Server oder Tableau Cloud zu aktivieren und sich anzumelden.Weitere Information finden Sie unter [Aktivierung von Tableau mit der Login-basierten Lizenzverwaltung](https://help.tableau.com/current/online/de-de/license_lblm.htm).

Befristete Lizenzen müssen verlängert und der Produktschlüssel aktualisiert werden, damit die Dienste weiterhin ununterbrochenen zur Verfügung stehenMit Ablauf der einzelnen angegebenen Zeiträume können Sie die befristete Lizenz fortlaufend verlängern.Wenn Sie Ihre befristete Lizenz nicht verlängern und die Laufzeit endet, funktioniert Tableau nicht mehr, und Sie haben keinen Zugriff mehr auf die Software.Weitere Informationen zum Erneuern Ihrer Lizenz finden Sie unter [So verlängern Sie Ihre Tableau-Lizenz](https://www.tableau.com/de-de/support/renew).

**Hinweis**: Testlizenzen für Tableau Prep laufen nach einem festgelegten Zeitraum – für gewöhnlich nach 14 Tagen – ab.Nach Ablauf des Testzeitraums müssen Sie [eine Lizenz erwerben](https://www.tableau.com/de-de/pricing/individual), um das Produkt weiterhin verwenden zu können.

## Anzeigen von Daten zu Ihrer Lizenz

Öffnen Sie nach dem Installieren von Tableau Desktop oder Tableau Prep die Anwendung und navigieren Sie dann im oberen Menü zu Hilfe > Product Keys verwalten, um Informationen zu Ihrem Lizenztyp und zum Ablaufdatum der Lizenz anzuzeigen.

Sie können in diesem Dialogfeld auch einen Product Key aktivieren oder deaktivieren oder einen Wartungs-Product Key aktualisieren, wenn Sie nicht die Virtual Desktop-Option (ATR) verwenden.

**Hinweis**: Tableau bietet befristete Lizenzen mit einer Vielzahl von Funktionen an.Der Typ Ihrer jeweiligen Lizenz wird im Feld Produkt angezeigt.Weitere Informationen zu den verschiedenen Typen benutzerbasierter Lizenzen finden Sie unter [Benutzerbasierte Lizenzen](https://help.tableau.com/current/server/de-de/license_server_overview.htm#user-based) in der Tableau Server-Hilfe.  
  
Bereits bestehende Tableau Desktop\-Benutzer verfügen möglicherweise über eine unbefristete (permanente) Lizenz.Unbefristete Lizenzen laufen nicht ab und das entsprechende Feld Lizenz läuft ab im Dialogfeld Product Keys verwalten zeigt „Permanent“ an.Für den Zugriff auf Produktupdates und den technischen Support müssen Sie jedoch Support- und Wartungsdienste erwerben.Diese Dienste müssen verlängert werden, um sie weiterhin in Anspruch nehmen zu können.Für Tableau Desktop sind keine unbefristeten (permanenten) Lizenzen mehr verfügbar.

![Dialogfeld „Produktschlüssel verwalten“ mit hervorgehobener Schaltfläche „Aktualisieren“.](/tableau/current/de-de/pro/desktop/de-de/Img/licensekey_refresh.png)

Mithilfe der folgenden Schaltflächen können Sie Aktionen für Ihren Product Key ausführen:

- Aktualisieren (nur Nicht-Anmeldungsbasierte Lizenzverwaltung und Nicht-Virtual Desktop): Klicken Sie auf die Schaltfläche Aktualisieren, um eine ablaufende Wartungslizenz zu aktualisieren. Schließen Sie dann Tableau Desktop und starten Sie die Anwendung neu.Wenn das Datum unter Wartung läuft ab nicht aktualisiert wird, wenden Sie sich an Ihren Lizenzadministrator. Möglicherweise wurde der Schlüssel oder der Wartungsvertrag geändert.
    
    Ein Produktschlüssel, dessen Lizenzablaufwert als "Permanent" aufgeführt ist, wie oben im Dialogfeld "Product Keys verwalten" dargestellt, ist ein Legacy-Produktschlüssel.Sie können einen permanenten Produktschlüssel jederzeit aktualisieren, solange das im Tableau-Kundenportal aufgeführte Wartungsenddatum höher ist als das Datum, das im Dialogfeld "Product Keys verwalten" angezeigt wird.
    
    Wenn der Product Key sein Ablaufdatum erreicht hat (nicht-permanente Product Keys), können Sie ihn nicht mehr aktualisieren.Rufen Sie das Tableau-Kundenportal auf, um einen aktualisierten Abonnement-Produktschlüssel zu erhalten und eine neue Aktivierung durchzuführen.Wenn der Produktschlüssel sein Ablaufdatum nicht erreicht hat, können Sie ihn aktualisieren.Wenn Sie einen Produktschlüssel aktualisieren, der noch nicht abgelaufen ist, ändert sich nur der Wert "Lizenz läuft ab" und nicht der Produktschlüssel.Der Produktschlüssel ändert sich, wenn er sein Ablaufdatum erreicht.
    
    Informationen zum Aktualisieren eines Wartungsschlüssels über die Befehlszeile finden Sie unter [Aktualisieren des Product Keys](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_automate.htm#refresh-the-product-key-tableau-desktop-only) in der Bereitstellungsanleitung für Tableau Desktop und Tableau Prep.
    
    **Hinweis:** Sie können den Produktschlüssel nicht aktualisieren, wenn Tableau Desktop offline ist.Wenn Sie Tableau Desktop im Offlinemodus aktivieren, müssen Sie über das Tableau-Kundenportal einen neuen Schlüssel abrufen und aktivieren.
- Deaktivieren (nur Nicht-Anmeldungsbasierte Lizenzverwaltung und Nicht-Virtual Desktop): Wählen Sie in der Liste einen Product Key aus, und klicken Sie dann auf Deaktivieren, um ihn zu deaktivieren.Deaktivieren Sie einen Product Key, wenn Sie ihn auf einen anderen Computer verschieben müssen oder er auf diesem Computer nicht mehr benötigt wird.
    
    Weitere Informationen zum Deaktivieren eines Product Keys finden Sie unter [Verschieben oder Deaktivieren von Lizenzschlüsseln](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_move_or_deactivate.htm) im Bereitstellungshandbuch für Tableau Desktop und Tableau Prep.
- **Aktivieren**: Klicken Sie nach dem Installieren von Tableau Desktop oder Tableau Prep auf Aktivieren, um das Aktivierungsdialogfeld zu öffnen und den Product Key einzugeben.Wenn Sie eine Fehlermeldung erhalten und Tableau Desktop oder Tableau Prep mit Ihrem Product Key nicht aktivieren können, wenden Sie sich an den [Tableau-Support](https://www.tableau.com/de-de/support/case#create_case).
    
    Weitere Informationen zum [Aktivieren](https://help.tableau.com/current/pro/desktop/de-de/license_activation.htm) eines Produktschlüssels finden Sie unter [Aktivieren und Registrieren Ihres Produkts](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_download_and_install.htm#activate-and-register-your-product) in der Anleitung von Tableau Desktop und Tableau Prep Deployment.

## Automatisches Aktualisieren von Produktschlüsseln mit Keine-Ausfallzeit-Lizenzierung

Ab der Tableau-Version 2021.1 müssen mit dem Internet verbundene Tableau Desktop\- und Tableau Prep Builder\-Benutzer ihre Product Keys nicht mehr manuell aktualisieren. Befristete Lizenzen werden ab 14 Tagen vor Ablauf des Abonnements automatisch aktualisiert, sobald der Benutzer bei Tableau Desktop oder Tableau Prep Builder angemeldet ist, ohne dass eine Aktion erforderlich ist. Permanente Product Keys werden nicht automatisch aktualisiert und müssen manuell über die Menüoption Product Keys verwalten aktualisiert werden.

Tableau Desktop und Tableau Prep Builder versuchen, einen aktiven Produktschlüssel im Hintergrund zu aktualisieren. Die Benutzer werden 14 Tage vor Ablauf der Lizenz gewarnt, wenn die Hintergrundaktualisierung fehlschlägt. Tableau versucht dreimal, einen Product Key zu aktualisieren (bei 14 Tagen, 2 Tagen und einem Tag vor Ablauf der Lizenz), um die Verlängerung der Lizenzlaufzeit als Folge Ihrer Abonnementverlängerung vorzunehmen. Der Product Key wird nicht aktualisiert, es sei denn, ein Tableau Desktop\-Benutzer meldet sich während dieser Zeit bei Tableau Desktop an. Für Benutzer, die sich nicht täglich bei Tableau Desktop anmelden, müssen die Product Keys über die Menüoption Product Keys verwalten aktualisiert werden.

## Verfolgen der Tableau Desktop\-Lizenznutzung und der Ablaufdaten

Wenn Sie die Lizenznutzung und Ablaufdaten für Tableau Desktop in Tableau Server verfolgen und anzeigen möchten, müssen Sie Tableau Desktop für das Senden von Lizenzdaten an Tableau Server in einem festgelegten Intervall konfigurieren und anschließend die Berichterstellung in Tableau Server aktivieren.

Dadurch können Serveradministratoren auf zwei Berichte zugreifen:

- Desktop-Lizenznutzung: Mithilfe dieses Berichts können Serveradministratoren Nutzungsdaten für Tableau Desktop\-Lizenzen in Ihrer Organisation anzeigen.
- Ablauf der Desktop-Lizenz: Dieser Bericht liefert Serveradministratoren Informationen dazu, welche Tableau Desktop\-Lizenzen in Ihrer Organisation abgelaufen sind oder für welche Lizenzen die Wartung verlängert werden muss.

Wenn Tableau Desktop und Tableau Server für die Lizenzberichterstattung konfiguriert und Sie als Administrator bei Tableau Server angemeldet sind, werden diese beiden Berichte auf der Seite Server-Status im Abschnitt Analyse aufgelistet.

![Mehrere Serverstatus-Dashboards.](/tableau/current/de-de/pro/desktop/de-de/Img/server_status_licensing.png)

Wenn diese Berichte dort nicht aufgelistet sind, ist Tableau Desktop und Tableau Server möglicherweise nicht für die Nutzungsberichterstattung von Tableau Desktop konfiguriert.

Informationen zum Konfigurieren von Tableau Desktop und Tableau Server für die Nutzungsberichterstattung finden Sie unter [Verwalten der Tableau Desktop\-Lizenznutzung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_reporting_admin.htm) im Bereitstellungshandbuch für Tableau Desktop und Tableau Prep.

## Zusätzliche Hilfsquellen

Weitere Informationen zum Verwalten Ihrer Lizenz finden Sie unter den folgenden Themen:

- Um Ihren Product Key zu finden und Tableau Desktop oder Tableau Prep Builder zu aktivieren, siehe [Wo ist mein Product Key](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_download_and_install.htm#wheres-my-product-key).
- Informationen zum Deaktivieren oder Verschieben eines Produktschlüssels auf einen anderen Computer finden Sie unter [Verschieben oder Deaktivieren von Tableau Desktop](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_move_or_deactivate.htm).
- Weitere Informationen zu Product Keys für nicht persistente virtuelle Desktops oder für Computer, für die regelmäßig ein neues Image erstellt wird, finden Sie unter [Konfigurieren von virtuellem Desktop-Support](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_license_deactivate.htm).
- Weitere Informationen zur Product Key-Verwaltung für Tableau Server oder Tableau Cloud finden Sie in der Lizenzierungsübersicht ([Linux](https://help.tableau.com/current/server-linux/de-de/license_server_overview.htm) | [Windows](https://help.tableau.com/current/server/de-de/license_server_overview.htm))
- Um mehr über den Prozess der Lizenzverlängerung zu erfahren, oder um eine Lizenz zu verlängern, siehe [So verlängern Sie Ihre Tableau-Lizenzen](https://www.tableau.com/de-de/support/renew).