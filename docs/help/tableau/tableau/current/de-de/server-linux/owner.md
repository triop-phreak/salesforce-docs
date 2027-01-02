---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5933a7ea2b6bcfc857cc383294f3423c10a8139bf0b2fb2f1734e9aa37136071
title: Verwalten des Inhaltsbesitzrechts
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/owner.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/owner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18d46ceffc63093356204d388c18b141d952626d38a2d570861a29f26058efdd
description: Manage and change content ownership for data sources, workbooks, flows, and projects.
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten des Inhaltsbesitzrechts

Wenn Sie eine Datenquelle, Arbeitsmappe oder ein Schema in Tableau Server veröffentlichen oder ein Projekt erstellen, werden Sie zu deren _Besitzer_. Ein Inhaltsbesitzer, ein Projektleiter mit entsprechender Site-spezifischer Rolle oder ein Administrator kann das Besitzrecht eines Inhaltselements ändern. Nachdem das Besitzrecht neu zugewiesen wurde, besteht für den ursprünglichen Besitzer keine Verbindung zum Inhaltselement mehr. Sein Zugang ist dann von seinen Berechtigungen für das Projekt oder des jeweiligen Elements abhängig.

## Wer kann das Besitzrecht ändern oder wem kann das Besitzrecht übertragen werden, nach Inhaltstyp

Ob Sie das Besitzrecht ändern können oder ob Ihnen das Besitzrecht übertragen werden kann, hängt von Ihren Berechtigungen und Ihrer Beziehung zum Inhaltselement ab. Dies wird in der folgenden Tabelle beschrieben.

**Hinweis:** Der vollständige Projektleiterzugriff ist nur bei einigen Site-spezifischen Rollen verfügbar. Informationen dazu finden Sie unter [Verwaltung auf Projektebene](https://help.tableau.com/current/server-linux/de-de/projects.htm#project-admin).

<table class="simple-table"><colgroup><col style="width: 30%;" title="1"><col style="width: 30%;" title="2"><col style="width: 40%;" title="2"></colgroup><tbody><tr><td><b>Inhaltselement-Typ</b></td><td><b>Wer kann Besitzrechte ändern?</b></td><td><b>Wer kann Besitzrechte erhalten?</b></td></tr><tr><td><p><strong>Projekte auf oberster Ebene</strong></p></td><td><ul><li>Serveradministrator<sup>1</sup></li><li>Site-Administrator</li></ul></td><td><ul><li>Serveradministrator</li><li>Site-Administrator</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (kann veröffentlichen)</li></ul></td></tr><tr><td><p><strong>Untergeordnete (verschachtelte)&nbsp;Projekte</strong></p></td><td><ul><li>Serveradministrator</li><li>Site-Administrator</li><li>Projektbesitzer</li></ul></td><td><p>Alle Administratoren oder Besitzer, <i>mit Ausnahme von </i><span class="mc-variable Variables.sku-explorer variable">Explorer</span> and <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Arbeitsmappen und Datenquellen</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Serveradministrator</li><li>Site-Administrator</li><li>Besitzer einer Arbeitsmappe oder Datenquelle</li><li>Leiter oder Besitzer des Projekts, das das Element enthält</li></ul></td><td><ul><li>Serveradministrator</li><li>Site-Administrator</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer (kann veröffentlichen)</li></ul></td></tr><tr><td><strong>Metriken</strong> (Das alte Metrikfeature wurde im Februar 2024 für Tableau Cloud und in Tableau Server in der Version&nbsp;2024.2 eingestellt. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/online/de-de/metrics_create.htm">Erstellen von Metriken und Fehlerbehebung bei Metriken (veraltet)</a>.)</td><td><ul><li>Serveradministrator</li><li>Site-Administrator</li><li>Metrikbesitzer</li><li>Leiter oder Besitzer des Projekts, das das Element enthält</li></ul></td><td><p>Alle Administratoren oder Benutzer der Site, <i>mit Ausnahme von </i><span class="mc-variable Variables.sku-explorer variable">Explorer</span> and <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Schemata</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Serveradministrator</li><li>Site-Administrator</li><li>Schemabesitzer (ab 2025.2)</li></ul></td><td><ul><li><p>Serveradministrator</p></li><li><p>Site-Administrator</p></li><li><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></li></ul><p class="note"><b>Hinweis</b>: Bis Version&nbsp;2025.1 können Server- und Site-Administratoren den Besitzer nur auf sich selbst ändern.</p></td></tr><tr><td><strong>Datenrollen</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>Serveradministrator</li><li>Site-Administrator</li><li>Inhaber der Datenrolle</li><li>Leiter oder Besitzer des Projekts, das das Element enthält</li></ul></td><td><p>Alle Administratoren oder Benutzer der Site, mit Ausnahme von <span class="mc-variable Variables.sku-explorer variable">Explorer</span> und <span class="mc-variable Variables.siterole-basic variable">Viewer</span>.</p></td></tr><tr><td><strong>Sammlungen</strong></td><td><ul><li>Serveradministrator</li><li>Site-Administrator</li><li>Sammlungsinhaber</li></ul></td><td><ul><li>Serveradministrator</li><li>Site-Administrator</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li><span class="mc-variable Variables.sku-explorer variable">Explorer</span></li><li><span class="mc-variable Variables.siterole-basic variable">Viewer</span></li></ul></td></tr><tr><td><strong>Virtuelle Verbindungen</strong><sup>2</sup></td><td><ul><li>Serveradministrator</li><li>Site-Administrator</li><li>Besitzer der virtuellen Verbindung</li></ul></td><td><ul><li>Serveradministrator</li><li>Site-Administrator</li><li>Creator</li></ul></td></tr></tbody></table>

1 Die Site-spezifische Rolle „Server Administrator“ gilt nur für Tableau Server und nicht für Tableau Cloud.

2 Virtuelle Verbindungen erfordern Datenmanagement. Einzelheiten dazu finden Sie unter [Über Datenmanagement](https://help.tableau.com/current/server-linux/de-de/dm_overview.htm). Beachten Sie, dass Sie zum Bearbeiten einer virtuellen Verbindung über die Datenbankanmeldeinformationen verfügen müssen.

## Überlegungen zur Änderung des Besitzrechts an Inhalten

- Stellen Sie vor dem Entfernen eines Benutzers aus Tableau Server sicher, dass er keine Inhaltselemente besitzt.
    - Wenn der Benutzer Inhalte besitzt, müssen Sie zunächst die Besitzrechte dieser Elemente neu zuweisen, bevor Sie den Benutzer löschen können. Andernfalls wird seine Site-spezifische Rolle auf Nicht lizenziert festgelegt. Er wird jedoch nicht gelöscht, und nur ein Administrator kann bestimmte Aktionen für die jeweiligen Inhalte ausführen. Weisen Sie den Besitz von Arbeitsmappen oder Datenquellen mit eingebetteten Anmeldeinformationen neu zu, bevor Sie die Site-spezifische Rolle des Benutzers auf „Nicht lizenziert“ festlegen oder den Benutzer löschen.
    - Wenn Sie das Besitzrecht an einer Arbeitsmappe, Datenquelle oder eines Schemas mit eingebetteten Anmeldeinformationen, um eine Verbindung mit zugrunde liegenden Daten herstellen zu können, ändern, werden die eingebetteten Anmeldeinformationen gelöscht, und Sie müssen sich zum Herstellen einer Verbindung erneut authentifizieren.
    
    **Hinweis:** Dies gilt nicht für eingebettete Anmeldeinformationen, die einen verwalteten Schlüsselbunddatensatz verwenden. In diesen Fällen bleiben die Anmeldeinformationen auch nach dem Besitzerwechsel erhalten.
    
    Verbindungen zu veröffentlichten Datenquellen werden unter Verwendung des ursprünglichen Schemabesitzers authentifiziert und auf Grundlage seiner Berechtigungen autorisiert. Der neue Besitzer würde dann die erforderlichen Lese-/Schreibberechtigungen für diese Datenquelle benötigen. Andernfalls würde das Schema bei dem Versuch, eine Verbindung mit der Datenquelle herzustellen oder in sie zu schreiben, fehlschlagen.
    
    - Möglicherweise kann es auch erforderlich werden, dass das Besitzrecht von Eingabe- oder Ausgabedatenquellen für ein Schema auf den neuen Besitzer übertragen werden muss oder dessen Berechtigungen für die Datenquelle aktualisiert werden müssen.
    - Sie können die eingebetteten Anmeldeinformationen aktualisieren, indem Sie die Verbindungsinformationen auf Tableau Server bearbeiten. Weitere Informationen finden Sie unter [Bearbeiten von Verbindungen](https://help.tableau.com/current/server-linux/de-de/connections_modify.htm). Bei einem Schema können Sie das Schema in der Tableau Prep-Webdokumenterstellung öffnen, bearbeiten und dann mit den neuen Anmeldeinformationen erneut veröffentlichen.
- Sie können das Besitzrecht nur für veröffentlichte Schemata übertragen. Für Schemaentwürfe können Sie das Besitzrecht nicht ändern.
- Wenn Sie die Berechtigungen für Projekte nicht sperren, stellen Sie sicher, dass die Benutzer, denen Sie das Besitzrecht für Inhalte übertragen, Ihre Berechtigungsrichtlinien kennen bzw. dass Sie die Berechtigungen beim Ändern des Besitzrechts berücksichtigen. In nicht gesperrten Projekten können die Besitzer von Inhalten standardmäßig Berechtigungen für ihre Inhalte festlegen. Für weitere Informationen, siehe [Berechtigungen](https://help.tableau.com/current/server-linux/de-de/permissions.htm#LockProject).
- Es ist zwar möglich, den Besitzer einer Metrik in einen Benutzer mit der Site-spezifischen Rolle "Viewer" oder "Explorer" zu ändern. Dies wird jedoch nicht empfohlen, da dadurch die Metrikaktualisierung ausgesetzt wird. Zum Aktualisieren, Überschreiben oder Löschen einer Metrik ist die Site-spezifische Rolle Creator oder Explorer (kann veröffentlichen) erforderlich.

## Ändern des Besitzers einer Inhaltsressource

1. Melden Sie sich bei der Tableau Server\-Webumgebung an und wählen Sie im Navigationsmenü die Option Durchsuchen aus.
2. Navigieren Sie zu dem Inhalt, den Sie einem anderen Benutzer zuweisen möchten.
    - Wenn Sie mehrere Inhalte desselben Typs, z. B. mehrere Arbeitsmappen, neu zuweisen möchten, wählen Sie den Inhaltstyp aus dem Dropdown-Menü aus.
    - Wenn Sie mehrere Ressourcen des gleichen Projekts neu zuweisen möchten, navigieren Sie zum betreffenden Projekt.
        
        Wenn Sie nicht sicher sind, wo Sie ein untergeordnetes Projekt finden, zeigen Sie Filter an und wählen Sie Alle Projekte anzeigenaus.
    - Wenn Sie mehrere Inhaltselemente mit demselben Besitzer neu zuweisen möchten, suchen Sie den Benutzer auf der Seite Benutzer.
3. Wählen Sie die Ressourcen aus, die Sie neu zuweisen möchten, und wählen Sie dann Aktionen > **Besitzer wechseln** aus.
    
    Der ausgewählte Inhaltstyp bestimmt, welche weiteren Menübefehle angezeigt werden.
    
    ![](/tableau/current/de-de/server-linux/de-de/Img/owner_wkbks_change.png)
4. Geben Sie den Namen eines Benutzers ein, oder wählen Sie einen Benutzer aus der Liste aus.
    
    ![Ein Formular zum Ändern des Besitzers ausgewählter Arbeitsmappen und Schemata.](/tableau/current/de-de/server-linux/de-de/Img/owner_change_256.png)
5. Wählen Sie **Besitzer wechseln** aus.