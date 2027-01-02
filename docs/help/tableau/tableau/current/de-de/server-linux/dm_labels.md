---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b96aa94bfeb4d54d930079fc98f3f4ae0afc421b7b05556ab8d557af1afc7b3d
title: Datenbeschriftungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/dm_labels.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/dm_labels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7a55661f292910a48dbc3e1201fd67be3ada9a749cd0fdb2e680051fddd48cd
description: Use data labels to classify data assets and pass information like certification to users.
products:
  - Tableau Cloud
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Datenbeschriftungen

Datenbeschriftungen sind Metadaten, die Sie an Datenbestände anfügen können. Datenbeschriftungen helfen, Daten zu klassifizieren und Informationen an Benutzer weiterzugeben. Beispiel:

- Eine veröffentlichte Datenquelle ist bedeutender als andere mit ähnlichem Namen. Mithilfe einer Zertifizierungsbeschriftung können Sie Benutzern mitteilen, welche die empfohlene Datenquelle ist.
- Eine Spalte in einer Datenbank enthält veraltete Informationen. Mithilfe einer Datenbeschriftung können Sie Autoren und Viewer von Arbeitsmappen warnen, dass die Daten nicht mehr aktuell sind.
- Eine Tabelle mit den Einkommen von Arbeitnehmern enthält vertrauliche Informationen, die nicht weitergegeben werden dürfen. Eine Sensitivitätskennzeichnung kann Benutzer informieren, dass sie bei der Verwendung von Daten dieser Tabelle besonders sorgsam vorgehen müssen.
- Einige veröffentlichte Datenquellen können basierend auf der Abteilung, von der sie veröffentlicht wurde, gruppiert werden. Die für die verschiedenen Datenquellen verantwortlichen Abteilungen können durch eine benutzerdefinierte Beschriftungskategorie mit benutzerdefinierten Beschriftungen gekennzeichnet werden.

Anmerkung: Datenbeschriftungen sind ein neueres Konzept und eine erweiterbare Methode zur Klassifizierung von Metadaten. Zertifizierungen und Datenqualitätswarnungen, die Teil der Datenmanagement\-Lizenz waren, bevor der Begriff "Datenbeschriftungen" eingeführt wurde, werden nun im allgemeinen Datenbeschriftungskonzept als Kategorien erachtet, ebenso wie die Sensitivitätskennzeichnungen, die in der Tableau Cloud-Version vom Juni 2023 und in Tableau Server 2023.3 veröffentlicht wurden.

Für alle Datenbeschriftungsvorgänge ist eine Datenmanagement\-Lizenz erforderlich, mit Ausnahme der Vorgänge, die mit der Zertifizierung veröffentlichter Datenquellen im Zusammenhang stehen.

## Assets, die beschriftet werden können

Beschriftungen können Sie den folgenden Tableau-Inhalten und externen Assets hinzufügen:

- Datenbanken
- Tabellen
- Spalten (außer Zertifizierungen) _(Spaltenbeschriftungen wurden in Tableau Cloud im Oktober 2022 eingeführt / Server 2022.3)_
- Datenquellen
- Schemata
- Virtuelle Verbindungen
- Virtuelle Verbindungstabellen

## Beschriftungsnamen und Kategorien

Jede Beschriftung hat einen Namen und eine Kategorie. Die in Tableau integrierten Namen und Kategorien sind:

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><strong>Name</strong></td><td><strong>Kategorie</strong></td></tr><tr><td>Zertifiziert</td><td>Zertifizierung</td></tr><tr><td>Veraltet</td><td>Datenqualitätswarnung</td></tr><tr><td>Veraltete Daten</td><td>Datenqualitätswarnung</td></tr><tr><td>Wird gewartet</td><td>Datenqualitätswarnung</td></tr><tr><td>Warnung</td><td>Datenqualitätswarnung</td></tr><tr><td>Extraktaktualisierung fehlgeschlagen</td><td>Datenqualitätswarnung</td></tr><tr><td>Schemaausführung fehlgeschlagen</td><td>Datenqualitätswarnung</td></tr><tr><td>Sensible Daten<sup>1</sup></td><td>Sensitivität</td></tr></tbody></table>

1_In der Tableau Cloud-Version vom März 2023/Server 2023.1 und früher wird statt der Beschriftung "Sensible Daten" die Kategorie "Datenqualitätswarnung" verwendet._

Ab der Tableau Cloud-Version vom Oktober 2023 und Tableau Server 2023.3 kann ein Administrator mithilfe der Beschriftungsverwaltung auf der Seite "Datenbeschriftungen" oder der REST API die integrierten Beschriftungen anpassen oder neue Beschriftungsnamen und -kategorien erstellen. (Mithilfe der REST-API können Tableau Cloud-Administratoren seit Juni 2023 einige integrierte Beschriftungen ändern und in bestimmten Kategorien welche hinzufügen.) Weitere Informationen dazu finden Sie unter [Verwalten von Datenbeschriftungen](https://help.tableau.com/current/server-linux/de-de/dm_labels_manage.htm).

## Beschriftungskategorien

Eine Beschriftungskategorie beeinflusst unter anderem, wo und wie die Beschriftung angezeigt wird, ob sie auf nachgelagerten Assets angezeigt wird und welche Teile anpassbar sind.

### Zertifizierung

In einer Selfservice-Umgebung mit mehreren Veröffentlichern und vielen Assets kann es schwierig sein, empfohlene Inhalte zu finden. Mithilfe der Zertifizierung können Sie Assets als vertrauenswürdig kennzeichnen. Die Assets erscheinen dann an verschiedenen Stellen in Tableau mit Badges gekennzeichnet. Alle weiteren Informationen dazu finden Sie unter [Verwenden einer Zertifizierung, um Benutzern das Auffinden von vertrauenswürdigen Daten zu erleichtern](https://help.tableau.com/current/server-linux/de-de/datasource_certified.htm).

### Datenqualitätswarnungen

Die Identifizierung problematischer Daten ist wichtig, um das Benutzervertrauen zu stärken. Mit Datenqualitätswarnungen können Sie Datenbestände markieren, bei denen bekannte Probleme vorliegen. Wenn Sie einem Asset eine Datenqualitätswarnung hinzufügen, wird auf dem Asset und allen nachgelagerten Assets, die es verwenden, eine Warnung angezeigt, um Datenbenutzer auf Probleme mit den Quelldaten aufmerksam zu machen. Wenn Sie beispielsweise eine Datenbanktabelle als veraltet markieren, wird Benutzern, die sich auf dieser Tabelle basierende Arbeitsmappen ansehen, eine Warnung angezeigt.

Darüber hinaus können Datenqualitätswarnungen automatisch eingerichtet werden, wenn eine Extraktaktualisierung oder eine Schemaausführung fehlschlägt, und wieder entfernt werden, wenn sie erfolgreich ausgeführt werden. Außerdem können durch die Verwendung der Datenbeschriftungsseite oder der REST-API neue, benutzerdefinierte Warnhinweise zur Datenqualität erstellt werden. Dadurch erhalten Benutzer ein größeres, vielfältigeres Angebot an Warnungen, aus denen sie auswählen können. Vollständige Informationen dazu finden Sie unter [Festlegen einer Datenqualitätswarnung](https://help.tableau.com/current/server-linux/de-de/dm_dqw.htm).

### Sensitivitätskennzeichnungen

Manche Daten erfordern spezielle Handhabung. Mithilfe von Sensitivitätskennzeichnungen können Sie Benutzern dieser Daten mitteilen, dass Daten vertraulich gehandhabt werden müssen. Wenn Sie ein Asset als vertraulich kennzeichnen, werden dieses und alle nachgelagerten Assets den Benutzern von Tableau Cloud mit Badges darauf angezeigt. Wenn Sie beispielsweise eine Tabellenspalte als vertraulich markieren, wird Benutzern, die eine auf dieser Tabelle basierende Arbeitsmappe erstellen, eine Warnung angezeigt. Darüber hinaus können Administratoren durch die Verwendung der Seite Datenbeschriftungen oder der REST API benutzerdefinierte Sensitivitätskennzeichnungen erstellen. Dadurch erhalten Benutzer ein größeres, vielfältigeres Angebot an Klassifizierungen, aus denen sie auswählen können.

Anmerkung: Sensitivitätskennzeichnungen wurden in der Tableau Cloud-Version vom Juni 2023 und Tableau Server 2023.3 eingeführt. In früheren Versionen von Tableau Cloud und Tableau Server wird die Datenvertraulichkeit mithilfe der Datenqualitätswarnung "Sensible Daten" statt über eine spezielle Sensitivitätskategorie gekennzeichnet.

Vollständige Informationen finden Sie unter [Sensitivitätskennzeichnungen](https://help.tableau.com/current/server-linux/de-de/dm_labels_sensitivity.htm).

### Benutzerdefinierte Beschriftungskategorien

Manchmal müssen Daten auch auf andere Weise als durch Zertifizierung, Datenqualitätswarnungen oder Sensitivitätskennzeichnungen klassifiziert werden. Mit von Administratoren selbst definierten Kategorien können Sie Assets mithilfe von Beschriftungen auf jede beliebige, für Ihr Unternehmen passende Art und Weise kategorisieren. Beispielsweise könnte ein Administrator in Ihrem Unternehmen eine Kategorie namens "Abteilung" mit Beschriftungen für Vertrieb, Marketing und andere Abteilungen erstellen, die auf Assets auf Ihrer Site angewendet werden können. Vollständige Informationen dazu finden Sie unter [Beschriftungen mit benutzerdefinierten Kategorien](https://help.tableau.com/current/server-linux/de-de/dm_labels_custom_categories.htm).

Anmerkung: Die Möglichkeit für Administratoren, Beschriftungsnamen und -kategorien in der Beschriftungsmanager-Funktion zu erstellen, wurde in der Tableau Cloud-Version vom Oktober 2023 und Tableau Server 2023.3 veröffentlicht. In der Version vom Juni 2023 bestand nur eine stärker eingeschränkte Möglichkeit für Tableau Cloud-Administratoren, die REST-API zur Erstellung benutzerdefinierter Beschriftungsnamen zu verwenden.

## Wo werden Datenbeschriftungen angezeigt?

Datenbeschriftungen werden an verschiedenen Stellen angezeigt, zum Beispiel:

- Ganz oben auf Asset-Seiten (Arbeitsmappen, Datenquellen, Tabellen usw.)  
    ![Beschriftungen auf einer Asset-Seite](/tableau/current/de-de/server-linux/de-de/Img/dm_label_labels_masthead.png)
- In Listen mit Assets (Seiten vom Typ Erkunden, Seite Externe Assets usw.)  
    ![Beschriftungen auf einer Asset-Seite](/tableau/current/de-de/server-linux/de-de/Img/dm_label_labels_list_view.png)
- Der Bereich Daten von Tableau Desktop  
    ![Beschriftung im Datenbereich von Tableau Desktop](/tableau/current/de-de/server-linux/de-de/Img/dm_label_labels_desktop_data_pane.png)
- In der Webdokumenterstellung im Fenster Katalogdetails  
    ![Beschriftungen in der Webdokumenterstellung im Fenster „Katalogdetails“](/tableau/current/de-de/server-linux/de-de/Img/dm_label_labels_web_authoring_catalog_details.png)
- Im Bereich Datendetails  
    ![Beschriftungen im Bereich „Datendetails“](/tableau/current/de-de/server-linux/de-de/Img/dm_label_labels_data_details_pane.png)

Die Farbe zeigt die Kategorie und Sichtbarkeitsstufe einer Beschriftung an:

- **Grün** zeigt an, dass das Asset zertifiziert ist.
- **Blau** zeigt eine Datenqualitätswarnung mit einer standardmäßigen Sichtbarkeit an.
- **Gelb** zeigt eine Datenqualitätswarnung mit einer hohen Sichtbarkeit an.
- **Grau** zeigt eine Sensitivitätskennzeichnung mit einer standardmäßigen Sichtbarkeit oder eine Beschriftung mit einer benutzerdefinierten Kategorie an.
- **Lila** zeigt eine Sensitivitätskennzeichnung mit einer hohen Sichtbarkeit hin

Wählen Sie eine Beschriftungsplakette aus, um Details zu Beschriftungen dieser Kategorie für das Asset anzuzeigen. Im Falle von Datenqualitätswarnungs- und Sensitivitätskennzeichnungen sind in den Details auch Beschriftungen enthalten, die aus vorgelagerten Assets übernommen wurden. Wenn Sie Datenqualitätswarnungs- und Sensitivitätskennzeichnungen für eine Tabelle überprüfen, sind in den Details auch Beschriftungen für nachgelagerte Spalten enthalten. Um auf die Seite für das zugehörige Asset zu gelangen, wählen Sie das Asset aus. Zertifizierungs- und benutzerdefinierte Kategoriebeschriftungen werden aus vorgelagerten Assets nicht übernommen.

Für jede Beschriftungskategorie gibt es einen einzigen Indikator, unabhängig davon, wie viele Beschriftungen dieser Kategorie es für das Asset gibt oder von ihm geerbt wurden. Der Indikator ist als hohe Sichtbarkeit gefärbt, wenn eine oder mehrere der von ihm dargestellten Beschriftungen von hoher Sichtbarkeit sind. Beispiel: Zu einer Tabelle liegt eine Datenqualitätswarnung mit einer standardmäßigen Sichtbarkeit vor und zu der dieser Tabelle vorgelagerten Datenbank liegt eine Datenqualitätswarnung mit einer hohen Sichtbarkeit vor. Sie werden einen gelben Indikator vom Typ Datenqualitätswarnung (2) sehen, da der Indikator für zwei Datenqualitätswarnungen steht, von denen eine eine hohe Sichtbarkeit hat.

![Asset mit eigenen und von ihm übernommenen Beschriftungen](/tableau/current/de-de/server-linux/de-de/Img/dm_label_labels_on_asset_and_inherited.png)

Bei Qualitätswarnungen und Sensitivitätskennzeichnungen mit hoher Sichtbarkeit, die sich auf Ansichten und Webdokumenterstellungssitzungen auswirken, werden Benachrichtigungen angezeigt.

![Sensitivitätskennzeichnungs-Benachrichtigung mit hoher Sichtbarkeit](/tableau/current/de-de/server-linux/de-de/Img/dm_label_sensitivity_hv_alert.png)

Diese Benachrichtigungen informieren Benutzer darüber, dass die angezeigten Daten mit Sorgfalt gehandhabt werden müssen. Wenn Sie auf den Link "Datendetails öffnen" klicken, werden weitere Informationen zu den Beschriftungen angezeigt, die sich auf die Daten auswirken.

## Das Dialogfeld „Datenbeschriftungen“

Ab Tableau Cloud vom Februar 2024 und Tableau Server 2024.2 können Sie Datenbeschriftungen für Assets mithilfe des konsolidierten Dialogfelds Datenbeschriftungen hinzufügen, entfernen und ändern. (Extraktaktualisierungsüberwachung und Schemaaktualisierungsüberwachung werden weiterhin über separate Dialogfelder gesteuert.)

Klicken Sie zum Öffnen des Dialogfelds Datenbeschriftungen für ein Asset auf das Aktionsmenü (...) neben dem Asset und dann auf Datenbeschriftungen. Wählen Sie Zertifizierung, Datenqualitätswarnung, Sensitivitätskennzeichnung oder Alle Beschriftungen aus, um das Dialogfeld Datenbeschriftungen gemeinsam mit der entsprechenden Registerkarte zu öffnen.

![Das Dialogfeld „Datenbeschriftungen“](/tableau/current/de-de/server-linux/de-de/Img/dm_label_data_labels_dialog.png)

Die vertikalen Registerkarten auf der linken Seite des Dialogfelds entsprechen den Datenbeschriftungskategorien, mit Ausnahme der Registerkarten Alle Beschriftungen und Ausgewählte Beschriftungen ganz oben in der Liste.

- Auf der Registerkarte Alle Beschriftungen werden alle Datenbeschriftungen der Site in sämtlichen Kategorien aufgelistet. Alle für das Asset ausgewählten Beschriftung sind markiert. Dies umfasst Datenbeschriftungen, die beim Öffnen des Dialogfelds für das Asset schon ausgewählt waren, sowie alle Beschriftungen, die seitdem ausgewählt wurden.
- Auf der Registerkarte Ausgewählte Beschriftungen sind alle Datenbeschriftungen aufgeführt, die für das Asset ausgewählt wurden. Dies umfasst Datenbeschriftungen, die beim Öffnen des Dialogfelds für das Asset schon ausgewählt waren, sowie alle Beschriftungen, die seitdem ausgewählt wurden.
- Die anderen Registerkarten beziehen sich auf Datenbeschriftungskategorien. In diesen Registerkarten werden alle mit der Kategorie verknüpften Datenbeschriftungen aufgeführt. Alle für das Asset ausgewählten Beschriftung sind markiert. Dies umfasst Datenbeschriftungen, die beim Öffnen des Dialogfelds für das Asset schon ausgewählt waren, sowie alle Beschriftungen, die seitdem ausgewählt wurden.

Die Suchleiste oben im Dialogfeld gibt die Datenbeschriftungen zurück, die dem von Ihnen eingegebenen Suchbegriff entsprechen. Sie können in den Ergebnissen beliebige Beschriftungen auswählen oder deren Auswahl aufheben.

So ändern Sie die Datenbeschriftungen für ein Asset:

1. Suchen oder navigieren Sie mithilfe der Suchleiste bzw. der vertikalen Registerkarten zu der gewünschten Beschriftung.
2. Um dem Asset eine Datenbeschriftung hinzuzufügen, aktivieren Sie das daneben befindliche Kontrollkästchen.
3. Wählen Sie eine Sichtbarkeitsstufe (falls zutreffend) und eine Nachricht (falls gewünscht).
4. Um eine Datenbeschriftung von einem Asset zu entfernen, deaktivieren Sie das daneben befindliche Kontrollkästchen.
5. Durch Wiederholen dieser Schritte können Sie dem Asset weitere Beschriftungen hinzufügen, ändern oder daraus entfernen.
6. Klicken Sie auf Speichern, um Ihre Änderungen an den Datenbeschriftungen für das Asset zu übernehmen und das Dialogfeld zu schließen. Wenn Sie alle Änderungen verwerfen möchten, die Sie seit dem Öffnen des Dialogfelds vorgenommenen haben, klicken Sie auf Abbrechen und bestätigen Sie, dass Sie die Änderungen verwerfen möchten.

Hinweis: Wenn Sie die Datenbeschriftung anstatt des daneben befindlichen Kontrollkästchens auswählen, werden Details zu der Beschriftung angezeigt, ohne dass sich der Status des Kontrollkästchens ändert. Diese Aktion ist nützlich, wenn Sie die Beschreibung der Beschriftung lesen oder Änderungen an der Nachricht vornehmen möchten, ohne den Status der Beschriftung für das Asset zu ändern.

Das konsolidierte Dialogfeld "Datenbeschriftungen" ist in Tableau Server nicht verfügbar.

Ausführliche Informationen zu den Beschriftungen in bestimmten Kategorien finden Sie in dem entsprechenden Thema:

- [Verwenden einer Zertifizierung, um Benutzern das Auffinden von vertrauenswürdigen Daten zu erleichtern](https://help.tableau.com/current/server-linux/de-de/datasource_certified.htm)
- [Festlegen einer Datenqualitätswarnung](https://help.tableau.com/current/server-linux/de-de/dm_dqw.htm#dm_dqw)
- [Sensitivitätskennzeichnungen](https://help.tableau.com/current/server-linux/de-de/dm_labels_sensitivity.htm)
- [Beschriftungen mit benutzerdefinierten Kategorien](https://help.tableau.com/current/server-linux/de-de/dm_labels_custom_categories.htm)

## Erforderliche Berechtigungen für die Interaktion mit Datenbeschriftungen auf Assets

Unten finden Sie die erforderlichen Berechtigungen zum Anzeigen, Hinzufügen, Aktualisieren und Löschen von Asset-Beschriftungen:

- Um eine Datenbeschriftung anzuzeigen, müssen Sie für das jeweilige Asset über die Berechtigung Lesen verfügen.
- Um eine andere Datenbeschriftung als eine Zertifizierungsbeschriftung hinzuzufügen, zu aktualisieren oder zu löschen, müssen Sie für das jeweilige Asset über die Berechtigung Schreiben verfügen.
- Um eine Zertifizierungsbeschriftung hinzuzufügen, zu aktualisieren oder zu löschen, müssen Sie Administrator oder ein Projektleiter oder Produkteigentümer des Projekts sein, in dem sich das Asset befindet.
- Um eine Zertifizierungsbeschriftung für ein externes Asset hinzuzufügen, zu aktualisieren oder zu löschen, das _nicht_ in einem Projekt ist, müssen Sie für das jeweilige Asset die Berechtigung zum Ändern von Berechtigungen besitzen.

## Vergleich von Datenbeschriftungen und Tags

Tableau Cloud und Tableau Server bieten eine weitere Möglichkeit der Asset-Klassifizierung: Tags. Datenbeschriftungen und Tags unterscheiden sich in wesentlichen Punkten:

<table class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><strong>Bereich</strong></td><td><strong>Datenbeschriftungen</strong></td><td><strong>Tags</strong></td></tr><tr><td>Struktur und Kontrolle</td><td>Administratoren haben Kontrolle über die Menge der Datenbeschriftungen</td><td>Keine administrative Kontrolle über die Menge der von Benutzern hinzugefügten Tags</td></tr><tr><td>Berechtigungen</td><td>Die Möglichkeit zum Hinzufügen/Aktualisieren/Entfernen von Datenbeschriftungen wird kontrolliert durch Asset-Berechtigungen</td><td>Explorers und Creators können alle Assets kennzeichnen, die sie ansehen können</td></tr><tr><td>Aussehen</td><td>Die Symbole der Datenbeschriftung sind leicht zu erkennen und nach Kategorie und Sichtbarkeitsstufe farblich gekennzeichnet</td><td>Tags werden weniger oft angezeigt als Datenbeschriftungen und haben keine Symbole.</td></tr><tr><td>Vererbung</td><td>Manche Datenbeschriftungen (z. B. Warnungen und Sensitivitätskennzeichnungen) werden auf nachgelagerten Assets angezeigt</td><td>Keine Vererbung</td></tr><tr><td>Suchen/Filtern</td><td>In manchen Asset-Listen können Zertifizierungs- und Qualitätswarnungen als Filter verwendet werden.</td><td>Suchergebnisse geben Assets mit passenden Tags zurück, und Tags können in manchen Asset-Listen als Filter verwendet werden.</td></tr><tr><td>Zugriff über API</td><td>Zugriff über die REST API und Metadaten-API ist möglich</td><td>Zugriff über die REST API und Metadaten-API ist möglich</td></tr><tr><td>Lizenzanforderungen</td><td>Erfordert eine <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span>-Lizenz (außer für die Zertifizierung veröffentlichter Datenquellen)</td><td>Keine Lizenzanforderungen</td></tr><tr><td>Verwendung</td><td>Strukturierte Kategorisierung wichtiger Informationen, die die Datennutzung durch Benutzer beeinflusst</td><td>Benutzerdefinierte Methode zur Kategorisierung von Assets</td></tr></tbody></table>

Weitere Informationen zu Tags finden Sie in der Hilfe zu Tableau Desktop und zur Webdokumenterstellung unter [Verwenden von Tags](https://help.tableau.com/current/pro/desktop/de-de/tags.htm).

## Andere Artikel in diesem Abschnitt