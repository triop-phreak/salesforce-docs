---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 317f04f6b682e6fa81e123daeda16cd2e954a63278a0a89b6c5c8fff72ff2c22
title: Verwalten von Berechtigungen für externe Assets
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/dm_perms_assets.md
canonical_url: https://help.tableau.com/current/online/de-de/dm_perms_assets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de87c00c17bbb8339d0fb0a8ee69e46cdabecedb21c4d7dd3e59b3bd54fdfb4c
description: Manage permissions for external assets indexed by Tableau Catalog.
products:
  - Tableau Server
  - Tableau Cloud
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten von Berechtigungen für externe Assets

Tableau Cloud und Tableau Server bieten einen Bereich für den Zugriff auf veröffentlichte Inhalte und deren Verwaltung.Wenn Tableau Cloud oder Tableau Server mit Datenmanagement lizenziert ist, haben Sie Zugriff auf Tableau Catalog.Tableau Catalog fügt Ihrer Website einen zusätzlichen Bereich und eine Reihe von Funktionen hinzu, um Metadaten und die Verzweigung der externen Assets zu verfolgen und zu verwalten, die von den auf Ihrer Website veröffentlichten Inhalten verwendet werden.

## Tableau Catalog indiziert Inhalte und Assets

Catalog erkennt, verfolgt und speichert Metadaten von den Inhalten, die Sie in Tableau Cloud oder Tableau Server veröffentlichen.

Catalog indiziert Metadaten für die folgenden:

- **Tableau-Inhalte:** Arbeitsmappen, Datenquellen, Schemas, Projekte, Metriken, virtuelle Verbindungen, virtuelle Verbindungstabellen, Benutzer und Sites.(Das alte Metrikfeature wurde im Februar 2024 für Tableau Cloud und in Tableau Server in der Version 2024.2 eingestellt. Weitere Informationen finden Sie unter [Erstellen von Metriken und Fehlerbehebung bei Metriken (veraltet)](https://help.tableau.com/current/online/de-de/metrics_create.htm).)
- **Externe Assets:** Datenbanken (einschließlich Datendateien) und Tabellen (einschließlich tabellenähnlicher Objekte), die mit Tableau-Inhalten verknüpft sind.
    
    Catalog klassifiziert die Metadaten von externen Assets, die von außerhalb der Tableau-Umgebung stammen.Externe Assets können in vielen verschiedenen Formaten gespeichert werden, z. B. als Datenbankserver oder als lokale JSON-Datei.
    
    Catalog verfolgt nur die Metadaten der externen Daten und nicht die zugrunde liegenden Daten in irgendeiner Form (roh oder aggregiert).

Catalog-Metadaten umfassen Folgendes: 

- **Verzweigungsinformationen** oder die Beziehung zwischen Elementen.Beispielsweise hat die Tabelle "Sales" eine Relationship sowohl mit der Datenquelle "Superstore" als auch mit der Arbeitsmappe "Superstore Sample".
- **Schema-Informationen**.Einige Beispiele dafür sind:
    - Tabellennamen, Spaltennamen und Spaltentypen.Beispielsweise enthält Tabelle A die Spalten A, B und C mit den Typen INT, VARCHAR und VARCHAR.
    - Datenbankname und Serverstandort.Beispielsweise ist Database\_1 eine SQL Serverdatenbank unter http://example.net.
    - Name der Datenquelle sowie Name und Typ der Felder, die die Datenquelle enthält.Die Superstore-Datenquelle hat beispielsweise die Felder AA, BB und CC.Das Feld CC ist ein berechnetes Feld, das sich sowohl auf das Feld AA als auch auf das Feld BB bezieht.
- **Vom Benutzer kuratierte**, hinzugefügte oder verwaltete Informationen.Zum Beispiel Artikelbeschreibungen, Zertifizierungen, Benutzerkontakte, Datenqualitätswarnungen und mehr.

### Wie funktioniert Tableau Catalog?

Tableau Catalog indiziert alle Inhalte, die in Tableau Cloud oder Tableau Server veröffentlicht werden, um Verzweigungs- und Schemametadaten zu verfolgen.Die Metadaten können beispielsweise aus Arbeitsmappen, gepackten Arbeitsmappen, Datenquellen und dem Tableau Server- oder Tableau Cloud-Repository stammen.

Im Rahmen des Indizierungsprozesses werden auch Verzweigungs- und Schemametadaten zu externen Assets (Datenbanken, Tabellen und andere Objekte) indiziert, die vom veröffentlichten Inhalt verwendet werden.

Nachdem Catalog Asset-Metadaten indiziert hat, können Sie über Tableau Cloud oder Tableau Server auf diese Metadaten zugreifen.Indizierte Metadaten können auch über die Tableau Metadaten-API und die Tableau-REST API abgerufen werden.Weitere Informationen zur Metadaten-API und zu den Metadaten-Methoden der REST API finden Sie unter [Tableau Metadaten-API](https://help.tableau.com/current/api/metadata_api/de-de/index.html) und [Metadaten-Methoden in der Tableau-REST API](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_metadata.htm).

**Hinweis:** Tableau Cloud erfordert Datenmanagement, um auf die Tableau Metadaten-API zuzugreifen, aber Tableau Server braucht das nicht.Diese Anforderung gilt seit Tableau Cloud Oktober 2026.Wenn Sie die Metadaten-API zu diesem Zeitpunkt ohne Datenmanagement verwendet haben, können Sie dies bis Juni 2027 weiterhin tun.

## Berechtigungen für Metadaten

Berechtigungen steuern, wer externe Assets sehen und verwalten darf und welche Metadaten über Verzweigung angezeigt werden.

### Zugriff auf Metadaten

Die Berechtigungen für den Zugriff auf Metadaten über Catalog (oder die Metadaten-API) funktionieren ähnlich wie Berechtigungen für den Zugriff auf Inhalte über Tableau Cloud oder Tableau Server. Es gibt dabei jedoch einige zusätzliche Aspekte für vertrauliche Daten zu beachten, die durch Verzweigung und durch die Funktionen, die für externe Assets gewährt werden, offengelegt werden können.

#### Berechtigungen für Tableau-Inhalte

Catalog folgt den Funktionen zum Anzeigen und Verwalten, die bereits für vorhandene Tableau-Inhalte verwendet werden, um die Metadaten zu steuern, die Sie in Tableau-Inhalten anzeigen und verwalten können.Allgemeinere Informationen zu diesen Funktionen finden Sie unter [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm#permissioncapabilities).

#### Berechtigungen für externe Assets mittels _abgeleiteter Berechtigungen_

Wenn Tableau Cloud oder Tableau Server mit Datenmanagement lizenziert ist, verwendet Catalog standardmäßig _abgeleitete Berechtigungen_, um Ihnen automatisch Funktionen für externe Assets zu gewähren.Abgeleitete Berechtigungen sind Berechtigungen für externe Assets, die von den Tableau-Inhalten abgeleitet sind, mit denen sie verknüpft sind.

Die Funktion Anzeigen:

- Wenn Sie der Eigentümer einer Arbeitsmappe, einer Datenquelle oder eines Schemas sind, können Sie die _direkt_ von dieser Arbeitsmappe, Datenquelle oder diesem Schema verwendeten Datenbank- und Tabellenmetadaten einsehen.Siehe [Zusätzliche Hinweise zu Verzweigungen](#addnotes).
- Wenn Sie ein Projekteigentümer oder Projektleiter sind, können Sie alle Datenbank- und Tabellenmetadaten anzeigen, die vom in Ihrem Projekt veröffentlichten Inhalt verwendet werden.
- Eingebettete Dateien verwenden die Berechtigungen des Quellinhalts (z. B. der Arbeitsmappe, der Datenquelle oder des Schemas) anstatt der abgeleiteten Berechtigungen des externen Assets (der Datenbank oder Tabelle).Wenn Sie beispielsweise eine Arbeitsmappe mit einer eingebetteten Datei anzeigen können, können Sie die eingebettete Datei und deren Metadaten sehen, die von dieser Arbeitsmappe verwendet werden.

Die Funktionen Überschreiben und Berechtigungen festlegen:

- Wenn Sie der Besitzer eines Schemas sind, können Sie Berechtigungen für die Datenbank- und Tabellenmetadaten bearbeiten und verwalten, die von der Schemaausgabe verwendet werden.

**Hinweis:** Im Falle von Schemas gelten die oben aufgeführten Funktionen nur, nachdem das Schema mindestens einmal unter seinem aktuellen Besitzer erfolgreich ausgeführt wurde.

**Berechtigungen prüfen**

Als Administrator oder als jemand, dem die Möglichkeit gegeben wurde, Berechtigungen für ein Asset festzulegen, können Sie überprüfen, wer abgeleitete Berechtigungen hat, indem Sie die folgenden Schritte ausführen.

1. Melden Sie sich in Tableau Cloud oder Tableau Server an.
2. Klicken Sie im linken Navigationsbereich auf Externe Assets.
3. Wählen Sie im Dropdown-Menü Datenbanken und Dateien oder Tabellen und Objekte aus.  
    **Hinweis:** Lokale Dateien, wie.json- oder .csv-Dateien, werden als externe Assets unter Datenbankenzusammengefasst.
4. Aktivieren Sie das Kontrollkästchen neben der Datenbank oder Tabelle, deren Berechtigungen Sie ändern möchten, und wählen Sie dann Aktionen > Berechtigungen.
5. Klicken Sie im Dialogfeld "Berechtigungen" auf Gruppen-/Benutzerregel hinzufügen, und geben Sie im Suchfeld die gewünschte Gruppe oder den gewünschten Benutzer ein.
6. Validieren Sie die Berechtigungen. Klicken Sie dazu in den Berechtigungsregeln auf einen Gruppen- oder Benutzernamen, um unten die geltenden Berechtigungen anzuzeigen.
    
    ![Dialogfeld "Berechtigungen" mit den effektiven Berechtigungen eines Benutzers](/tableau/current/de-de/online/de-de/Img/dm_perms_derived.png)

**Reihenfolge für abgeleitete Berechtigungen für externe Assets**

Wenn abgeleitete Berechtigungen für Ihre Tableau Cloud-Site oder Tableau Server konfiguriert sind, hängt das Ausmaß von Zugriff, den jeder einzelne Benutzer auf externe Assets hat, von dem zugehörigen Tableau-Inhalt und der Rangfolge der Regeln ab, die Tableau für seine Inhalte verwendet.

Tableau folgt den folgenden Regeln und fährt mit der nächsten Regel nur fort, wenn die aktuelle Regel als "abgelehnt" bewertet wirdWenn eine Regel mit "zulässig" bewertet wird, ist die Funktion zulässig, und Tableau beendet die Bewertung.Diese Regelliste basiert auf den [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm#EvaluatePermRules).

Für die Funktion Ansicht:

1. Admin-Rolle
2. Lizenzen
3. Projektleiter (Tableau-Inhalt)
4. Projekteigentümer (Tableau-Inhalt)
5. Inhaltseigentümer (Tableau-Inhalt)
6. _Abgeleitete Berechtigungen_ (gilt nur für externe Assets und die Funktion "Ansicht")
    1. Admin-Rolle
    2. Lizenzen
    3. Projektleiter (externe Assets)
    4. Projekteeigentümer (externe Assets)
    5. Inhaltseigentümer (externe Assets)
7. Explizite Berechtigungen

Für die Funktionen Überschreiben und Berechtigungen festlegen: 

1. Admin-Rolle
2. Lizenzen
3. Projektleiter (Tableau-Inhalt)
4. Projekteigentümer (Tableau-Inhalt)
5. Inhaltseigentümer (Tableau-Inhalt)
6. Explizite Berechtigungen (Tableau-Inhalt)
7. _Abgeleitete Berechtigungen_ (gilt nur für externe Assets und die Funktionen "Überschreiben" und "Berechtigungen für Schemaausgaben festlegen")
    1. Admin-Rolle
    2. Lizenzen
    3. Projektleiter (externe Assets)
    4. Projekteeigentümer (externe Assets)
    5. Inhaltseigentümer (externe Assets)

**Abgeleitete Berechtigungen deaktivieren**

Als Administrator können Sie die Standardeinstellung für abgeleitete Berechtigungen für eine Site deaktivieren, um explizite Berechtigungen für Datenbanken und Tabellen manuell zu erteilen.

1. Melden Sie sich in Tableau Cloud oder Tableau Server als Administrator an.
2. Klicken Sie im linken Navigationsbereich auf Einstellungen.
3. Deaktivieren Sie auf der Registerkarte Allgemein unter Automatischer Zugriff auf Metadaten über Datenbanken und Tabellen das Kontrollkästchen Automatisch autorisierten Benutzern Zugriff auf Metadaten über Datenbanken und Tabellen gewähren.
    
    **Hinweis:** Datenqualitätswarnungen in Datenbanken und Tabellen, die trotz abgeleiteter Berechtigungen für Benutzer sichtbar sind, bleiben für diese Benutzer sichtbar, auch wenn das Kontrollkästchen nicht aktiviert ist.

### Berechtigungen für einzelne externe Assets festlegen

Um zusätzlichen Benutzern Berechtigungen zum Anzeigen, Bearbeiten und Verwalten externer Assets zu erteilen, kann ein Tableau Server- oder Site-Administrator diese Funktionen für Benutzer oder Gruppen explizit für einzelne Datenbanken oder Tabellen erteilen.

Ab Tableau Server 2022.3 und Tableau Cloud September 2022 können Sie externe Assets in Projekten organisieren.Die Vererbung von Berechtigungen für externe Assets funktioniert auf die gleiche Weise wir bei Tableau-Inhalten (wie im Thema [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm#permissionfundamentals) beschrieben), was die Verwaltung von Berechtigungen vereinfachen kann.

**Zusammenfassung der Berechtigungsfunktionen**

Die folgende Tabelle zeigt die Funktionen, die Sie für externe Assets festlegen können:

<table class="table--plain"><colgroup><col style="width: 25%;"><col><col style="width: 25%;"></colgroup><tbody><tr><th>Funktionalität</th><th>Beschreibung</th><th>Vorlage</th></tr><tr><td><p><img src="https://help.tableau.com/current/online/de-de/Img/perms_view_icon.png" alt="Ansichtensymbol.">Anzeigen<br></p></td><td><p>Siehe das Datenbank- oder Tabellen-Asset.</p></td><td>Anzeigen</td></tr><tr><td><p><img src="https://help.tableau.com/current/online/de-de/Img/perms_save_icon.png" alt="Symbol „Speichern“.">Überschreiben</p></td><td><p>Hinzufügen oder Bearbeiten von Datenqualitätswarnungen und Beschreibungen des Datenbank- oder Tabellenassets.Vor Version 2020.1 wurde die Funktion "Überschreiben" als "Speichern" bezeichnet.</p></td><td>Veröffentlichen</td></tr><tr><td><p><img src="https://help.tableau.com/current/online/de-de/Img/perms_move_icon.png" alt="Symbol „Verschieben“.">Verschieben</p></td><td>Verschiebt das Datenbank- oder Tabellen-Asset.</td><td>Verwalten</td></tr><tr><td><p><img src="https://help.tableau.com/current/online/de-de/Img/perms_setperms_icon.png" alt="Symbol „Berechtigungen festlegen“.">Berechtigungen festlegen</p></td><td><p>Erteilen oder verweigern Sie Berechtigungen für das Datenbank- oder Tabellenasset.</p></td><td>Verwalten</td></tr></tbody></table>

**Setzen von Berechtigungen für eine Datenbank oder Tabelle**

Um Berechtigungen für Datenbanken oder Tabellen festzulegen, gehen Sie wie folgt vor.

1. Melden Sie sich in Tableau Cloud oder Tableau Server als Administrator oder als ein Benutzer an, der über die Funktion "Berechtigungen festlegen" verfügt.
2. Suchen Sie die Datenbank oder Tabelle.Wenn Sie den aktuellen Speicherort der Datenbank bzw. Tabelle kennen, können Sie dies über Erkunden durchführen (ab Tableau Server 2022.3 und Tableau Cloud September 2022). Andernfalls verwenden Sie Externe Assets, um eine Liste sämtlicher Datenbanken, Tabellen und Dateien anzuzeigen.
    
    - Durchsuchen – Klicken Sie im linken Navigationsbereich auf Durchsuchen und suchen Sie das Projekt, in dem sich die Datenbank oder Tabelle befindet.
    - Externe Assets – Klicken Sie im linken Navigationsbereich auf Externe Assets.Wählen Sie im Dropdown-Menü den Eintrag Datenbanken und Dateien oder Tabellen und Objekte aus (Hinweis: Lokale Dateien, wie JSON- oder CSV-Dateien, werden als externe Assets unter "Datenbanken" gruppiert).
3. Aktivieren Sie das Kontrollkästchen neben der Datenbank oder Tabelle, deren Berechtigungen Sie ändern möchten, und wählen Sie dann Aktionen > Berechtigungen.
4. Klicken Sie im Dialogfeld "Berechtigungen" auf Gruppen-/Benutzerregel hinzufügen, und geben Sie im Suchfeld die gewünschte Gruppe oder den gewünschten Benutzer ein.
5. Wählen Sie eine Berechtigungsrollenvorlage aus, um einen ersten Funktionssatz für die Gruppe oder den Benutzer anzuwenden, und klicken Sie dann auf Speichern.Verfügbare Vorlagen sind: "Ansicht", "Veröffentlichen", "Verwalten", "Keine" und "Verweigert".
6. Um die Regel weiter zu ändern, klicken Sie auf eine Funktionalität in der Regel, um sie auf "Zulässig" oder "Verweigert" festzulegen, oder belassen Sie sie auf "Keine Angabe".Klicken Sie zum Schluss auf Speichern.
7. Konfigurieren Sie zusätzliche Regeln für andere Gruppen oder Benutzer.
8. Validieren Sie die Berechtigungen. Klicken Sie dazu in den Berechtigungsregeln auf einen Gruppen- oder Benutzernamen, um unten die geltenden Berechtigungen anzuzeigen.
    
    ![Benutzerberechtigungen für die Adventureworks-Datenbank](/tableau/current/de-de/online/de-de/Img/dm_perms_set.png)

**Externe Assets, die sich nicht Projekten befinden**

Es gibt Szenarien, in denen sich ein externes Asset nicht in einem Projekt befindet:

- Externe Assets, die vor der Existenz des Standardprojekts für externe Assets (Tableau Cloud Dezember 2022 / Server 2023.1) katalogisiert wurden, befinden sich nicht in einem Projekt, es sei denn, sie wurden seitdem in ein Projekt verschoben.
- Externe Assets, deren Projekt gelöscht wurde, bevor das Standardprojekt für externe Assets existierte (Tableau Cloud Dezember 2022 / Server 2023.1), werden sich nicht in einem Projekt befinden, es sei denn, sie wurden seitdem in ein Projekt verschoben.
- In Tableau Server 2022.1 und früher können externe Assets überhaupt nicht in Projekte verschoben werden.

Wenn ein externes Asset nicht in einem Projekt untergebracht ist, funktionieren Berechtigungen für externe Assets so wie in Tableau Server 2022.1 und Tableau Cloud Juni 2022 (und früher).Das heißt, Datenbank- und Tabellenberechtigungen werden unabhängig vom Inhalt in Projekten gesteuert, und Tabellenberechtigungen können über Datenbankberechtigungen gesteuert werden.Wenn Berechtigungen auf diese Weise auf der Datenbankebene festgelegt sind, können diese Berechtigungen als Vorlage für neu entdeckte und indizierte untergeordnete Tabellen dieser Datenbank dienen.Darüber hinaus können Datenbankberechtigungen auch gesperrt werden, sodass die untergeordneten Tabellen immer die auf Datenbankebene festgelegten Berechtigungen verwenden.

Hinweis: Wenn sich die Datenbank in einem Projekt befindet, können Sie Berechtigungen für die Datenbank nicht sperren (oder freigeben).

Um Berechtigungen für die Datenbank zu sperren (oder freizugeben), gehen Sie wie folgt vor:

1. Melden Sie sich in Tableau Cloud oder Tableau Server als Administrator oder als ein Benutzer an, der über die Funktion "Berechtigungen festlegen" verfügt.
2. Klicken Sie im linken Navigationsbereich auf Externe Assets.Standardmäßig wird auf der Seite "Externe Assets" eine Liste der Datenbanken und Dateien angezeigt.
3. Aktivieren Sie das Kontrollkästchen neben der Datenbank, deren Berechtigungen Sie sperren möchten, wählen Sie Aktionen > Berechtigungen aus, und klicken Sie dann auf den Link zum Bearbeiten der Tabellenberechtigungen.
4. Wählen Sie im Dialogfeld "Tabellenberechtigungen in der Datenbank" die Option Gesperrt aus, und klicken Sie dann auf Speichern.
5. Klicken Sie zum Entsperren von Berechtigungen erneut auf Bearbeiten, und wählen Sie Angepasst aus.

### Zugreifen auf Verzweigungsinformationen

Catalog (und die Metadaten-API) können Beziehungs- und Abhängigkeiten-Metadaten (die auch als _Verzweigung_ bezeichnet werden) zwischen den Tableau-Inhalten und externen Assets in Tableau Cloud oder Tableau Server offenlegen.Verzweigung zeigt drei primäre Dinge an:

- Wie Elemente direkt oder indirekt miteinander in Beziehung stehen
- Wie viele dieser Elemente miteinander in Beziehung stehen
- Zeigt mit den entsprechenden Berechtigungen vertrauliche Daten zu Elementen in den Verzweigungen an.

**Verzweigungen in vertraulichen Daten**

In einigen Fällen können die Verzweigungen vertrauliche Daten enthalten, beispielsweise Datenqualitätswarnungsmeldungen, Inhalts- oder Asset-Namen oder damit zusammenhängende Elemente und Metadaten.

Standardmäßig werden vollständige Verzweigungsinformationen für alle Benutzer angezeigt, während die vertraulichen Daten vor bestimmten Benutzern blockiert werden, die nicht über die entsprechenden Ansichtsfunktionen verfügen.Das Konzept der Sperrung vertraulicher Daten wird als Obfuskation bezeichnet.

Obfuskation ermöglicht es, dass alle Metadaten in der Verzweigung sichtbar sind, während die vertraulichen Daten vor bestimmten Benutzern blockiert werden, die nicht über die entsprechenden Ansichtsfunktionen verfügen.Diese Standardeinstellung ermöglicht Workflows, die auf einer vollständigen Auswirkungsanalyse basieren.

Wenn das Obfuskieren vertraulicher Daten in den Verzweigungen für Ihre Organisation nicht ausreicht, können bestimmte Teile der Verzweigungen, einschließlich der vertraulichen Daten, gefiltert werden.

Beim Filtern werden bestimmte Teile der Verzweigung (und verzweigungsbezogene Bereiche wie Datendetails) für bestimmte Benutzer weggelassen, die nicht über die entsprechenden Ansichtsfunktionen für deren vertraulichen Daten verfügen.Da beim Filtern Teile der Verzweigungen weggelassen werden, werden Workflows verhindert, die auf einer vollständigen Auswirkungsanalyse basieren.

So ändern Sie die Verarbeitung vertraulicher Daten :

1. Melden Sie sich in Tableau Cloud oder Tableau Server als Administrator an.
2. Klicken Sie im linken Navigationsbereich auf Einstellungen.
3. Wählen Sie auf der Registerkarte "Allgemein" unter Vertrauliche Verzweigungsinformationen das Optionsfeld aus, das den Umgang mit Verzweigungsinformationen für alle Benutzer auf Ihrer Tableau Cloud-Site oder in Tableau Server am besten regelt.

**Zusätzliche Hinweise zu Verzweigungen**

- **Wenn Sie Ansichtsfunktionen für verwandte Assets haben**, können Sie sehen, wann welche Assets und Inhalte miteinander in Beziehung stehen und auch deren vertrauliche Metadaten sehen.
    
    Beispielsweise können Sie 1) die Namen, Datenqualitätswarnungen und die Gesamtzahl der zugehörigen Upstream-Datenbanken und Tabellen sowie 2) die kombinierte Anzahl der Blätter (sichtbar und verborgen) in einer nachgelagerten Arbeitsmappe in der Verzweigung des zu bewertenden Assets anzeigen.
- **Auch wenn Sie _keine_ Ansichtsfunktion für verwandte Assets haben**, können Sie immer noch sehen, wann Assets in Beziehung zueinander stehen.
    
    Beispielsweise können Sie 1. feststellen, ob in der Verzweigung verwandte Upstream-Datenbanken und -tabellen vorhanden sind, und 2. die Gesamtzahl der Datenbanken oder die Gesamtzahl der Tabellen sehen, die sich auf das zu bewertende Asset beziehen.
    
    Sie können jedoch die mit diesen Assets verknüpften Metadaten nicht anzeigen, wenn Sie keine Ansichtsfunktionen für sie haben.Wenn Metadaten aufgrund eingeschränkter Berechtigungen gesperrt sind oder sich das Asset in einem persönlichen Bereich befindet, wird Berechtigungen erforderlich angezeigt.
    
    ![Beispiel für ein Asset, für das eine Genehmigung erforderlich ist](/tableau/current/de-de/online/de-de/Img/dm_perms_required_related.png)
- **Auch wenn Sie _keine_ Ansichtsfunktionen für verwandte Assets** haben, können Sie immer noch sehen, ob die Assets zertifiziert sind.
    
    Verfügen Sie jedoch nicht über die Ansichtsfunktion, können Sie vertrauliche Informationen bezüglich der Zertifizierung (wie die Namen der zugehörigen Datenbanken und Tabellen) auch nicht sehen.Wenn Metadaten aufgrund eingeschränkter Berechtigungen gesperrt sind oder sich das Asset in einem persönlichen Bereich befindet, wird **Berechtigungen erforderlich** angezeigt.
    
    ![Beispiel für ein Asset, für das eine Genehmigung erforderlich ist](/tableau/current/de-de/online/de-de/Img/dm_perms_required_cert_message.png)
    
    Weitere Informationen über die Verzweigung finden Sie unter [Verwendung der Verzweigung für die Folgeanalyse](https://help.tableau.com/current/online/de-de/dm_lineage.htm).

**Zusätzliche Hinweise zu Tags, die über Verzweigungsdaten ermittelt werden können**

Neben Tableau-Inhalten können auch externe Assets mit Tags versehen werden.Obwohl Tags immer sichtbar sind, können markierte Elemente, die Sie durch Verzweigungsdaten sehen, entweder verschleiert (Standard) oder wie weiter oben in diesem Thema beschrieben gefiltert werden.

Wenn markierte Elemente verschleiert sind:

- **Wenn Sie die Ansicht für markierte Elemente aufrufen können**, werden die markierten und zugehörigen Elemente sowie alle Metadaten angezeigt.
- **Wenn Sie nicht die Ansicht für markierte Elemente aufrufen können**:
    
    - Sie können den Typ der markierten und zugehörigen Elemente sehen, aber Sie können keine vertraulichen Metadaten zu den Elementen sehen.Angenommen, Sie verwenden einen Tagfilter, um Elemente mit dem Tag "Bemerkenswert" anzuzeigen.Obwohl Sie sehen können, dass Datenbankelemente mit dem Tag "Bemerkenswert" markiert sind, können Sie die Namen der markierten Datenbanken nicht sehen.
    - Sie können sehen, wie viele zugehörige markierte Elemente es gibt.Angenommen, Sie führen eine Tag-Abfrage zu "Bemerkenswert" durch.Ihre Abfrage gibt fünf markierte Datenbanken zurück.

Wenn markierte Elemente gefiltert werden, sind die markierten und zugehörigen Elemente, die Sie sehen, auf die Elemente beschränkt, für die Sie die Ansicht aufrufen können.

Weitere Informationen zu Tags finden Sie unter [Markierte Elemente](https://help.tableau.com/current/pro/desktop/de-de/tags.htm) in der Tableau Benutzer-Hilfe.

Mögliche Inkongruenz zwischen Asset-Ergebnissen und Inhaltsergebnissen

Wenn Catalog Verzweigungsinformationen anzeigt, stellt es Informationen über Tableau-Inhalte und externe Assets bereit.Die Catalog-Verzweigung zeigt immer die tatsächliche Anzahl oder das tatsächliche Ergebnis der zugeordneten Elemente an.In anderen Bereichen der Site sehen Sie möglicherweise weniger Elemente.Der Grund dafür könnten Ihre Ansichtsfunktionen sein.Außerhalb von Catalog sehen Sie nur die Inhalte, für die Sie die entsprechenden Berechtigungen verfügen.

Angenommen, Sie betrachten die Datenquelle Superstore.Die Verzweigung für die Superstore-Datenquelle zeigt, mit wie vielen Upstream-Basistabellen die Datenquelle verbunden ist und wie viele Downstream-Arbeitsmappen von der Datenquelle abhängig sind.Allerdings kann – da Sie vielleicht nicht für all diese Downstream-Arbeitsmappen über die Berechtigungen zum Anzeigen verfügen – die Anzahl der zugehörigen Arbeitsmappen in der Catalog-Verzweigung (insgesamt) größer als die Anzahl der Arbeitsmappen in der Registerkarte Verbundene Arbeitsmappen (für die Sie über die Berechtigung zum Anzeigen verfügen) sein.

Es können noch andere Gründe (die nichts mit Berechtigungen zu tun haben) dazu führen, dass Sie eine Diskrepanz zwischen Asset-Zählern und Inhaltszählern sehen.Weitere Informationen finden Sie unter [Verwendung der Verzweigung für die Folgeanalyse](https://help.tableau.com/current/online/de-de/dm_lineage.htm).

## Wer kann dies tun?

In den folgenden Informationen sind die Benutzertypen zusammengefasst, welche die in diesem Thema beschriebenen Aufgaben ausführen können.

Tableau Cloud-Site- oder Tableau Server-Administrator

<table style="width: 100%;" class="simple-table"><colgroup><col width="20%"><col width="30%"><col width="50%"></colgroup><thead><tr><th><span class="mc-variable Variables.DM_sku variable">Datenmanagement</span></th><th>Funktionalität</th><th>Anforderungen</th></tr></thead><tbody><tr><td rowspan="6"><b>Lizenziert</b></td><td>Anzeigen von Assets und deren Metadaten</td><td>Keine</td></tr><tr><td>Bearbeiten von Assets und deren Metadaten</td><td>Keine</td></tr><tr><td>Ändern der Berechtigung für Assets und deren Metadaten</td><td>Keine</td></tr><tr><td>Benutzern die Möglichkeit gewähren, Assets und deren Metadaten anzuzeigen</td><td><p><b>Standard:</b> Wenn "abgeleitete Berechtigungen" aktiviert sind, können Ihre Benutzer Metadaten zu externen Assets für den Inhalt anzeigen, den sie besitzen, oder für den Inhalt, der in einem Projekt veröffentlicht wird, für das sie Projektleiter oder Projektbesitzer sind.</p><p><b>Ad-hoc:</b> Sie können explizite <span class="uicontrol">Ansichtsberechtigungen</span> für ein angegebenes externes Asset konfigurieren.</p></td></tr><tr><td>Benutzern die Möglichkeit gewähren, Assets und deren Metadaten zu bearbeiten</td><td>Sie können explizite Berechtigungen zum Schreiben oder <span class="uicontrol">Überschreiben</span> für ein angegebenes externes Asset (wenn nicht automatisch gewährt, da der Benutzer ein Schemabesitzer ist) konfigurieren.</td></tr><tr><td>Benutzern die Möglichkeit gewähren, Berechtigungen für Assets und deren Metadaten zu ändern</td><td>Sie können explizite Berechtigungen zum Bearbeiten oder <span class="uicontrol">Festlegen von Berechtigungen</span> für ein angegebenes externes Asset (wenn nicht automatisch gewährt, da der Benutzer ein Schemabesitzer ist) konfigurieren.</td></tr><tr><td rowspan="6"><b>Nicht lizenziert</b></td><td>Anzeigen von allen Assets und deren Metadaten</td><td><p>Erfordert <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span></p><p><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> erfordert <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span>, um auf die Metadaten-API zuzugreifen, aber <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> braucht das nicht.Diese Anforderung gilt seit Tableau Cloud Oktober&nbsp;2026.Wenn Sie die Metadaten-API zu diesem Zeitpunkt ohne <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span> verwendet haben, können Sie dies bis Juni&nbsp;2027 weiterhin tun.</p></td></tr><tr><td>Bearbeiten von Assets und deren Metadaten</td><td rowspan="5" style="vertical-align: middle;"><p>Erfordert <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span></p></td></tr><tr><td>Ändern der Berechtigung für Assets und deren Metadaten</td></tr><tr><td>Benutzern die Möglichkeit gewähren, Assets und deren Metadaten anzuzeigen</td></tr><tr><td>Benutzern die Möglichkeit gewähren, Assets und deren Metadaten zu bearbeiten</td></tr><tr><td>Benutzern die Möglichkeit gewähren, Berechtigungen für Assets und deren Metadaten zu ändern</td></tr></tbody></table>

Benutzer mit Creator- oder Explorer-Lizenz

<table style="width: 100%;" class="simple-table"><colgroup><col width="20%"><col width="30%"><col width="50%"></colgroup><thead><tr><th><span class="mc-variable Variables.DM_sku variable">Datenmanagement</span></th><th>Funktionalität</th><th>Anforderungen</th></tr></thead><tbody><tr><td rowspan="4"><b>Lizenziert</b></td><td>Anzeigen von Assets und deren Metadaten</td><td><p><b>Standard:</b> Wenn "abgeleitete Berechtigungen" von Ihrem Tableau Cloud-Site-Administrator oder Tableau Server-Administrator aktiviert wurden, können Sie Metadaten zu externen Assets für Inhalte anzeigen, die Sie besitzen, oder zu Inhalten, die in einem Projekt veröffentlicht sind, für das Sie Projektleiter oder Projektbesitzer sind.</p><p><b>Ad-hoc:</b> Sie können Metadaten zu externen Assets anzeigen, für die Ihnen explizite <span class="uicontrol">Ansichtsberechtigungen</span> erteilt wurden.</p></td></tr><tr><td>Bearbeiten von Assets und deren Metadaten</td><td>Sie können Metadaten für ein externes Asset bearbeiten, für das Ihnen explizite Berechtigungen zum Schreiben oder <span class="uicontrol">Überschreiben</span> in (wenn nicht automatisch gewährt, da der Benutzer ein Schemabesitzer ist) erteilt wurden.</td></tr><tr><td>Ändern der Berechtigungen für Assets und deren Metadaten</td><td>Sie können Berechtigungen für ein externes Asset ändern, für das Ihnen explizite Berechtigungen zum Bearbeiten oder <span class="uicontrol">Festlegen von Berechtigungen</span> in (wenn nicht automatisch gewährt, da der Benutzer ein Schemabesitzer ist) erteilt wurden.</td></tr><tr><td>Anderen Benutzern die Berechtigung erteilen, Assets und deren Metadaten anzuzeigen</td><td>Sie können Berechtigungen für ein externes Asset ändern, für das Ihnen explizite Berechtigungen zum Bearbeiten oder <span class="uicontrol">Festlegen von Berechtigungen</span> in (wenn nicht automatisch gewährt, da der Benutzer ein Schemabesitzer ist) erteilt wurden.</td></tr><tr><td rowspan="4"><b>Nicht lizenziert</b></td><td>Anzeigen von Assets und deren Metadaten</td><td><p>Erfordert <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span></p><p><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> erfordert <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span>, um auf die Metadaten-API zuzugreifen, aber <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> braucht das nicht.Diese Anforderung gilt seit Tableau Cloud Oktober&nbsp;2026.Wenn Sie die Metadaten-API zu diesem Zeitpunkt ohne <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span> verwendet haben, können Sie dies bis Juni&nbsp;2027 weiterhin tun.</p></td></tr><tr><td>Bearbeiten von Assets und deren Metadaten</td><td rowspan="3" style="vertical-align: middle;"><p>Erfordert <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span></p></td></tr><tr><td>Ändern der Berechtigungen für Assets und deren Metadaten</td></tr><tr><td>Anderen Benutzern die Berechtigung erteilen, Assets und deren Metadaten anzuzeigen</td></tr></tbody></table>