---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7077b1a405e1e6aadaff65e2ac1bfcd523fd1d3da3b4822c5f150a68426c7623
title: Verwalten von „Erkenntnisse für Admins“
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/adminview_insights_manage.md
canonical_url: https://help.tableau.com/current/online/de-de/adminview_insights_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b97a8da95563df8ad0f54311818c663af307a03f7fd3f60b37f47b544969731
description: Manage the Admin Insights project, including access, data freshness, and updates to the Starter workbook.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten von „Erkenntnisse für Admins“

„Erkenntnisse für Admins“ ist ein ausschließlich in Tableau Cloud verfügbares Projekt, das bereits mit sorgfältig kuratierten Datenquellen und einer vorgefertigten Arbeitsmappe der Daten Ihrer Site gefüllt ist. Mithilfe der Ressourcen, die Ihnen über das „Erkenntnisse für Admins“-Projekt zur Verfügung stehen, können Sie benutzerdefinierte Ansichten erstellen, um häufige Fragen zu beantworten, die Sie möglicherweise zu Ihrer Site haben:

## „Erkenntnisse für Admins“ versus Admin-Ansichten

Das Projekt „Erkenntnisse für Admins“ und die vordefinierten Admin-Ansichten (auf die Sie über die Statusseite von Tableau Cloud zugreifen können) sind beide wertvolle Tools zur Überwachung der Integrität und Aktivität Ihrer Tableau Cloud-Site. Ein Werkzeug ersetzt nicht das andere.

Um festzustellen, welches Werkzeug verwendet werden soll, bedenken Sie Folgendes:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Erkenntnisse für Admins</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Admin-Ansichten</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Site-Traffic, Adoption und Reichweite</li><li>Benutzerrollen und Anmeldeaktivität</li><li>Veröffentlichungsbezogene Aktivitäten</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>Allgemeine Site-Aktivitäten, Site-Leistung und Festplattennutzung</li><li>Leistung extrahieren</li><li>Tableau Bridge-Traffic und extraktbezogene Aktivitäten</li><li>Problembehebung</li></ul></td></tr></tbody></table>

## Inhalt des Projekts „Erkenntnisse für Admins“

Das Projekt „Erkenntnisse für Admins“ umfasst Folgendes:

- **"Erkenntnisse für Admins"-Datenquellen**: "TS-Ereignisse", "TS-Benutzer", "Gruppen", "Site-Inhalte", "Ladezeiten von Visualisierungen", "Auftragsleistung", "Abonnements", "Berechtigungen" und "Token". Sie können diese Datenquellen als Basis für die Erstellung neuer Datenquellen verwenden, wenn Sie die Daten mit benutzerdefinierten Berechnungen oder sonstigen Daten aus Ihrem Unternehmen anreichern müssen. Weitere Informationen zu den Datenquellen finden Sie unter [Verwenden von „Erkenntnisse für Admins“ für das Erstellen benutzerdefinierter Ansichten](https://help.tableau.com/current/online/de-de/adminview_insights.htm#datasources).
- **"Erkenntnisse für Admins"-Starter** – eine vorgefertigte Arbeitsmappe, die auf den "Erkenntnisse für Admins"-Datenquellen basierende Dashboards enthält. Diese Dashboards sind als Vorlagen ausgelegt, auf deren Basis weitere Dashboards und Ansichten erstellt werden können, die tiefer gehen und Fragen beantworten können, die sich speziell auf Ihre Site-Bereitstellung oder Organisation beziehen. Weitere Informationen zu den Dashboards finden Sie unter [Erkunden Sie die vorkonfigurierte Arbeitsmappe](https://help.tableau.com/current/online/de-de/adminview_insights.htm#dashboards).
- **Tableau-Systemkonto** – Datenquellen im Projekt „Erkenntnisse für Admins“ werden vom Tableau-Systemkonto aktualisiert. Während Ereignisse, die von diesem Konto ausgeführt werden, in den Datenquellen nicht sichtbar sind, wird das Tableau-Systemkonto standardmäßig als Besitzer von "Erkenntnisse für Admins"-Inhalten aufgeführt. Dieses Konto existiert, um "Erkenntnisse für Admins"-Daten für Ihr "Erkenntnisse für Admins"-Projekt bereitzustellen.

**Hinweis:** Das Projekt „Erkenntnisse für Admins“ sollte nicht von seinem Standardspeicherort auf der Seite „Erkunden“ verschoben werden. Würde dieses Projekt verschoben werden, würden keine Datenquellenaktualisierungen aus Tableau mehr erfolgen. Sollten Sie das Projekt verschoben haben, sichern Sie alle Änderungen oder Inhalte, die Sie veröffentlicht haben, und löschen Sie das Projekt „Erkenntnisse für Admins“, damit die korrekte Funktionsweise wiederhergestellt werden kann. Am nächsten Tag wird ein neues Projekt „Erkenntnisse für Admins“ erstellt.

### Informationen zur Aktualität der Daten

Die "Erkenntnisse für Admins"-Datenquellen enthalten standardmäßig Site-Daten für bis zu 90 Tage oder 365 Tage mit Advanced Management. Weitere Informationen finden Sie unter [Über Tableau Advanced Management in Tableau Cloud](https://help.tableau.com/current/online/de-de/itm_intro.htm). Die Datenquellen können täglich oder wöchentlich aktualisiert werden. Um die Aktualisierungshäufigkeit für "Erkenntnisse für Admins"-Datenquellen festzulegen, gehen Sie zu Einstellungen und führen Sie auf der Registerkarte Allgemein einen Bildlauf zu **Erkenntnisse für Admins – Aktualisierungshäufigkeit** durch.

Da der „Erkenntnisse für Admins“-Starter auf diesen Datenquellen basiert, werden in Dashboards in der Arbeitsmappe immer aktuelle Informationen angezeigt. Tableau aktualisiert regelmäßig die Arbeitsmappe selbst. Für weitere Informationen siehe [Updates für den "Erkenntnisse für Admins"-Starter erhalten](#updates) später auf dieser Themenseite.

## Freigeben des Zugriffs auf "Erkenntnisse für Admins"

Der Inhalt der „Erkenntnisse für Admins“ ist zunächst nur für Site-Administratoren sichtbar. Erwägen Sie, den Zugriff auf andere Site-Benutzer in Ihrer Organisation zu erweitern, damit diese ihre Inhalte erstellen, kuratieren und Einblicke gewinnen können, die für ihre Anforderungen und Workflows von Nutzen sind und ihnen letztendlich dabei helfen, ihre Inhalte effektiver zu verwalten. Für weitere Informationen über die Erweiterung von Projektberechtigungen auf Benutzer ohne Administratorrechte, siehe [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm#projectpermissions).

## Verschieben oder Umbenennen von "Erkenntnisse für Admins"-Starter

Tableau empfiehlt dringend, die vordefinierte Arbeitsmappe, "Erkenntnisse für Admins"-Starter, in ein anderes Projekt zu verschieben oder die Arbeitsmappe umzubenennen. Auf diese Weise wird sichergestellt, dass Ihre Änderungen erhalten bleiben und nicht durch regelmäßige Updates überschrieben werden, die Tableau in der vordefinierten Arbeitsmappe vornimmt.

Weitere Informationen finden Sie nachfolgend unter [Updates für den "Erkenntnisse für Admins"-Starter erhalten](#updates).

### Updates für den "Erkenntnisse für Admins"-Starter erhalten

Tableau führt regelmäßig Updates für den "Erkenntnisse für Admins"-Starter durch. Die Updates werden automatisch auf die Arbeitsmappe "Erkenntnisse für Admins"-Starter im Projekt "Erkenntnisse für Admins" angewendet. Die Updates werden in der Arbeitsmappe "Versionshinweise" zusammengefasst, die auch im "Erkenntnisse für Admins"-Projekt verfügbar ist. Updates können neue Felder oder Feldbeschreibungen, neue Ansichten, Aktualisierungen bestehender Ansichten und mehr umfassen.

Um sicherzustellen, dass Sie die neuesten Updates für den "Erkenntnisse für Admins"-Starter erhalten und keine der Änderungen, die Sie an der Arbeitsmappe vornehmen, überschrieben werden, führen Sie die nachfolgend beschriebenen Schritte aus.

**Schritt 1: Vorbereitung auf Updates**

Um die Änderungen, die Sie an Ihrer Arbeitsmappe vornehmen, zu erhalten und zu verhindern, dass diese Änderungen durch Tableau überschrieben werden, empfiehlt Tableau, eine der folgenden Aufgaben auszuführen:

- Verschieben der Arbeitsmappe in ein anderes Projekt
- Umbenennen der Arbeitsmappe

Um sowohl Ihre Änderungen als auch die neuesten Verbesserungen an der Arbeitsmappe von Tableau beizubehalten, müssen Sie eine der oben genannten Aufgaben nach jeder Aktualisierung von Tableau wiederholen.

**Schritt 2: Nach Updates suchen**

Als Teil des Updateprozesses erstellt Tableau den "Erkenntnisse für Admins"-Starter neu und fügt ihn dann zu Ihrem "Erkenntnisse für Admins"-Projekt hinzu.

Wenn Sie die Arbeitsmappe verschoben oder umbenannt haben, wird Ihrem "Erkenntnisse für Admins"-Projekt eine _neue_ namens "Erkenntnisse für Admins Starter" hinzugefügt. Sie können die neue Arbeitsmappe anhand ihres Änderungsdatums oder ihres Veröffentlichungsdatums in der Änderungshistorie überprüfen.

**Schritt 3: Verwenden Sie den Revisionsverlauf, um Änderungen rückgängig zu machen (optional)**

Wenn Sie die Arbeitsmappe nicht verschieben oder umbenennen konnten, bevor Tableau den "Erkenntnisse für Admins"-Starter ersetzt hat, oder wenn Sie sich nicht für das Update interessieren, können Sie die Änderungen mithilfe des Revisionsverlaufs rückgängig machen. Für weitere Informationen zum Revisionsverlauf, siehe [Arbeiten mit Inhaltsrevisionen](https://help.tableau.com/current/pro/desktop/de-de/qs_revision_history.htm) in der Tableau-Benutzerhilfe.

**Schritt 4: Nehmen Sie Ihre Änderungen manuell vor oder verschieben Sie sie auf den neuesten "Erkenntnisse für Admins"-Starter**

Um sicherzustellen, dass Ihre Änderungen in derselben Arbeitsmappe wie die von Tableau vorgenommenen Änderungen enthalten sind, müssen Sie die folgende Vorgehensweise befolgen.

1. In der neuesten Version der Arbeitsmappe "Erkenntnisse für Admins"-Starter können Sie eine oder beide der folgenden Aktionen durchführen:
    
    - Nehmen Sie die Änderungen, die Sie in Ihrer Version der Arbeitsmappe vorgenommen haben, manuell an der neuesten Version der Arbeitsmappe vor.
    - Exportieren Sie das Blatt aus Ihrer Version der Arbeitsmappe und speichern Sie es in der neuesten Version der Arbeitsmappe. Für weitere Informationen zum Exportieren von Blättern, siehe [Export und Import von Blättern zwischen Arbeitsmappen](https://help.tableau.com/current/pro/desktop/de-de/copy_b_wkbks.htm#export-and-import-sheets-between-workbooks) in der Tableau-Benutzerhilfe.
2. Verschieben oder benennen Sie die neueste Arbeitsmappe erneut, damit alle neuen Updates, die Tableau für den "Erkenntnisse für Admins"-Starter vornimmt, Ihre Änderungen nicht überschreiben.

## Tipps für die Verwaltung von "Erkenntnisse für Admins"

Das Projekt "Erkenntnisse für Admins" funktioniert wie jedes andere Projekt Ihrer Site. Dennoch empfiehlt Tableau bei der Verwaltung des Projekts Folgendes:

- **Verschieben Sie den "Erkenntnisse für Admins"-Starter an einen anderen Ort.** Wenn Sie planen, Updates für den "Erkenntnisse für Admins"-Starter durchzuführen, empfiehlt Tableau, dass Sie entweder 1) die Arbeitsmappe in ein anderes Projekt verschieben oder 2) die Arbeitsmappe umbenennen. Wenn Sie eine dieser Aufgaben ausführen, wird sichergestellt, dass Ihre Änderungen erhalten bleiben und nicht durch regelmäßige Updates überschrieben werden, die Tableau automatisch in der Arbeitsmappe vornimmt. Weitere Informationen finden Sie unter [Updates für den "Erkenntnisse für Admins"-Starter erhalten](#updates).
- **Gehen Sie mit Bedacht vor, wenn Sie Datenquellen verschieben.** Wenn Sie eine beliebige Datenquelle von "Erkenntnisse für Admins" aus dem "Erkenntnisse für Admins"-Projekt verschieben, kann Tableau diese nicht mehr aktualisieren. Die Datenquellen werden ebenfalls regelmäßig von Tableau aktualisiert. Um sicherzustellen, dass die Datenquellen aktualisiert werden und Ihre Änderungen erhalten bleiben, belassen Sie die Datenquellen "TS-Ereignisse", "TS-Benutzer", "Gruppen", "Site-Inhalte", "Ladezeiten von Visualisierungen", "Auftragsleistung", "Abonnements", "Berechtigungen" und "Token" in dem Projekt "Erkenntnisse für Admins".
- **Erlauben Sie anderen Benutzern, einschließlich Benutzern, die keine Site-Administratoren sind, den Zugriff auf sowie die Erstellung von Projektinhalten.** Erlauben Sie beispielsweise einem Benutzer die Erstellung neuer Ansichten auf Basis der Datenquellen "TS-Ereignisse", "TS-Benutzer", "Gruppen", "Site-Inhalte", "Ladezeiten von Visualisierungen", "Auftragsleistung", "Abonnements", "Berechtigungen" und "Token". Weitere Informationen finden Sie unter [Berechtigungen festlegen](https://help.tableau.com/current/online/de-de/permissions.htm#setpermissions).