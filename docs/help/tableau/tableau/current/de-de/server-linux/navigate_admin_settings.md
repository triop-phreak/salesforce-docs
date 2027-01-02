---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55b2ec3dcfee9ce632b93a2411bd099f49030a149704c2dd658f768b3f5ed49b
title: Navigieren durch die Administratorbereiche der Tableau-Webumgebung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/navigate_admin_settings.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/navigate_admin_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c90c352f85d93b882a881b8d1fda2b370630b9e3605f701409d046ae1b7eac95
description: Navigate the admin areas of the Tableau web environment based on your role.
---
[Zum Hauptinhalt springen](#main-content)

# Navigieren durch die Administratorbereiche der Tableau-Webumgebung

Als Tableau Server- oder Tableau Cloud-Administrator können Sie zur Konfiguration von Sites, Benutzern, Projekten und anderen inhaltsrelevanten Aufgaben auf Administratoreinstellungen zugreifen, die anderen Benutzern nicht zur Verfügung stehen.

Die in diesem Abschnitt besprochenen Einstellungen beziehen sich auf die Webumgebung von Tableau. Tableau Server-Administratoren mit den entsprechenden Berechtigungen können in der TSM-Webumgebung auch Servereinstellungen wie Prozessor, Caching, Authentifizierung, verteilte Bereitstellungen und zugehörige Konfigurationen ändern. Weitere Informationen finden Sie im Abschnitt [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server-linux/de-de/sign_in_tsm.htm).

Informationen zu den Einstellungen für die Verwaltung veröffentlichter Inhalte finden Sie in den Abschnitten [Navigieren in Tableau im Internet](https://help.tableau.com/current/pro/desktop/de-de/navigating.htm) und [Verwalten von Webinhalten](https://help.tableau.com/current/pro/desktop/de-de/qs_content_page.htm) der Tableau-Benutzerhilfe.

## Zugriff auf Basis der Site-Rolle und der Anzahl der Sites

Welche Menüs bei der Anmeldung bei Tableau Server oder Tableau Cloud angezeigt werden, richtet sich nach folgenden Bedingungen:

- Ob Sie ein Site- oder Serveradministrator sind.
    
    Site-Administratoren haben Zugriff über Tableau Cloud und Tableau Server. Serveradministratoren haben nur Zugriff über Tableau Server.
- Ob Sie Zugriff auf eine oder auf mehrere Sites haben.

### Serveradministrator

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Auf einem Server mit nur <strong>einer Site</strong> erhalten Sie keine Site-Auswahl, alle anderen Menüs sind jedoch identisch</p></td><td><p><img src="https://help.tableau.com/current/server-linux/de-de/Img/gs_ms_serveradmin_default.png" alt=""></p></td></tr><tr><td><p>In einer Umgebung mit <strong>mehreren Sites</strong> können Sie über die Menüs auf der linken Seite eine bestimmte Site oder alle Sites ändern und Benutzer, Gruppen, Zeitpläne, Aufgaben und Servereinstellungen konfigurieren.</p><p>Um auf Serveradministrator-Einstellungen zuzugreifen, die alle Sites betreffen, öffnen Sie das Site-Menü, indem Sie auf den Pfeil neben dem Namen der aktuellen Site klicken, und wählen Sie dann <span class="uicontrol">Alle Sites verwalten</span>.</p><p>Die Registerkarten <span class="uicontrol">Inhalt</span> und <span class="uicontrol">Gruppe</span> verschwinden, und der Text des Site-Menüs ändert sich zu <span class="uicontrol">Alle Sites</span>, um Sie wissen zu lassen, dass Sie Server-weite Einstellungen verwalten, und Optionen wie <span class="uicontrol">Server-Status</span> spiegeln die Server-weite Ansicht wider.</p><p>Um zu den Site-Administrationsmenüs zurückzukehren, wählen Sie <span class="uicontrol">Alle Sites</span> und dann die zu verwaltende Site aus.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/de-de/Img/gs_ms_serveradmin_site.png" alt="Menü eines Server mit einer einzelnen Site ohne Site-Auswahl."> <img src="https://help.tableau.com/current/server-linux/de-de/Img/gs_ms_srvadmin_manage.png" alt="Site-Menü mit der ausgewählten Option zum Verwalten aller Sites."> <img alt="" src="https://help.tableau.com/current/server-linux/de-de/Img/gs_ms_serveradmin_allsites.png"></p></td></tr></tbody></table>

### Site-Administrator

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Wenn Sie Site-Administrator für Tableau Cloud oder Tableau Server sind und Zugriff auf mehrere Sites haben, wird Ihnen ein Menü zur Auswahl der zu verwaltenden Site angezeigt. Darüber hinaus erhalten Sie Menüs zur Verwaltung des Inhalts, der Benutzer, Gruppen, Zeitpläne und Aufgaben der Site sowie zur Überwachung des Site-Status.</p><p>Die Site-Auswahl zeigt den Namen der aktuellen Site an. Um zu einer anderen Site zu wechseln, wählen Sie das Site-Menü und dann den Site-Namen aus.</p><p>Wenn Sie nur Zugriff auf eine Site haben, wird die Site-Auswahl nicht angezeigt, alle anderen Menüs sind jedoch identisch.</p></td><td><img src="https://help.tableau.com/current/server-linux/de-de/Img/gs_ms_siteadmin_contentpage.png" alt="Menü für mehrere Sites mit einer Site-Auswahl für barrierefreie Sites."></td></tr></tbody></table>

## Aufgaben für Serveradministratoren

Serveradministratoren (nur bei Tableau Server Enterprise) können folgende Aufgaben ausführen:

- Serverstatus und Serveraktivität überwachen
- Protokolldateien generieren
- Sites hinzufügen und Site-Einstellungen bearbeiten Nur Serveradministratoren können dem Server Sites hinzufügen.
- Dem Server Benutzer hinzufügen und Sites Benutzer zuweisen
- Site-Gruppen hinzufügen und verwalten
- Benutzer zu [Identitätspools](https://help.tableau.com/current/server-linux/de-de/identity_pools.htm) hinzufügen oder daraus entfernen

Wenn Sie die Einstellungen nur für eine bestimmte Site ändern möchten, müssen Sie zunächst zu dieser Site navigieren. Sie haben für jede Site folgende Möglichkeiten:

- Inhalte verwalten: Erstellen Sie Projekte, verschieben Sie Inhalte von einem Projekt in ein anderes, vergeben Sie Berechtigungen, ändern Sie den Eigentümer einer Inhaltsressource usw.
- Zeitpläne für Extraktaktualisierungen und Abonnements verwalten
- Site-Aktivität überwachen und die Leistungsmetriken von Arbeitsmappen aufzeichnen
- Speicherplatzbegrenzungen für von Benutzern veröffentlichte Inhalte verwalten
- Webdokumenterstellung zulassen
- Änderungsverlauf aktivieren
- Site-Administratoren das Hinzufügen und Entfernen von Benutzern erlauben
- Legen Sie die maximale Anzahl von Lizenzen fest, die von der Site für jeden Lizenztyp (Creator, Explorer, Betrachter) verwendet werden können.
- Zulassen, dass Benutzer Arbeitsmappen und Ansichten abonnieren und dass Inhaltsbesitzer für andere Benutzer Arbeitsmappen und Blätter abonnieren
- Offline-Schnappschüsse für Favoriten aktivieren (nur iOS)

## Aufgaben des Site-Administrators

Ein Site-Administrator für Tableau Cloud oder Tableau Server kann folgende Aufgaben ausführen:

- Inhalte verwalten: Erstellen Sie Projekte, verschieben Sie Inhalte von einem Projekt in ein anderes, vergeben Sie Berechtigungen, ändern Sie den Eigentümer einer Inhaltsressource usw.
- Zeitpläne für Extraktaktualisierungen und Abonnements anzeigen, verwalten und manuell ausführen
- Site-Benutzer hinzufügen und verwalten (sofern vom Serveradministrator zugelassen; siehe [Referenz für Site-Einstellungen](https://help.tableau.com/current/server-linux/de-de/sites_add.htm))
- Site-Gruppen hinzufügen und verwalten
- Site-Aktivitäten überwachen