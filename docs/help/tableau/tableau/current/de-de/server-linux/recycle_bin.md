---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c673b8d012894146c9c207a9b82a9a82a8d7ff77c5a888194d5f78a027f52814
title: Papierkorb
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/recycle_bin.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/recycle_bin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bdeeb5eb33c8862ed0ac116a6b55764f5ef51cb9f110c6bbd741cd1363758c77
description: Restore previously deleted content from the Recycle Bin on your Tableau site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Papierkorb

Der Papierkorb ermöglicht es Site-Administratoren, Serveradministratoren und Autoren mit Explorer- (kann veröffentlichen) oder Creator-Site-Rolle, zuvor gelöschte Projekte, Arbeitsmappen, Datenquellen und Schemas wiederherzustellen.

Sie können auf den Papierkorb über die Startseite Ihrer Tableau-Site zugreifen. Erweitern Sie den Seitenbereich, und wählen Sie dann Papierkorb aus. Wenn der Papierkorb nicht angezeigt wird, muss die Funktion von Ihrem Administrator aktiviert werden.

## Welche Inhalte werden im Papierkorb gespeichert?

Wenn der Papierkorb aktiviert ist, werden Inhalte der folgenden Typen nach dem Löschen vorübergehend in den Papierkorb verschoben:

- Arbeitsmappen (einschließlich Revisionsverlauf, Ansichten, eingebetteter Anmeldeinformationen, eingebetteter Datenquellen und Extrakte)
- Datenquellen (einschließlich Extrakte und eingebetteter Anmeldeinformationen)
- Projekte (einschließlich enthaltener Arbeitsmappen und Datenquellen)
- Tableau Prep-Schemata (Hinweis: Tableau Prep-Schemaentwürfe werden weiterhin dauerhaft gelöscht und wandern nicht in den Papierkorb)

Beim Löschen und Wiederherstellen von Arbeitsmappen, Datenquellen und Projekten gehen jedoch einige Elemente des ursprünglichen Inhalts verloren, wie:

- Benutzerdefinierte Ansichten
- Abonnements
- Datenbenachrichtigungen
- Berechtigungen
- Aggregierte Statistiken zu dem gelöschten Element (Anzeige- und Verwendungszähler)
- Tags
- Favoriteninformationen (falls das Element als Favorit gekennzeichnet war)
- Kommentare
- Schema-Zeitpläne
- Extraktaktualisierungszeitpläne

> [!TIP]
> 
> **Tipp**: Wenn ein zu erwartender Inhalt nicht im Papierkorb angezeigt wird, vergewissern Sie sich, dass der richtige Inhaltstyp ausgewählt ist.

### Inhalte: Hinweise und Best Practices

- Inhalte unterstützter Inhaltstypen behalten, wenn gelöscht, ihre ursprünglichen Namen bei. Wenn das Projekt, in dem Sie etwas wiederherstellen möchten, bereits ein Element mit demselben Namen enthält, schlägt die Wiederherstellungsaktion fehl. Um dieses Problem zu beheben, stellen Sie den gelöschten Inhalt in einem anderen Projekt wieder her, benennen Sie den gerade wiederhergestellten Inhalt um, und verschieben Sie ihn anschließend an den gewünschten Speicherort.
- Im Papierkorb gespeicherte Arbeitsmappen und Datenquellen belegen weiterhin Speicherplatz auf einer Site. Wenn eine Arbeitsmappe oder Datenquelle einen Extrakt verwendet, wird die Größe dieses Extrakts weiterhin auf das Site-Kontingent angerechnet.
- Unterstützte Inhaltstypen ändern beim Löschen nicht ihren Eigentümer. Benutzer, die ursprünglich Eigentümer von Inhalten waren, gelten weiterhin als Eigentümer.
- Beim Wiederherstellen übernehmen wiederhergestellte Elemente die für den Container, in dem Sie die Wiederherstellung durchführen, festgelegten Standardberechtigungen. Beim Wiederherstellen kritischer Inhalte sollte der agierende Benutzer nachprüfen, dass Berechtigungen wie erforderlich festgelegt werden. Der Wiederherstellungsvorgang stellt nicht die ursprünglichen Inhaltsberechtigungen wieder her.
- Benutzer können von ihnen gelöschte Inhalte im Papierkorb sehen, auch wenn sie kein Administrator sind oder die Inhalte nicht besitzen.

### Projekte: Hinweise und Best Practices

Projekte können verschiedene Inhalte oder verschachtelte Projekte enthalten. Beachten Sie die folgenden Punkte zu Projekten, wenn der Papierkorb aktiviert ist.

**Hinweis**: Der Papierkorb respektiert die Hierarchie verschachtelter Projekte beim ursprünglichen Löschvorgang und beim Wiederherstellen von Inhalten. Sie können beispielsweise einen gesamten Projektzweig aus dem Stammprojekt löschen, um das Stammprojekt und alle verschachtelten Projekte in den Papierkorb zu verschieben, und Sie können einen gesamten Projektzweig aus dem Papierkorb wiederherstellen, wenn Sie das Stammprojekt wiederherstellen (und alle verschachtelten Projekte sich noch im Papierkorb befinden). Beim Löschen von Inhalten aus dem Papierkorb wird die Hierarchie jedoch nicht beachtet. Um alle Projekte eines ursprünglichen Projektzweigs aus dem Papierkorb zu löschen, müssen Sie jedes Projekt einzeln löschen.

**Beispielprojekt**: Ein Projekt A enthält zwei Arbeitsmappen (A und B), eine Datenquelle und ein Schema.

- Wird ein Projekt gelöscht und in den Papierkorb verschoben, werden alle Inhalte aus diesem Projekt, die mit dem Papierkorb kompatibel sind, einzeln gespeichert. Für das Projekt A werden Ihnen ein Projekt, die Arbeitsmappe A, die Arbeitsmappe B und eine Datenquelle im Papierkorb angezeigt. Inhalte anderen Typs, wie Schemas, werden sofort gelöscht und können nicht wiederhergestellt werden.
- Alle kompatiblen Inhalte eines Projekts können einzeln wiederhergestellt oder gelöscht werden. So können Sie beispielsweise die Arbeitsmappe A dauerhaft aus dem Projekt A löschen, sodass nur ein Projekt, die Arbeitsmappe B und die Datenquelle im Papierkorb verbleiben.
- Wenn Sie ein Projekt wiederherstellen, werden auch alle kompatiblen Inhalte wiederhergestellt, die zu diesem Zeitpunkt noch im Papierkorb gespeichert sind. Wenn Sie für das Projekt A die Arbeitsmappe A bereits gelöscht haben und dann das Projekt A wiederherstellen, wird das Projekt nur mit der Arbeitsmappe B und einer Datenquelle wiederhergestellt.
- Wenn Sie ein Projekt aus dem Papierkorb löschen, wird nur das Projekt gelöscht. Wenn Sie beispielsweise das Projekt A aus dem Papierkorb löschen, verbleiben die Arbeitsmappe B und die Datenquelle im Papierkorb, bis sie einzeln gelöscht oder wiederhergestellt werden oder bis die Aufbewahrungsfrist abgelaufen ist.

**Beispielprojekt**: Projekt A umfasst Arbeitsmappen A, Arbeitsmappe B, eine Datenquelle und ein verschachteltes Projekt B, das Arbeitsmappe C enthält.

- Wenn ein gelöschtes Projekt verschachtelte Projekte enthält, werden alle verschachtelten Projekte, die zu diesem Zeitpunkt noch im Papierkorb gespeichert sind, wiederhergestellt, wenn das Projekt der obersten Ebene wiederhergestellt wird. Wenn Sie beispielsweise das Stammprojekt A wiederherstellen, werden das auf der obersten Ebene befindliche Projekt A, die Arbeitsmappe B, eine Datenquelle, das Projekt B und die Arbeitsmappe C am ausgewählten Wiederherstellungsort wiederhergestellt..
- Verschachtelte Projekte im Papierkorb können unabhängig von ihrem auf der obersten Ebene befindlichen Projekt wiederhergestellt werden. Wenn ein verschachteltes Projekt unabhängig wiederhergestellt wird und anschließend das Projekt der obersten Ebene wiederhergestellt wird, wird das Projekt der obersten Ebene ohne Inhalte aus dem verschachtelten Projekt wiederhergestellt. Wenn Sie beispielsweise das Projekt B unabhängig wiederherstellen und später das Projekt A wiederherstellen, wird das Projekt A mit dem Projekt der obersten Ebene, der Arbeitsmappe B und der Datenquelle wiederhergestellt. Das wiederhergestellte Projekt B ist nicht mehr in Projekt A verschachtelt.

**Beispielprojekt**: Projekt 1 (P1) ist ein Projektzweig, der 4 verschachtelte Projekte enthält (P2-P3-P4-P5).

**Szenario**: Sie löschen zunächst P1 und senden den gesamten Zweig (das Stammprojekt P1 und die verschachtelten Projekte P2-P3-P4-P5) in den Papierkorb.

- Im Papierkorb können Sie jedes einzelne Projekt aus der ursprünglichen Hierarchie (P1-P2-P3-P4-P5) löschen.
- Durch das Löschen verschachtelter Projekte im Papierkorb wird die ursprüngliche Projekthierarchie zerstört.
    
    - Wenn Sie P3 löschen, verbleiben P1, P2, P4 und P5 im Papierkorb, allerdings ist P4 nicht mehr mit P2 verbunden. Der ursprüngliche einzelne Projektzweig ist jetzt in zwei Zweige unterteilt: P1-P2 und P4-P5.
    - Wenn Sie nach dem Löschen von P3 P1 wiederherstellen, wird durch die Wiederherstellungsaktion auch P2 wiederhergestellt, P4 und P5 verbleiben jedoch im Papierkorb.
    - Wenn P3 gelöscht ist und Sie P4 wiederherstellen, wird bei der Wiederherstellungsaktion auch P5 wiederhergestellt, da P4 nun als Stamm für P5 gilt..
    - Sie können jedes der ursprünglich verschachtelten Projekte einzeln wiederherstellen.
- Sie können keine ganze Projekthierarchie aus dem Papierkorb entfernen. Sie müssen jedes Projekt einzeln löschen.

## Wiederherstellen von Inhalten aus dem Papierkorb

Sie können Inhalte aus dem Papierkorb innerhalb der vom Administrator konfigurierten Aufbewahrungsfrist in einem Projekt wiederherstellen.

1. Erweitern Sie auf der Startseite den Seitenbereich, und wählen Sie dann Papierkorb aus.
2. Als Inhaltstyp wählen Sie Arbeitsmappen, Projekte, Datenquellen oder Schemata aus.
3. Wählen Sie für den Inhalt, den Sie wiederherstellen möchten, das Menü Weitere Aktionen aus, und klicken Sie dann auf Wiederherstellen.
4. Wählen Sie als Wiederherstellungsort ein Projekt aus.
5. Wählen Sie Wiederherstellen aus.

## Löschen von Inhalten aus dem Papierkorb

Sie können Inhalte aus dem Papierkorb vor Ablauf der vom Administrator konfigurierten Aufbewahrungsfrist dauerhaft löschen. _Diese Aktion kann nicht rückgängig gemacht werden._

1. Erweitern Sie auf der Startseite den Seitenbereich, und wählen Sie dann Papierkorb aus.
2. Als Inhaltstyp wählen Sie Arbeitsmappen, Projekte, Datenquellen oder Schemata aus.
3. Wählen Sie für den Inhalt, den Sie dauerhaft löschen möchten, das Menü Weitere Aktionen aus, und klicken Sie dann auf Löschen.
4. Wählen Sie Löschen aus.

## Aktivieren des Papierkorbs

Site- oder Serveradministratoren können den Papierkorb für eine Tableau-Site in den „Site-Einstellungen“ aktivieren. Ausführliche Informationen finden Sie in der [Referenz für Site-Einstellungen](https://help.tableau.com/current/server-linux/de-de/sites_add.htm).

1. In Umgebungen mit mehreren Sites wählen Sie die Site aus, und navigieren Sie zu „Einstellungen“.
2. Scrollen Sie auf der Registerkarte „Allgemein“ zum Abschnitt „Papierkorb“.
3. Aktivieren Sie das Kontrollkästchen für Den Papierkorb für diese Site zulassen.
4. Wählen Sie die Anzahl der Tage aus, die der Inhalt im Papierkorb aufbewahrt werden soll. Sie können zwischen 1, 7 oder 30 Tagen wählen.
    
    > [!IMPORTANT]
    > 
    > **Wichtig**: Nach Ablauf der ausgewählten Anzahl von Tagen werden Inhalte endgültig gelöscht.
5. Wählen Sie Speichern aus.

## Deaktivieren des Papierkorbs

> [!WARNING]
> 
> **Warnung**: Wenn ein Administrator den Papierkorb deaktiviert, werden alle im Papierkorb gespeicherten Inhalte dauerhaft gelöscht.

Site- oder Serveradministratoren können den Papierkorb für eine Tableau-Site in den „Site-Einstellungen“ deaktivieren. Ausführliche Informationen finden Sie in der [Referenz für Site-Einstellungen](https://help.tableau.com/current/server-linux/de-de/sites_add.htm).

1. In Umgebungen mit mehreren Sites wählen Sie die Site aus, und navigieren Sie zu „Einstellungen“.
2. Scrollen Sie auf der Registerkarte „Allgemein“ zum Abschnitt „Papierkorb“.
3. Deaktivieren Sie das Kontrollkästchen für Den Papierkorb für diese Site zulassen.
4. Wählen Sie Speichern aus.

## Kontaktieren des Administrators

Der Papierkorb kann nur von einem Tableau-Site-Administrator oder -Serveradministrator aktiviert und konfiguriert werden. Um die Kontaktinformationen Ihres Administrators anzuzeigen, klicken Sie auf der Startseite auf das Symbol Hilfemenü anzeigen, und wählen Sie dann Tableau-Administrator kontaktieren aus.