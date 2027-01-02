---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7bf235dcf838cbba74466c722a603cbdcf5b64b7580c07241ba13c8f4efc6107
title: Festlegen der Site-spezifischen Rollen von Benutzern
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/users_site_roles.md
canonical_url: https://help.tableau.com/current/online/de-de/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1826f6cd70ee542512ccdcfd3b4742e2c9b4956cf808e67b5480e7279477473
description: Set users' site roles to determine their level of access on a site.
---
[Zum Hauptinhalt springen](#main-content)

# Festlegen der Site-spezifischen Rollen von Benutzern

Wenn Sie Benutzer einer Site in Tableau Cloud hinzufügen, müssen Sie diesem unabhängig von ihrem Lizenztyp eine _Site-spezifische Rolle_ zuweisen. Die Site-Rolle definiert die maximale Zugriffsebene, die ein Benutzer auf der Site haben kann. Anhand der Inhaltsberechtigungen und der Site-spezifische Rolle wird festgelegt, wer Inhalte veröffentlichen, mit Inhalten agieren oder lediglich veröffentlichte Inhalte ansehen kann bzw. wer die Benutzer der Site verwalten und die Site selbst administrieren kann.

## Zusammenspiel von Benutzerlizenzen, Site-spezifischen Rollen und Inhaltsberechtigungen

Durch die Überschneidung zwischen dem Lizenztyp, der Site-spezifischen Rolle und den Inhaltsberechtigungen eines Benutzers wird die Zugriffsebene dieses Benutzers für eine Tableau-Site bestimmt.

1. Der Lizenztyp hängt mit dem Benutzer zusammen. Anhand der Site-spezifischen Rolle, die Sie dem Benutzer zuweisen, wird der Lizenztyp des Benutzers bestimmt.
    
    Wenn ein Benutzer Mitglied mehrerer Tableau Cloud-Sites ist, muss er über eine Lizenz für jede Site verfügen, der er angehört.
2. Die Site-spezifische Rolle wird ebenfalls auf Benutzerebene eingestellt. Wenn ein Benutzer Mitglied mehrerer Tableau Cloud-Sites ist, verfügt er über unabhängige Site-spezifische Rollen. Beispielsweise kann ein Benutzer für eine Site die Site-spezifische Rolle "Site-Administrator – Creator" und für eine andere die Site-spezifische Rolle "Viewer" ("Betrachter") besitzen.
    
    Die Site-spezifische Rolle definiert die maximalen Funktionen, über die der Benutzer verfügen kann.
3. Ob einem Benutzer die für die Site-spezifische Rolle maximal verfügbaren Funktionen zur Verfügung stehen, hängt von den Berechtigungen ab, die in den Inhaltsressourcen (Projekten, Datenquellen, Arbeitsmappen) festgelegt sind.

Nehmen wir beispielsweise an, ein Benutzer hat folgenden Zugriff auf eine Site:

- Creator-Lizenz
- Site-spezifische Rolle "Explorer"
- Berechtigung zum Speichern für ein Projekt

In diesem Szenario erlaubt die Lizenz die Verbindung mit und die Erstellung von neuen Datenquellen in der Webbearbeitungsumgebung oder in Tableau Desktop und eine Berechtigungsregel ermöglicht das Speichern in einem Projekt. Ihre Site-spezifische Rolle verhindert jedoch, dass sie speichern können, sodass ihre effektiven Berechtigungen die Speichermöglichkeit nicht umfassen. Daher kann der Benutzer keine Inhalte auf der Site veröffentlichen.

Selbst wenn ein Benutzer eine Creator-Lizenz und eine Site-spezifische Creator-Rolle besitzt, kann er nur dann auf der Site veröffentlichen, wenn er für mindestens ein Projekt über die Berechtigung zum Speichern verfügt.

Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm).

## Ändern der Site-spezifischen Rolle eines Benutzers

1. Melden Sie sich bei der Site als Site-Administrator an und gehen Sie zum Bereich Benutzer.
2. Markieren Sie die Benutzer und wählen Sie dann Aktionen > Site-spezifische Rolle aus.
    
    ![Eine Tabelle mit Site-Benutzern und einem geöffneten Dropdown-Menü mit einer Option zum Entfernen von Benutzern.](/tableau/current/de-de/online/de-de/Img/users_siterole_change.png)
3. Wählen Sie die neue Site-spezifische Rolle aus und klicken Sie dann auf Site-spezifische Rolle ändern.
    
    ![Wählen Sie die neue Site-spezifische Rolle aus.](/tableau/current/de-de/online/de-de/Img/users_siterole_change_select_new.png)
    
    Sie können den Mauszeiger über dem Informationssymbol platzieren, um eine Matrix anzuzeigen, in der die maximale Stufe allgemeiner Fähigkeiten angezeigt wird, die jede einzelne Site-spezifische Rolle zulässt. Weitere Informationen finden Sie unter [Allgemeine Funktionen, die für jede Site-spezifische Rolle zulässig sind](#site-role-capabilities-summary).

## Allgemeine Funktionen, die für jede Site-spezifische Rolle zulässig sind

**Hinweis:** Diese Informationen konzentrieren sich auf _Site-spezifische_ Rollen, und sie sind recht allgemein. Eine Liste der häufigsten spezifischen Aufgaben, die pro _Lizenzrolle_ verfügbar sind, finden Sie unter der Matrix auf der Registerkarte [Für Teams & Organisationen](https://www.tableau.com/de-de/pricing/teams-orgs "Öffnen Sie die Tableau-Preisgestaltungsseite für die Abonnement-basierte Lizenzierung in einem neuen Browserfenster.") der Tableau-Preisgestaltungsseite.

### Site-spezifische Tableau-Rollen

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:35%"><col style="width:65%"></colgroup><thead><tr><th style="background-color:#ccc;">Name der Site-spezifischen Rolle</th><th style="background-color:#ccc;">Maximal verfügbare Funktionen für diese Site-spezifische Rolle</th></tr></thead><tbody><tr><td colspan="2" style="background-color: #eaeaea;"><p><strong>Mandantenrollen, die keine Lizenz verwenden</strong></p></td></tr><tr><td colspan="2">– Benutzer mit dieser Rolle haben Zugriff auf Tableau Cloud Manager.</td></tr><tr><td>Cloud-Administrator</td><td><p>Nur im Tableau Cloud Manager verfügbar; auf Tableau Cloud-Sites nicht zuweisbar.</p><p>Diese Rolle stellt die höchste Administrationsebene innerhalb von Tableau Cloud dar. Sie ermöglicht die Erstellung von Sites, die Verwaltung von Benutzern und die Zuweisung von Lizenzen in Ihrem Unternehmen auf Mandantenebene.</p><p>Cloud-Administratoren verbrauchen keine Lizenzen und haben nur Zugriff auf Tableau Cloud Manager. Um Site-Zugriff zu erhalten, können sich Cloud-Administratoren über Tableau Cloud Manager eine Site-Rolle selbst zuweisen und so Zugriff auf jede Site innerhalb des Mandanten erhalten. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/online/de-de/cloud_manager_intro.htm" class="xref">Verwenden von Tableau Cloud Manager</a>.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>Site-spezifische Rollen mit einer <span class="mc-variable Variables.sku-creator variable">Creator</span>-Lizenz</strong></p></th></tr><tr><td colspan="2"><p>– Benutzer mit diesen Site-spezifischen Rollen haben Zugriff auf Tableau-Clients (z.&nbsp;B. Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge und Tableau&nbsp;Mobile).</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">Site-Admin Creator</span></p></td><td><p>Dabei handelt es sich um die höchste Zugriffsebene für eine Tableau Cloud-Site.</p><p>Uneingeschränkter Zugriff auf Inhalte wie oben beschrieben, aber auf Site-Ebene. Verbindung zu Tableau oder externen Daten über den Browser, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> oder Tableau Prep. Erstellen neuer Datenquellen, Verfassen und Veröffentlichen von Inhalt.</p><p>Bei Tableau Server können Server-Administratoren festlegen, ob es Site-Administratoren erlaubt sein soll, Benutzer zu verwalten sowie Site-Rollen und Site-Mitgliedschaften zuzuweisen. Site-Administratoren haben diese Möglichkeit bei Tableau Server standardmäßig und bei Tableau Cloud immer.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>Dies ähnelt der früheren Site-spezifischen Rolle "Veröffentlicher", ermöglicht aber neue Funktionen. Durch diese Site-spezifische Rolle erhalten Administratoren die höchste Zugriffsebene für <em>Inhalte</em>.</p><p>Sie können eine Verbindung zu Tableau oder externen Daten über den Browser herstellen, Schemata, Datenquellen und Arbeitsmappen erstellen und veröffentlichen, auf Dashboard Starter zugreifen und Interaktionsfunktionen für veröffentlichte Ansichten verwenden. Kann außerdem eine Verbindung zu Daten aus Tableau Prep oder <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> herstellen sowie Schemata, Arbeitsmappen und Datenquellen veröffentlichen (hochladen/speichern) und herunterladen.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Site-spezifische Rollen mit einer <span class="mc-variable Variables.sku-explorer variable">Explorer</span>-Lizenz</p></th></tr><tr><td colspan="2"><p>– Benutzer mit dieser Site-spezifischen Rolle können über den Browser oder über Tableau Mobile auf den Server zugreifen.</p></td></tr><tr><td><p>Site-Admin Explorer</p></td><td><p>Gleicher Zugriff auf Site- und Benutzerkonfiguration wie Site-Administrator Creator, kann aber keine Verbindung zu externen Daten oder virtuellen Verbindungen in der Webbearbeitungsumgebung herstellen.</p><p>Kann eine Verbindung zu von Tableau veröffentlichten Datenquellen herstellen, um neue Arbeitsmappen zu erstellen und vorhandene Arbeitsmappen zu bearbeiten und zu speichern. Kann vorhandene Schemata nicht bearbeiten und speichern. Kann Tableau Prep-Schemata nicht veröffentlichen.</p></td></tr><tr><td><p>Explorer (kann veröffentlichen)</p></td><td><p>Kann Arbeitsmappen aus dem Web mit bestehenden Datenquellen veröffentlichen, veröffentlichte Ansichten durchsuchen und mit ihnen interagieren sowie alle Interaktionsfunktionen verwenden.</p><p>Kann in der Webbearbeitungsumgebung vorhandene Arbeitsmappen bearbeiten und speichern. Kann Tableau Prep-Schemata ausführen, wenn die Berechtigungen zum <span class="uicontrol">Ausführen von Schemata</span> erteilt werden. Kann neue eigenständige Datenquellen nicht aus in Arbeitsmappen eingebetteten Datenverbindungen speichern und kann keine Verbindung zu externen Daten oder virtuellen Verbindungen herstellen oder neue Datenquellen erstellen. Kann vorhandene Schemata nicht bearbeiten und speichern. Kann Tableau Prep-Schemata nicht veröffentlichen.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Browsen in und Interaktion mit veröffentlichten Ansichten. Abonnieren von Inhalten, Erstellen datenbasierter Warnungen, Herstellen einer Verbindung zu von Tableau veröffentlichten Datenquellen und Öffnen von Arbeitsmappen in der Webdokument-Erstellungsumgebung für Ad-hoc-Abfragen. Kein Speichern der Arbeit. Es kann keine Verbindung zu einer virtuellen Verbindung hergestellt werden. Kann vorhandene Schemata nicht bearbeiten und speichern. Tableau Prep-Schemata können nicht veröffentlicht oder ausgeführt werden.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><a name="viewer"></a>Site-spezifische Rollen mit einer Viewer-Lizenz (Betrachterlizenz)</p></th></tr><tr><td><p>Viewer</p></td><td><p>Kann veröffentlichte Ansichten sehen, die andere erstellt haben, und die meisten Interaktionsfunktionen verwenden. Kann Ansichten abonnieren und als Bilder oder Zusammenfassungsdaten herunterladen. Kann weder eine Verbindung zu Daten herstellen, noch Inhalte erstellen, bearbeiten oder veröffentlichen oder Datenalarme setzen.</p><p>Eine Liste der spezifischen Funktionen finden Sie in der Spalte <strong>Viewer </strong>(Betrachter) in der Matrix auf der <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/de-de/pricing/teams-orgs" target="_blank" title="Der Link öffnet die Seite mit den Tableau-Lizenzpreisen auf einer neuen Browserregisterkarte.">Tableau-Preisgestaltungsseite</a>.</p><p><strong>Hinweis</strong>: Die Site-spezifische Rolle "Viewer" (Betrachter) war zwar bereits in früheren Versionen vorhanden, doch die neue Site-spezifische Rolle "Viewer" (Betrachter) bietet jedoch zusätzliche Funktionen.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Andere Site-spezifische Rollen</p></th></tr><tr><td><p>Nicht lizenziert</p></td><td><p>Nicht lizenzierte Benutzer können sich nicht bei Tableau Server oder Tableau Cloud anmelden. Benutzern wird die Rolle "Nicht lizenziert" unter folgenden Umständen zugewiesen:</p><ul><li><p>Sie importieren Benutzer aus einer CSV-Datei, deren Lizenzstufe "Nicht lizenziert" lautet.</p></li><li><p>Die Anzahl der verfügbaren Lizenzen wird erreicht, wenn Sie Benutzer hinzufügen oder importieren.</p></li><li><p>Sie entfernen einen Benutzer, der Eigentümer von Inhalten auf der Site ist. Der Benutzer ist nach wie vor Eigentümer des Inhalts, kann jedoch mit diesem nichts tun.</p></li></ul><p></p></td></tr></tbody></table>

## Wer darf Inhalte veröffentlichen?

Die folgenden Site-spezifischen Rollen erlauben die angegebene Stufe von Veröffentlichungszugriff.

- Site Administrator Creator und Creator verfügen über vollständige Verbindungs- und Veröffentlichungsberechtigungen.
    
    Dies beinhaltet die Verbindung zu Daten und das Veröffentlichen neuer Schemata, neuer Arbeitsmappen sowie neuer Datenquellen über Tableau Desktop und die Webbearbeitungsumgebung. Die Site-spezifischen Rollen erlauben außerdem das Bearbeiten und Speichern vorhandener veröffentlichter Arbeitsmappen oder das Veröffentlichen von Aktualisierungen an vorhandenen Datenquellen.
- Explorer (kann veröffentlichen) und Site-Administrator-Explorer verfügen wie unter [Allgemeine Funktionen, die für jede Site-spezifische Rolle zulässig sind](#site-role-capabilities-summary) beschrieben über eingeschränkte Veröffentlichungsfunktionen.
- Bei Explorer, Viewer (Betrachter), Schreibgeschützt und Unlizenziert ist kein Veröffentlichen möglich.