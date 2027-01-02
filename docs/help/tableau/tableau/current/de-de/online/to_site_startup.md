---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 048e865697386e46accc3535042ab28f2454815c97a2f2e37678fa9bf90290cc
title: Rolle und Aufgaben des Site-Administrators
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_site_startup.md
canonical_url: https://help.tableau.com/current/online/de-de/to_site_startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ddb0a80aa97701ec75afcf5d97b034829a870bf8a0d2eec3f42b99001f0f3996
description: Understand the site administrator role and tasks on Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Rolle und Aufgaben des Site-Administrators

In diesem Thema werden die typische Rolle des Tableau Cloud-Site-Administrators sowie die Unterschiede dieser Rolle im Vergleich zur zugehörigen Datenmanager-Rolle beschrieben. Anschließend werden die Hauptaufgaben aufgelistet, mit denen der Site-Administrator die Tableau Cloud\-Site einrichtet. In den verbleibenden Themen in diesem Abschnitt finden Sie weitere Informationen zu den einzelnen Schritten.

## Definition der Site-Administrator-Rolle

Der Site-Administrator ist für das Erstellen und Pflegen des Rahmenwerks zuständig, mit dem die Tableau Desktop\-Benutzer in Ihrem Unternehmen die Datenquellen und Arbeitsmappen veröffentlichen, freigeben und verwalten sowie Verbindungen zu diesen Datenquellen und Arbeitsmappen herstellen. Ein Site-Manager arbeitet beispielsweise mit den Site-Benutzern und ihren Berechtigungen, im Gegensatz zum direkten Arbeiten mit dem Inhalt, der auf der Site veröffentlicht werden soll.

Der Tableau Cloud\-Site-Administrator gehört in der Regel dem IT-Team Ihres Unternehmens an. Falls in Ihrem Unternehmen kein formelles IT-Team besteht, kann auch ein erfahrener Tableau Desktop\-Benutzer die Rolle als Site-Administrator übernehmen (quasi als _Zufalls-Administrator_).

### Aufgaben, die in der Regel nicht in die Zuständigkeit des Site-Administrators fallen

In dieser Dokumentation wird klar zwischen den Rollen des Site-Administrators und des Datenmanagers unterschieden, der Datenquellen erstellt und in Tableau Cloud veröffentlicht. In Ihrem Unternehmen kann dabei durchaus eine einzige Person beide Rollen übernehmen. In der Praxis dürften Sie diese Tätigkeiten so aufteilen, wie dies für Ihre spezielle Umgebung am besten ist. Für weitere Informationen zum Zuständigkeitsbereich des Datenmanagers, siehe [Veröffentlichen von Datenquellen und Arbeitsblättern](https://help.tableau.com/current/pro/desktop/de-de/help.htm#publish_overview.htm).

## Schritte beim Einrichten der Site

Die nachfolgende Tabelle zeigt eine lose Abfolge der Schritte, die beim Einrichten einer Site anfallen. Diese Schritte können Sie in der Reihenfolge ausführen, die für Ihr Unternehmen sinnvoll ist. Unten in diesem Thema finden Sie eine Liste mit Links zu weiteren Ressourcen für die einzelnen Schritte.

Bevor Sie die Site konfigurieren, wird empfohlen, dass Sie sich mit den Site-Authentifizierungsoptionen sowie mit Site-Rollen, Projekten und Berechtigungen der Benutzer vertraut machen. Erstellen und dokumentieren Sie einen Plan für Ihre Projekt- und Gruppenstrategie sowie für Ihre allgemeine Strategie im Hinblick auf Berechtigungen. Eventuelle Probleme lassen sich gut mit einem Testprojekt ausbügeln, in dem Sie mit verschiedenen Einstellungen experimentieren können. Zahlreiche Site-Einstellungen können auch nachträglich geändert werden, wenn die Benutzer bereits mit der Site arbeiten; versuchen Sie jedoch von vornherein, die nötigen Postproduktionsänderungen auf ein Minimum zu reduzieren.

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col><col></colgroup><thead><tr><td><strong>Hochladen des Logos</strong></td><td><p>In diesem ersten einfachen Schritt machen Sie sich mit der Umgebung vertraut, während Sie die Site mit dem Branding Ihres Unternehmens versehen. Melden Sie sich an, wechseln Sie zur Seite <span class="uicontrol">Einstellungen</span>, und laden Sie das Logo hoch.</p></td></tr></thead><tbody><tr><td><strong>Konfigurieren des Site-Zugriffs</strong></td><td><p>Wenn Ihre Organisation die einmalige Anmeldung verwendet, können Sie Ihre Site für die Verwendung der Google- oder SAML-Authentifizierung konfigurieren. Ansonsten können Sie die standardmäßige TableauID-Authentifizierung nutzen, bei der sich jeder Benutzer mit einer E-Mail-Adresse und einem eindeutigen Kennwort für <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> anmeldet.</p><p>Neben dem Authentifizierungstyp können Sie festlegen, ob sich die Benutzer nach der ersten Anmeldung direkt von Tableau-<em>Clients</em> anmelden können sollen. Diese Option ist standardmäßig aktiviert.</p></td></tr><tr><td><strong>Erstellen von Projekten</strong></td><td><p>Mit Projekten verwalten Sie den Benutzerzugriff (Berechtigungen) auf Datenquellen und Arbeitsmappen, die auf Ihrer Site veröffentlicht sind. Sie können standardmäßige Gruppen und Berechtigungen für alle Inhalte im Projekt <span class="uicontrol">Standard</span> festlegen, das Projekt sperren und dann als Vorlage beim Erstellen weiterer Projekte heranziehen.</p><p>Projekte können auch als Staging-Umgebungen fungieren.</p></td></tr><tr><td><strong>Einrichten der Berechtigungsstruktur</strong></td><td><p>In Tableau ergibt sich der Zugriff eines Benutzers auf die Site und ihren Inhalt aus den Berechtigungen in Kombination mit den Site-Rollen.</p></td></tr><tr><td><strong>Hinzufügen von Benutzern</strong></td><td><p>Jeder Benutzer, der auf <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> zugreift, muss sich anmelden. Legen Sie die Benutzer fest, die sich bei der Site anmelden können sollen. Wenn Sie die Google- oder SAML-Authentifizierung aktiviert haben, geben Sie an, welche Benutzer sich mit den SSO-Anmeldeinformationen anmelden können bzw. die TableauID-Anmeldeinformationen nutzen müssen.</p><p>Sie können mehrere Benutzer gleichzeitig nach ihrem Authentifizierungstyp hinzufügen oder importieren.</p></td></tr><tr><td><strong>Übernehmen der Daten in <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span></strong></td><td><p>Es wird empfohlen, einen <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-Benutzer festzulegen, der geprüfte Datenquellen auf der Site veröffentlicht (also die bereits erwähnte Rolle des Datenmanagers übernimmt). Zu diesen freigegebenen Datenquellen können andere Tableau-Benutzer eine Verbindung herstellen.</p><p>Als Site-Administrator können Sie die Datenquellenberechtigungen zentral verwalten. Auch die Verbindungsinformationen (Anmeldeinformationen, Zugriffs-Token) und die Aktualisierungszeitpläne für Cloud-Datenquellen lassen sich zentral durch Sie selbst oder den Datenmanager pflegen. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/online/de-de/to_keep_data_fresh.htm" class="xref">Halten Sie Ihre Daten aktuell</a>.</p></td></tr><tr><td><strong>Analysieren der Site-Nutzung und -Leistung</strong></td><td>Sie können die Nutzung der veröffentlichten Datenquellen und Arbeitsmappen, den Erfolg von Extrakt-Aktualisierungsaufgaben, die Benutzeraktivitäten und vieles mehr überwachen.</td></tr></tbody></table>

## Andere Artikel in diesem Abschnitt