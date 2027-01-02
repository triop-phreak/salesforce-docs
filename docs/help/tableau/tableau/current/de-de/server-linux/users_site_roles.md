---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd7ed20a549005c437f86b056feabc74ef63da178f9f30f34d025cab4660f042
title: Festlegen der Site-spezifischen Rollen von Benutzern
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/users_site_roles.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cabecaa5cf177f2381683e8f24f34abd9d5ea2447566cce7a0d335e917a4473c
description: Set users' site roles to determine their level of access on a site.
---
[Zum Hauptinhalt springen](#main-content)

# Festlegen der Site-spezifischen Rollen von Benutzern

Wenn Sie Benutzer einer Site in Tableau Server hinzufügen, müssen Sie diesem unabhängig von ihrem Lizenztyp eine _Site-spezifische Rolle_ zuweisen. Die Site-Rolle definiert die maximale Zugriffsebene, die ein Benutzer auf der Site haben kann. Anhand der Inhaltsberechtigungen und der Site-spezifische Rolle wird festgelegt, wer Inhalte veröffentlichen, mit Inhalten agieren oder lediglich veröffentlichte Inhalte ansehen kann bzw. wer die Benutzer der Site verwalten und die Site selbst administrieren kann.

Suchen Sie nach Tableau Server für Windows? Siehe [Festlegen der Site-spezifischen Rollen von Benutzern](https://help.tableau.com/current/server/de-de/users_site_roles.htm "Öffnet die Themenseite in einer neuen Browserregisterkarte.")

## Zusammenspiel von Benutzerlizenzen, Site-spezifischen Rollen und Inhaltsberechtigungen

Durch die Überschneidung zwischen dem Lizenztyp, der Site-spezifischen Rolle und den Inhaltsberechtigungen eines Benutzers wird die Zugriffsebene dieses Benutzers für eine Tableau-Site bestimmt.

**Hinweis:** Die Anzahl der Lizenzstufen oben in der Kopfzeile auf der Registerkarte Serverbenutzer kann sich von der Anzahl unter dem Filter Maximale Benutzerrolle unterscheiden, da einige Benutzer unterschiedliche Rollen für verschiedene Sites haben.

1. Der Lizenztyp hängt mit dem Benutzer zusammen. Anhand der Site-spezifischen Rolle, die Sie dem Benutzer zuweisen, wird der Lizenztyp des Benutzers bestimmt.
    
    Bei einer Umgebung mit mehreren Sites bei Tableau Server bezieht sich eine Benutzerlizenz auf alle Sites, denen der Benutzer angehört.
2. Die Site-spezifische Rolle wird ebenfalls auf Benutzerebene eingestellt. Bei einer Umgebung mit mehreren Sites weisen Sie Rollen auf jeder Site zu. Beispielsweise kann ein Benutzer auf einer Site die Site-spezifische Rolle "Site-Admin Creator" und auf einer anderen die Rolle "Viewer" innehaben.
    
    Die Site-spezifische Rolle definiert die maximalen Funktionen, über die der Benutzer verfügen kann.
3. Ob einem Benutzer die für die Site-spezifische Rolle maximal verfügbaren Funktionen zur Verfügung stehen, hängt von den Berechtigungen ab, die in den Inhaltsressourcen (Projekten, Datenquellen, Arbeitsmappen) festgelegt sind.

Nehmen wir beispielsweise an, ein Benutzer hat folgenden Zugriff auf eine Site:

- Creator-Lizenz (aufgrund seines Zugriffs auf einer anderen Site)
- Site-spezifische Rolle "Explorer" (auf dieser Site)
- Berechtigung zum Speichern für ein Projekt (auf dieser Site)

In diesem Szenario erlaubt die Lizenz die Verbindung mit und die Erstellung von neuen Datenquellen in der Webbearbeitungsumgebung oder in Tableau Desktop und eine Berechtigungsregel ermöglicht das Speichern in einem Projekt. Ihre Site-spezifische Rolle verhindert jedoch, dass sie speichern können, sodass ihre effektiven Berechtigungen die Speichermöglichkeit nicht umfassen. Daher kann der Benutzer keine Inhalte auf der Site veröffentlichen.

Selbst wenn ein Benutzer eine Creator-Lizenz und eine Site-spezifische Creator-Rolle besitzt, kann er nur dann auf der Site veröffentlichen, wenn er für mindestens ein Projekt über die Berechtigung zum Speichern verfügt.

Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/server-linux/de-de/permissions.htm).

## Ändern der Site-spezifischen Rolle eines Benutzers

1. Melden Sie sich bei der Site als Server- oder Site-Administrator oder als Benutzer mit einem Administratorprofil mit ausreichenden Berechtigungen an und gehen Sie zum Bereich Benutzer.
    
    Wenn Sie Site-Administrator sind und Ihnen der Bereich Benutzer nicht angezeigt ist, wenden Sie sich an Ihren Server-Administrator und erkundigen Sie sich, ob Site-Administratoren nicht über Benutzerverwaltungsfunktionen verfügen.
2. Markieren Sie die Benutzer und wählen Sie dann Aktionen > Site-spezifische Rolle aus.
    
    ![Eine Tabelle mit Site-Benutzern und einem geöffneten Dropdown-Menü mit einer Option zum Entfernen von Benutzern.](/tableau/current/de-de/server-linux/de-de/Img/users_siterole_change.png)
3. Wählen Sie die neue Site-spezifische Rolle aus und klicken Sie dann auf Site-spezifische Rolle ändern.
    
    ![Wählen Sie die neue Site-spezifische Rolle aus.](/tableau/current/de-de/server-linux/de-de/Img/users_siterole_change_select_new.png)
    
    Sie können den Mauszeiger über dem Informationssymbol platzieren, um eine Matrix anzuzeigen, in der die maximale Stufe allgemeiner Fähigkeiten angezeigt wird, die jede einzelne Site-spezifische Rolle zulässt. Weitere Informationen finden Sie unter [Allgemeine Funktionen, die für jede Site-spezifische Rolle zulässig sind](#site-role-capabilities-summary).

## Allgemeine Funktionen, die für jede Site-spezifische Rolle zulässig sind

In der folgenden Tabelle werden die Lizenztypen und jeweils die höchste Ebene von Site-Rollen aufgelistet sowie eine Zusammenfassung der maximal verfügbaren Funktionen für jede Site-Rolle aufgeführt.

### Inhalt dieses Artikels und wo Sie finden, was in diesem Artikel nicht besprochen wird

- Diese Informationen konzentrieren sich auf _Site-spezifische_ Rollen, und sie sind recht allgemein. Eine Liste der häufigsten spezifischen Aufgaben, die pro _Lizenzrolle_ verfügbar sind, finden Sie unter der Matrix auf der Registerkarte [Für Teams & Organisationen](https://www.tableau.com/de-de/pricing/teams-orgs "Öffnen Sie die Tableau-Preisgestaltungsseite für die Abonnement-basierte Lizenzierung in einem neuen Browserfenster.") der Tableau-Preisgestaltungsseite.
- Wenn Sie weitere Informationen zur Verbindung zwischen der Kern-basierten Lizenzierung und der Benutzer-basierten Lizenzierung, zur Übertragung von Lizenzen oder zu anderen spezifischen Szenarien der Lizenzübertragung erhalten möchten, beginnen Sie mit den folgenden Themen:
    
    [Migrieren von der kern- zur rollenbasierten Lizenzierung](https://help.tableau.com/current/server-linux/de-de/licensing_migrate_from_core.htm)
    
    [Fehlerbehebung bei der Lizenzierung](https://help.tableau.com/current/server-linux/de-de/unlicensed.htm)
    
    [Kernbasiertes Lizenzmodell](https://help.tableau.com/current/server-linux/de-de/license_product_keys.htm#Core-bas) (Grundlegendes zu Lizenzmodellen und Produktschlüsseln).

### Site-spezifische Tableau-Rollen

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:20%"><col style="width:60%"></colgroup><thead><tr><th style="background-color:#ccc;">Name der Site-spezifischen Rolle</th><th style="background-color:#ccc;">Maximal verfügbare Funktionen für diese Site-spezifische Rolle</th></tr></thead><tbody><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>Site-spezifische Rollen mit einer <span class="mc-variable Variables.sku-creator variable">Creator</span>-Lizenz</strong></p></th></tr><tr><td colspan="2"><p>– Benutzer mit diesen Site-spezifischen Rollen haben Zugriff auf Tableau-Clients (z.&nbsp;B. Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge und Tableau&nbsp;Mobile).</p></td></tr><tr><td><p>Serveradministrator</p></td><td><p>Nur für Tableau Server verfügbar gilt nicht für Tableau Cloud.</p><p>Diese Site-spezifische Rolle nimmt immer die höchste Lizenz in Anspruch, die auf dem Server zwischen Creator und Explorer aktiviert ist. Sie ermöglicht uneingeschränkten Zugriff auf die Konfigurationseinstellungen für die Tableau Server-Browserumgebung, alle Sites auf dem Server, Benutzer und Gruppen sowie alle Inhaltselemente, wie Schemata, Projekte, Datenquellen (einschließlich Verbindungsinformationen) und Arbeitsmappen.</p><p>Verbindung zu von Tableau veröffentlichten Datenquellen oder externen Daten vom Browser, von <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> oder von Tableau Prep. Erstellen und Veröffentlichen neuer Datenquellen, Verfassen und Veröffentlichen von Arbeitsmappen.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">Site-Admin Creator</span></p></td><td><p>Dabei handelt es sich um die höchste Zugriffsebene für Tableau Cloud.</p><p>Uneingeschränkter Zugriff auf Inhalte wie oben beschrieben, aber auf Site-Ebene. Verbindung zu Tableau oder externen Daten über den Browser, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> oder Tableau Prep. Erstellen neuer Datenquellen, Verfassen und Veröffentlichen von Inhalt.</p><p>Bei Tableau Server können Server-Administratoren festlegen, ob es Site-Administratoren erlaubt sein soll, Benutzer zu verwalten sowie Site-Rollen und Site-Mitgliedschaften zuzuweisen. Site-Administratoren haben diese Möglichkeit bei Tableau Server standardmäßig und bei Tableau Cloud immer.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>Dies ähnelt der früheren Site-spezifischen Rolle "Veröffentlicher", ermöglicht aber neue Funktionen. Durch diese Site-spezifische Rolle erhalten Administratoren die höchste Zugriffsebene für <em>Inhalte</em>.</p><p>Sie können eine Verbindung zu Tableau oder externen Daten über den Browser herstellen, Schemata, Datenquellen und Arbeitsmappen erstellen und veröffentlichen, auf Dashboard Starter zugreifen und Interaktionsfunktionen für veröffentlichte Ansichten verwenden. Kann außerdem eine Verbindung zu Daten aus Tableau Prep oder <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> herstellen sowie Schemata, Arbeitsmappen und Datenquellen veröffentlichen (hochladen/speichern) und herunterladen.</p><p>Dieser Site-Rolle kann ein Administratorprofil zugewiesen werden. Dadurch werden bestimmte Verwaltungsrechte gewährt, ohne den Zugriff auf alle Inhalte zu ermöglichen.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Site-spezifische Rollen mit einer <span class="mc-variable Variables.sku-explorer variable">Explorer</span>-Lizenz</p></th></tr><tr><td colspan="2"><p>– Benutzer mit dieser Site-spezifischen Rolle können über den Browser oder über Tableau Mobile auf den Server zugreifen.</p></td></tr><tr><td><p>Serveradministrator</p></td><td><p>Nur Tableau Server, gilt nicht für Tableau Cloud.</p><p>Wenn "Explorer" der höchste auf dem Server aktivierte Lizenztyp bei der Erstellung eines neuen Benutzers als Server-Administrator ist, ist die Site-spezifische Rolle des Benutzers "Server-Administrator". Allerdings hat der Benutzer nicht die vollen Verbindungs- und Veröffentlichungsmöglichkeiten, die nur mit der Creator-Lizenz möglich sind.</p><p>Durch die Explorer-Lizenz erhält ein Serveradministrator uneingeschränkten Zugriff auf die Konfigurationseinstellungen für die Tableau Server-Browserumgebung, alle Sites auf dem Server, Benutzer und Gruppen sowie alle Inhaltselemente wie Projekte, Schemata, Datenquellen (einschließlich Verbindungsinformationen) und Arbeitsmappen.</p><p>Mit der Explorer-Lizenz kann ein Server-Administrator jedoch aus dem Browser keine Verbindung mit externen Daten herstellen, um eine neue Datenquelle zu erstellen. Server-Administratoren können Arbeitsmappen und Datenquellen von <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> erstellen oder veröffentlichen. In Bezug auf die Veröffentlichung haben sie die gleichen Möglichkeiten wie die Site-spezifische Rolle "Explorer (kann veröffentlichen)". Sie können keine Tableau Prep-Schemata veröffentlichen.</p></td></tr><tr><td><p>Site-Admin Explorer</p></td><td><p>Gleicher Zugriff auf Site- und Benutzerkonfiguration wie Site-Administrator Creator, kann aber keine Verbindung zu externen Daten oder virtuellen Verbindungen in der Webbearbeitungsumgebung herstellen.</p><p>Kann eine Verbindung zu von Tableau veröffentlichten Datenquellen herstellen, um neue Arbeitsmappen zu erstellen und vorhandene Arbeitsmappen zu bearbeiten und zu speichern. Kann vorhandene Schemata nicht bearbeiten und speichern. Kann Tableau Prep-Schemata nicht veröffentlichen.</p></td></tr><tr><td><p>Explorer (kann veröffentlichen)</p></td><td><p>Kann Arbeitsmappen aus dem Web mit bestehenden Datenquellen veröffentlichen, veröffentlichte Ansichten durchsuchen und mit ihnen interagieren sowie alle Interaktionsfunktionen verwenden.</p><p>Kann in der Webbearbeitungsumgebung vorhandene Arbeitsmappen bearbeiten und speichern. Kann neue eigenständige Datenquellen nicht aus in Arbeitsmappen eingebetteten Datenverbindungen speichern und kann keine Verbindung zu externen Daten oder virtuellen Verbindungen herstellen oder neue Datenquellen erstellen. Kann Schemata ausführen, wenn die Berechtigungen zum <span class="uicontrol">Ausführen von Schemata</span> erteilt wurden. Kann vorhandene Schemata nicht bearbeiten und speichern.</p><p>Dieser Site-Rolle kann ein Administratorprofil zugewiesen werden. Dadurch werden bestimmte Verwaltungsrechte gewährt, ohne den Zugriff auf alle Inhalte zu ermöglichen.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Browsen in und Interaktion mit veröffentlichten Ansichten. Abonnieren von Inhalten, Erstellen datenbasierter Warnungen, Herstellen einer Verbindung zu von Tableau veröffentlichten Datenquellen und Öffnen von Arbeitsmappen in der Webdokument-Erstellungsumgebung für Ad-hoc-Abfragen. Kein Speichern der Arbeit. Es kann keine Verbindung zu einer virtuellen Verbindung hergestellt werden. Kann Tableau Prep-Schemata nicht veröffentlichen oder ausführen, selbst wenn die Berechtigungen zum <span class="uicontrol">Ausführen von Schemata</span> erteilt wurden. Kann vorhandene Schemata nicht bearbeiten und speichern.</p><p>Dieser Site-Rolle kann ein Administratorprofil zugewiesen werden. Dadurch werden bestimmte Verwaltungsrechte gewährt, ohne den Zugriff auf alle Inhalte zu ermöglichen.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Site-spezifische Rollen mit einer Viewer-Lizenz (Betrachterlizenz)</p></th></tr><tr><td><p>Viewer</p></td><td><p>Kann veröffentlichte Ansichten sehen, die andere erstellt haben, und die meisten Interaktionsfunktionen verwenden. Kann Ansichten abonnieren und als Bilder oder Zusammenfassungsdaten herunterladen. Kann keine Verbindung zu Daten herstellen; kann keine Inhalte erstellen, bearbeiten oder veröffentlichen; kann keine Datenwarnungen festlegen; und kann kein Administratorprofil zugewiesen bekommen.</p><p>Eine Liste der spezifischen Funktionen finden Sie in der Spalte <strong>Viewer </strong>(Betrachter) in der Matrix auf der <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/de-de/pricing/teams-orgs" target="_blank" title="Der Link öffnet die Seite mit den Tableau-Lizenzpreisen auf einer neuen Browserregisterkarte.">Tableau-Preisgestaltungsseite</a>.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Andere Site-spezifische Rollen</p></th></tr><tr><td><p>Nicht lizenziert</p></td><td><p>Nicht lizenzierte Benutzer können sich nicht bei <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> oder <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>.anmelden. Benutzern wird die Rolle "Nicht lizenziert" unter folgenden Umständen zugewiesen:</p><ul><li><p>Sie importieren Benutzer aus einer CSV-Datei, deren Lizenzstufe "Nicht lizenziert" lautet.</p></li><li><p>Die Anzahl der verfügbaren Lizenzen wird erreicht, wenn Sie Benutzer hinzufügen oder importieren.</p></li><li><p>Sie entfernen einen Benutzer, der Eigentümer von Inhalten auf der Site ist. Der Benutzer ist nach wie vor Eigentümer des Inhalts, kann jedoch mit diesem nichts tun.</p></li><li><p>Ein Produktschlüssel ist abgelaufen. Siehe <a href="https://help.tableau.com/current/server-linux/de-de/license_refresh.htm" class="xref">Aktualisieren des Ablaufdatums und der Attribute für den Produktschlüssel</a>.</p></li></ul><p></p></td></tr></tbody></table>

## Wer darf Inhalte veröffentlichen?

Die folgenden Site-spezifischen Rollen erlauben die angegebene Stufe von Veröffentlichungszugriff.

- Server-Administrator (nur Tableau Server), Site-Administrator-Creator und Creator vollständiger Verbindungs- und Veröffentlichungszugriff.
    
    Dies beinhaltet die Verbindung zu Daten und das Veröffentlichen neuer Schemata, neuer Arbeitsmappen sowie neuer Datenquellen über Tableau Desktop und die Webbearbeitungsumgebung. Die Site-spezifischen Rollen erlauben außerdem das Bearbeiten und Speichern vorhandener veröffentlichter Arbeitsmappen oder das Veröffentlichen von Aktualisierungen an vorhandenen Datenquellen.
- Explorer (kann veröffentlichen) und Site-Administrator-Explorer verfügen wie unter [Allgemeine Funktionen, die für jede Site-spezifische Rolle zulässig sind](#site-role-capabilities-summary) beschrieben über eingeschränkte Veröffentlichungsfunktionen.
- Bei Explorer, Viewer (Betrachter), Schreibgeschützt und Unlizenziert ist kein Veröffentlichen möglich.

## Site-spezifische Rollen, Active Directory-Import und Synchronisation

Wenn Sie Benutzer aus einem externen Verzeichnis wie Active Directory importieren, können Sie die Site-spezifische Rolle angeben. Wenn ein Benutzer noch kein Mitglied einer Site auf dem Server ist, wird der Benutzer zur Site mit der zugewiesenen Rolle hinzugefügt. Beim Synchronisieren von Gruppen aus einem externen Verzeichnis wird die Site-spezifische Rolle über die Einstellung Site-Mindestrolle auf der Seite Gruppen ‒ Details angewendet.

**Hinweis**: In Bezug auf die Benutzer- und Gruppensynchronisation ist eine mit LDAP-Identitätsspeicher konfigurierte Instanz von Tableau Server gleichwertig mit Active Directory. Die Active Directory-Synchronisationsfunktionen arbeiten in Tableau Server bei ordnungsgemäß konfigurierten LDAP-Verzeichnislösungen nahtlos.

Ist ein Benutzer in einer Tableau Server\-Site bereits vorhanden, wird die Site-spezifische Rolle, die beim Importieren oder Synchronisieren zugewiesen wird, nur dann übernommen, wenn sie dem Benutzer weitere Zugriffsrechte in einer Site gewährt. Beim Importieren oder Synchronisieren von AD-Benutzern und -Gruppen kann die Site-spezifische Rolle eines Benutzers hochgestuft, jedoch nicht herabgestuft werden.

Wenn ein Benutzer bereits über die Veröffentlichungsmöglichkeit verfügt, wird diese Fähigkeit beibehalten.

In der Matrix unten werden die Regeln angezeigt, die für Site-spezifische Rollen beim Import angewendet werden.

**Hinweis:** Die verkürzte Zeilenkopfzeile **Import Site-Rolle** gibt die für den Import angegebene Site-Rolle an. Die Spaltenkopfzeile **Aktuelle Site-Rolle** stellt die Site-Rolle des aktuellen Benutzers dar. Die Tabellenwerte stellen die resultierende verkürzte Site-spezifische Rolle dar.

- Site-Administrator: SA
- Site Administrator Creator: SC
- Site Administrator Explorer: SE
- Creator: C
- Explorer: E
- Explorer (Can Publish): EP
- Viewer: V
- Unlicensed: U

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 10%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"></colgroup><thead><tr><th style="background-color: #ffffff;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">&nbsp;</th><th colspan="7" style="text-align: center;background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Aktuelle Site-Rolle</th></tr></thead><thead><tr><th style="background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Import-Site-Rolle</th><th style="background-color: #dcdcdc;"><p>SC</p></th><th style="background-color: #dcdcdc;"><p>C</p></th><th style="background-color: #dcdcdc;"><p>SE</p></th><th style="background-color: #dcdcdc;"><p>EP</p></th><th style="background-color: #dcdcdc;"><p>E</p></th><th style="background-color: #dcdcdc;"><p>V</p></th><th style="background-color: #dcdcdc;"><p>U</p></th></tr></thead><tbody><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Site-Admin Creator</p><p>(SC)</p></td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Site Administrator&nbsp;Explorer</p><p>(SE)</p></td><td>SC</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Creator</p><p>(C)</p></td><td>SC</td><td>C</td><td>SE</td><td>C</td><td>C</td><td>C</td><td>C</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer (kann veröffentlichen)</p><p>(EP)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>EP</td><td>EP</td><td>EP</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer</p><p>(E)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>E</td><td>E</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Viewer</p><p>(V)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>V</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Nicht lizenziert</p><p>(U)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>U</td></tr></tbody></table>