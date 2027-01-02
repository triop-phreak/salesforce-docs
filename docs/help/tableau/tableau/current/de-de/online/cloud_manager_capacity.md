---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e794ae3939bc652f908cfa6d474de403aaa5b034eb0db57e2a1523ad7b5fe522
title: In Tableau Cloud Manager verwaltete Kapazität
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/cloud_manager_capacity.md
canonical_url: https://help.tableau.com/current/online/de-de/cloud_manager_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1378419b4e8f6263a36f3ac8406d4f4b98617c36278bc55f1dc9f9dca504e16
description: Manage site capacity on the tenant, like extract and flow concurrency, in Tableau Cloud Manager.
---
[Zum Hauptinhalt springen](#main-content)

# In Tableau Cloud Manager verwaltete Kapazität

Die Kapazitätsverwaltung ist eine Zusammenstellung von Funktionen, die auf der Seite Kapazitäten in Tableau Cloud Manager (TCM) zu finden sind.Mit der Kapazitätsverwaltung in TCM erhalten Cloud-Administratoren mehr Transparenz und Kontrolle darüber, wie Ressourcen auf die Sites eines Mandanten verteilt werden.

![Screenshot der Seite „Kapazitäten“ von TCM.](/tableau/current/de-de/online/de-de/Img/tcm_ccm_homepage.png)

Ab Mai 2026 (Tableau 2026.1) ist die Kapazität eine Kombination aus festen Site-Limits und Site-Limits, die auf der Mandantenebene konfigurierbar sind.Bestimmte Funktionen werden in auf Mandantenebene befindlichen Limits zusammengefasst, die als Cloud-Limits bezeichnet werden und einen gemeinsamen Kapazitätspool bilden.Als Cloud-Administrator können Sie auf diesen Pool zurückgreifen, um die Kapazität den Sites zuzuweisen, die sie am dringendsten benötigen.

Die folgenden Kapazitätstypen können über TCM verwaltet werden:

- [Gleichzeitige Extrakte](#extracts)
- [Extrakt-APIs](#extract_apis)
- [Gleichzeitige Abonnements](#subscriptions)
- [Veröffentlichungs-APIs](#publish_apis)
- [Gleichzeitige Schemas](#flows)
- [VizQL-Datendienst-APIs](#vds_apis)
- [Visualisierungen](#visualizations) (bei Lizenzierung mit kapazitätsbasiertem Modell)
- [Pulse-Zusammenfassungen](#pulse_digests) (bei Lizenzierung mit kapazitätsbasiertem Modell)

**Hinweise:**

- Was für Typen von Kapazität Sie in TCM verwalten können, kann sich im Zuge der Weiterentwicklung unserer Infrastruktur ändern.
- Die Kapazität kann durch die Tableau Cloud-Edition, die Anzahl der Creator-Lizenzen oder durch Aktivierung des kapazitätsbasierten Lizenzmodells für Viewer erhöht werden.

In diesem Thema werden die Kapazitäten auf Mandantenebene behandelt, die konfigurierbar sind und mithilfe von TCM den Sites in dem Mandanten zugewiesen werden können.Informationen zu Kapazitäten mit festen Limits, das Optimieren für diese Limits und Vorschläge zur Fehlerbehebung finden Sie unter [Auf Site-Ebene festgelegte Kapazitäten](https://help.tableau.com/current/online/de-de/cloud_manager_capacity_site.htm).

### Vorteile der Kapazitätsverwaltung in TCM

Die Kapazitätsverwaltung in TCM bietet folgende Vorteile:

- **Proaktive Sichtbarkeit.**Siehe Kapazitätslimits auf Mandantenebene und auf Site-Ebene.Verwenden Sie Verbrauchsdaten und Hervorhebungen, um rechtzeitig Maßnahmen zu ergreifen, wenn sich Sites Limits nähern oder diese erreichen, um die Auswirkungen auf Ihre Benutzer zu verringern.
- **Flexibilität beim Umverteilen von Ressourcen.**Verschieben Sie Kapazität auf Mandantenebene zwischen Sites je nach Verbrauch und Geschäftsbedarf.
- **Zentralisierte Verwaltung.**Verwalten Sie die Zuteilung auf der Mandantenebene in TCM.Sie müssen kein Site-Administrator für eine bestimmte Site sein, um die Kapazität anzuzeigen oder anzupassen.
- **Unterstützung für das Wachstum.**Reservieren Sie Kapazitäten für neue Sites, saisonale Spitzen oder sonstige Zeiträume mit hoher Nachfrage.

## Kapazität in TCM

Auf der Seite Kapazitäten werden drei Kategorien von Informationen angezeigt:

- **Cloud-Limits:** Cloud-Limits ist der Pool von Kapazität für die Sites in einem Mandanten.Die Kapazitätswerte stellen die maximal verfügbare Kapazität dar.
- **Site-Standardlimits:** Site-Standardlimits sind die Kapazität, die allen neuen Sites und Sites zugewiesen wird, deren Limits nicht angepasst wurden.
- **Ressourcenzuteilung und -verbrauch:** Dashboard zur Überwachung der Ressourcenzuteilung und des Ressourcenverbrauchs über Sites hinweg im Mandanten.Der Verbrauch wird durch die gleichzeitige Nutzung oder begrenzte Nutzung je nach Kapazitätstyp dargestellt und durch visuelle Indikatoren hervorgehoben, wenn Limits bestimmte Schwellenwerte erreichen.Weitere Informationen finden Sie unter [Kapazitätsmetriken in Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_capacity_metrics.htm).

**Hinweis:** Begrenzte Nutzungskapazität in TCM wird stündlich gemessen (mit Ausnahme von Pulse-Zusammenfassungen, die – falls verfügbar – täglich gemessen werden.

### Gleichzeitige Extrakte

Ein Mandant verfügt über eine bestimmte Kapazität für Extraktaktualisierungsaufträge.Die Extraktkapazität ist die Anzahl von parallelen Extraktaktualisierungsaufträgen, die eine Site in dem Mandanten gleichzeitig ausführen kann.

Abhängig von den verfügbaren Systemressourcen wird die Wartezeit (d. h. die Zeitdauer bevor ein Auftrag gestartet wird) so angepasst, dass ein Auftrag innerhalb von 15 Minuten oder weniger nach dem geplanten Startzeitpunkt gestartet wird.

Zu Aufträgen, die auf die Extraktkapazität angerechnet werden, gehören:

- Geplante Aktualisierungen
- Manuelle Aktualisierungen
- Extrakterstellung
- Bestimmte Befehlszeilen- oder API-Aufrufe, die Aktualisierungen auslösen, einschließlich des inkrementellen Anfügens von Daten

Informationen zu Limits für Laufzeit und Speichergröße für Extraktaktualisierungsaufträge finden Sie unter [Extrakte – Täglich, Laufzeit und Speicherbelegung](https://help.tableau.com/current/online/de-de/cloud_manager_capacity_site.htm#extracts).

**Hinweis:** Tableau Bridge-Aktualisierungen von eingebetteten Extrakten und virtuellen Verbindungen wirken sich auf die Extraktparallelitätskapazität einer Site aus.Weitere Informationen dazu, welche Kapazitätstypen von Tableau Bridge betroffen sind, finden Sie unter [Bridge und Site-Kapazität](https://help.tableau.com/current/online/de-de/to_bridge_site_capacity.htm)

### Extrakt-APIs

Ein Mandant verfügt über eine designierte Kapazität für API-Aufrufe zur Extraktaktualisierung.Die Extrakt-API-Kapazität ist die Anzahl der Aufrufe, die auf einer Site während eines Zeitraums von einer Stunde getätigt werden können.

Zu Aufrufen, die auf die Extrakt-API-Kapazität angerechnet werden, gehören:

- **Tableau-REST API:**[Extraktaktualisierungsauftrag ausführen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref.htm#run_extract_refresh_task), [Datenquelle jetzt aktualisieren](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref.htm#update_data_source_now) und [Arbeitsmappe jetzt aktualisieren](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref.htm#update_workbook_now)
- **tabcmd:**[refreshextracts](https://help.tableau.com/current/online/de-de/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename)
- [Tableau Client (Python)-Bibliothek](https://tableau.github.io/server-client-python/docs/)**:** Aufrufe zum Initiieren von Extraktaktualisierungsaufträgen

**Hinweis:** Wenn die Anzahl von Aufrufen die oben aufgeführten Kapazitäten von Befehlszeilen- oder API-Aufrufen überschreitet, wird einer der folgenden Fehler angezeigt: _Unbekannt 429_ oder _ApiCallError: 429000: Zu viele Anfragen – Zu viele Anfragen für <Auftragstyp> ‘api.rest.refresh\_extracts’.Versuchen Sie es nach 146 Sekunde(n) erneut_.

### Gleichzeitige Abonnements

Ein Mandant verfügt über eine designierte Kapazität für Abonnementaufträge.Abonnementkapazität ist die Anzahl von parallelen Abonnementaufträgen, die eine Site auf einmal ausführen kann.

Abhängig von den verfügbaren Systemressourcen wird die Wartezeit (d. h. die Zeitdauer bevor ein Auftrag gestartet wird) so angepasst, dass ein Auftrag innerhalb von 15 Minuten oder weniger nach dem geplanten Startzeitpunkt gestartet wird.

Zu Aufträgen, die der Abonnementkapazität angerechnet werden, gehört das Generieren von E-Mails aus Abonnements, die direkt per Tableau Cloud oder über API-Aufrufe erstellt werden, die die E-Mail-Abonnements generieren.

Informationen zu Limits für die Laufzeit von Abonnementaufträgen und die E-Mail-Größe finden Sie unter [Abonnements – Laufzeit und E-Mail-Größe](https://help.tableau.com/current/online/de-de/cloud_manager_capacity_site.htm#subscriptions).

### Veröffentlichungs-APIs

Ein Mandant verfügt über eine designierte Kapazität für Veröffentlichungs-API-Aufrufe, um Veröffentlichungs- und Aktualisierungsaufträge zu initiieren.

Zu Aufrufen, die auf die Veröffentlichungs-API-Kapazität angerechnet werden, gehören:

- **Tableau-REST API:**[Arbeitsmappe veröffentlichen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref.htm#publish_workbook), [Datenquelle veröffentlichen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref.htm#publish_data_source), [Arbeitsmappe aktualisieren](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref.htm#update_workbook), [Datenquelle aktualisieren](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref.htm#update_data_source), [Tableau Prep-Schemaausführungen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_flow.htm)
- **tabcmd:**[publish](https://help.tableau.com/current/online/de-de/tabcmd_cmd.htm#publish-filenametwbx-filenametdsx-or-filenamehyper)
- [Tableau Client (Python)-Bibliothek](https://tableau.github.io/server-client-python/docs/): Aufrufe, die Veröffentlichungs- oder Aktualisierungsaufträge für Arbeitsmappen und Datenquellen initiieren

### Gleichzeitige Schemas

Schemakapazität wird in Ressourcenblöcken gemessen.Jeder Ressourcenblock repräsentiert die Anzahl von parallelen Schemaaufträgen, die gleichzeitig ausgeführt werden können.

Eine Site verfügt über eine Standardkapazität von einem (1) gleichzeitigen Schemaauftrag, was soviel bedeutet, wie dass es nur einen einzigen Ressourcenblock gibt.

Abhängig von den verfügbaren Systemressourcen wird die Wartezeit (d. h. die Zeitdauer bevor ein Auftrag gestartet wird) so angepasst, dass ein Auftrag innerhalb von 15 Minuten oder weniger nach dem geplanten Startzeitpunkt gestartet wird.

**Hinweise:**

- Die Kapazitätsverwaltung in TCM zeigt sowohl gleichzeitige Nutzung als auch konfigurierbare Grenzwerte an.Die Kapazität für die Nutzung gleichzeitiger Schemas umfasst _alle_ Schemaaufträge auf einer Site (sowohl standardmäßige Ressourcenblöcke für Sites als auch zugekaufte Ressourcenblöcke für den Mandanten).Allerdings beinhaltet das Limit für zusätzliche gleichzeitige Schemas nur erworbene Ressourcenblöcke und Kapazität, die zwischen Sites verschoben werden kann.
- Der standardmäßige Ressourcenblock für eine Site kann in TCM nicht angezeigt oder zwischen Sites verschoben werden.

Informationen zu Raten für Benutzeranforderungen, zur Laufzeit von Schemaaufträgen und zu Limits für die Speichernutzung finden Sie unter [Schemas – Benutzeranforderungen, Täglich, Laufzeit und Speicherbelegung](https://help.tableau.com/current/online/de-de/cloud_manager_capacity_site.htm#flows).

### VizQL-Datendienst-APIs

Ein Mandant verfügt über eine designierte Kapazität für Aufrufe an die [VDS-API](https://help.tableau.com/current/api/vizql-data-service/de-de/index.html) (VizQL Data Service, VizQL-Datendienst).Die VDS-API-Kapazität ist die Anzahl der VDS-API-Aufrufe, die auf der Site während eines einstündigen Zeitraums getätigt werden können.

**Hinweise:**

- Hinweis: Wenn Ihre Organisation nutzungsbasierte Lizenzierung (UBL) verwendet, wird diese Kapazität nicht in TCM angezeigt.Dies liegt daran, dass Ihr Konto nach Nutzung und nicht nach einem konfigurierbaren Kapazitätslimit verwaltet wird.
- Wenn Ihre Organisation kapazitätsbasierte Lizenzierung verwendet, wird die VDS-API-Kapazität durch die Visualisierungskapazität bestimmt.

### Visualisierungen

Die Visualisierungskapazität in TCM (verfügbar über das kapazitätsbasierte Lizenzmodell) ist die mandantenweite Anzahl von Anfragen, die während eines stündlichen Zeitraums auf einer Site ausgeführt werden können, um Dashboards und Ansichten zu laden, Ansichtsdaten zu aktualisieren, Aufrufe an die [VDS-APIs](https://help.tableau.com/current/api/vizql-data-service/de-de/index.html) zu tätigen, Pulse-Metriken zu erkunden und Aufrufe an die [Pulse-APIs](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_pulse.htm) vorzunehmen.

**Hinweise:**

- Während ein kapazitätsbasiertes Lizenzmodell einen flexiblen, mandantenweiten Pool für Anfragen über all Ihre Sites hinweg bietet, unterliegt jeder Benutzer weiterhin dem Limit von 600 Anfragen pro Stunde.Die Benutzeranfragerate ist auf Site-Ebene festgelegt und kann in TCM nicht konfiguriert werden.
- Wenn ein kapazitätsbasiertes Lizenzmodell nicht aktiviert wurde, wird die Visualisierungskapazität auf der Site-Ebene fix festgelegt und kann in TCM nicht konfiguriert werden.Weitere Informationen dazu finden Sie unter [Visualisierungen – Zeitüberschreitung, Anforderungsrate, Speicherbelegung](https://help.tableau.com/current/online/de-de/cloud_manager_capacity_site.htm#visualizations).
- Wenn ein kapazitätsbasiertes Lizenzmodell nicht aktiviert wurde, wird die VDS-API-Kapazität als eigenständiger Kapazitätstyp nachverfolgt.Weitere Informationen finden Sie unter [VizQL-Datendienst-APIs](#vds_apis).

### Pulse-Zusammenfassungen

Die Kapazität für Pulse-Zusammenfassungen in TCM – verfügbar über das kapazitätsbasierte Lizenzmodell – ist die Anzahl geplanter Zusammenfassungen, die während eines 24-Stunden-Zeitraums auf einer Site generiert und gesendet werden können.

**Hinweis:** Pulse-Zusammenfassungen haben in rollenbasierten Nutzungsmodellen keine Kapazitätsbeschränkungen.

## Verwalten der Kapazität

Klicken Sie auf den Dropdown-Pfeil unten, um die einzelnen Abschnitte zu erweitern.

### Änderungen infolge der Kapazitätsverwaltung

Klicken Sie auf die Schaltfläche mit dem Dropdown-Pfeil, um den Abschnitt zu erweitern und die Änderungen anzuzeigen, die die Kapazitätsverwaltung in TCM mit sich bringt.

#### Änderungen bei der Site-Zuteilung

Vor der Kapazitätsverwaltung galten für Sites feste Kapazitätslimits.

Ab Mai 2026 (Tableau 2026.1) werden bestimmte Kapazitätslimits in Limits auf Mandantenebene (Cloud-Limits) zusammengefasst, was Cloud-Administratoren die Flexibilität bietet, Kapazitäten flexibel zwischen Sites in dem Mandanten zuzuteilen oder Kapazitäten zurückzuhalten, bis sie für vorhandene oder neue Sites benötigt wird.

#### Änderungen bei der Extraktparallelität

Vor der Kapazitätsverwaltung wurden Sites, die über das Advanced Management-Add-on verfügten oder mit Tableau+ oder Enterprise Edition lizenziert waren, mit einem Limit für 25 gleichzeitig Extraktaktualisierungen erstellt.

Ab Mai 2026 (Tableau 2026.1) werden alle neuen Sites mit einem Standardlimit von 10 gleichzeitigen Extraktaktualisierungen bereitgestellt.Cloud-Administratoren können diese Standardeinstellung ändern.

#### Änderungen bei der Schemaparallelität

Vor der Kapazitätsverwaltung wurden Schemaressourcenblöcke automatisch für Sites bereitgestellt.

Ab Mai 2026 (Tableau 2026.1) werden Schemaressourcenblöcke auf der Mandantenebene zugewiesen.Cloud-Administratoren können gekaufte Ressourcenblöcke der Site zuteilen, die sie benötigt.

**Hinweise:**

- Auf der Seite Kapazitäten können Limits nur für gekaufte Ressourcenblöcke konfiguriert werden.
- Jede Site erhält einen Ressourcenblock, der nicht in andere Sites des Mandanten verschoben werden kann.

#### Erweiterung des Lizenzierungsmodells

Um die Kapazität von Tableau Cloud zu erhöhen, können Sie das kapazitätsbasierte Lizenzmodell aktivieren, das im Juli 2026 (Tableau 2026.2) eingeführt wurde.Das kapazitätsbasierte Lizenzmodell, kapazitätsbasierte Viewer-Blöcke, ersetzt die Standardkapazität der Edition für die folgenden Kapazitätstypen: Extrakte, Extrakt-APIs, Veröffentlichungs-APIs und Abonnements.Unter dem neuen Modell erhalten Sie außerdem Kapazität für geplante Pulse-Zusammenfassungen und für zusätzliche Visualisierungen.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kapazitätstyp</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nutzungsbasiert</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kapazitätsbasiert</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extrakte</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b>&nbsp;Bis zu 15 Aufträge gleichzeitig pro Mandant</p><p><b>Enterprise:</b> Bis zu 25 Aufträge gleichzeitig mit 1 weiteren Auftrag pro 10 Creator-Lizenzen pro Mandant</p><p><b>Cloud+, Tableau+:</b> Bis zu 50 Aufträge mit 1 weiteren Auftrag für jeweils 5 Creator-Lizenzen pro Mandant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15 Aufträge gleichzeitig pro Mandant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extrakt-APIs</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b>&nbsp;120 Aufrufe pro Stunde</p><p><b>Enterprise:</b> 240 Aufrufe mit 1 weiteren Aufruf für jede Creator-Lizenz pro Stunde und Mandant</p><p><b>Cloud+, Tableau+:</b> 480 Aufrufe mit 2 weiteren Aufrufen für jede Creator-Lizenz pro Stunde und Mandant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1.000 Aufrufe pro Stunde und Mandant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Schemas</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b>&nbsp;1 Ressourcenblock pro Site</p><p><b>Enterprise, Cloud+, Tableau+:</b>&nbsp;Abhängig von erworbenen Ressourcenblöcken pro Mandant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">k. A.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Veröffentlichungs-APIs</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b>&nbsp;800 Aufrufe pro Stunde und Mandant</p><p><b>Enterprise:</b> 1.200 Aufrufe mit 1 zusätzlichen Aufruf für jeweils 2 Creator-Lizenzen pro Stunde und Mandant</p><p><b>Cloud+, Tableau+:</b> 2.400 Aufrufe mit 1 weiteren Aufruf für jede Creator-Lizenz pro Stunde und Mandant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1.000 Aufrufe pro Stunde und Mandant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pulse-Zusammenfassungen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">k. A.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1.000 Aufrufe pro Tag und Mandant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Abonnements</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b>&nbsp;Bis zu 20 Aufträge gleichzeitig pro Mandant</p><p><b>Enterprise:</b> Bis zu 25 Aufträge gleichzeitig mit 1 zusätzlichen Auftrag für jeweils 10 Creator-Lizenzen pro Mandant</p><p><b>Cloud+, Tableau+:</b> Bis zu 50 Aufträge gleichzeitig mit 1 weiteren Auftrag für jeweils 5 Creator-Lizenzen pro Mandant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">25 Aufträge gleichzeitig pro Mandant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisierungen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Bis zu 600 Aufrufe pro Stunde, Benutzer und Site</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Bis zu 600&nbsp;Aufträge pro Benutzer und Site</p><p>300 Aufrufe pro Stunde und Mandant</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">VizQL-Datendienst-APIs</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">100 Aufrufe pro 1 Creator-Lizenz pro Stunde und Mandant</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">k. A.</td></tr></tbody></table>

### Häufig gestellte Fragen (FAQ)

Klicken Sie auf den Dropdown-Pfeil, um den Abschnitt zu erweitern und häufig gestellte Fragen zur Kapazitätsverwaltung anzuzeigen.

#### Gibt es noch Site-Limits?

Ja, die auf der Seite Kapazitäten angezeigten Kapazitäten werden auf der Mandantenebene verwaltet.Das bedeutet, dass Site-Limits niemals die Kapazität überschreiten können, die dem Mandanten zur Verfügung steht.Die Kapazitäten, die nicht auf der Seite Kapazitäten angezeigt werden, sind weiterhin Site-spezifische Kapazitäten und können nicht anderen Sites in dem Mandanten zugewiesen werden.

#### Welche Kapazitäten kann ich verwalten?

Die folgenden Kapazitäten können Sie in TCM verwalten:

- Gleichzeitige Extrakte
- Gleichzeitige Abonnements
- Extrakt-API-Aufrufe
- Gleichzeitige Schemas
- Veröffentlichungs-API-Aufrufe
- VizQL-Datendienst-Aufrufe
- Visualisierungen (bei Lizenzierung mit kapazitätsbasiertem Modell)
- Pulse-Zusammenfassungen (bei Lizenzierung mit kapazitätsbasiertem Modell)

#### Was kann ich auf der Seite „Kapazitäten“ machen?

- Sie können die Kapazitätszuteilungen für den Mandanten anzeigen.
- Sie können die Kapazität anzeigen, die den Sites in dem Mandanten zugewiesen ist.
- Sie können Limits zwischen Sites in dem Mandanten verwalten und neuzuteilen.
- Sie können auf Erkenntnisse und Empfehlungen zur Kapazitätsnutzung für Ihre Sites in dem Mandanten zugreifen.

#### Kann ich Sites Kapazitäten zuteilen, bei denen ich kein Site-Administrator bin?

Ja, die Kapazitätszuteilung wird in Tableau Cloud Manager (TCM) auf der Mandantenebene gehandhabt.Sie müssen Cloud-Administrator sein, um Kapazitäten für jede Site in dem Mandanten anzuzeigen und zuzuteilen, unabhängig davon, ob Sie Site-Administrator für die jeweilige Site sind.

#### Wie werden Limits ermittelt?

Kapazitätszuteilungen werden basierend auf Ihrer Tableau-Edition und der Anzahl der Creator-Lizenzen berechnet.Ab Juli 2026 können Kapazitätszuteilungen auch auf der Grundlage des kapazitätsbasierten Lizenzmodells berechnet werden.

#### Was passiert, wenn die Kapazität nicht ausreicht, um eine neue Site zu erstellen?

Wenn die Kapazität nicht ausreicht, um eine neue Site mit den von Ihnen definierten Site-Standardlimits zu erstellen, wird die Site mit Mindestkapazitäts-Limits erstellt, die von Tableau definiert werden.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Kapazitätstyp</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Mindestkapazitäts-Limit</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gleichzeitige Extrakte</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extrakt-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gleichzeitige Abonnements</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Veröffentlichungs-API&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gleichzeitige Schemas</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL-Datendienst-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisierungen (bei Lizenzierung mit kapazitätsbasiertem Modell)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse-Zusammenfassungen (bei Lizenzierung mit kapazitätsbasiertem Modell)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Wenn ein Mandant nicht über ausreichend Mindestkapazität verfügt, wird beim Erstellen einer Site ein Fehler angezeigt.Weitere Informationen finden Sie weiter unten im Abschnitt [Fehlerbehebung bei der Kapazitätsverwaltung](#troubleshoot).

#### Was passiert, wenn die Visualisierungskapazität überschritten wird?

Wenn eine Site ihre Visualisierungskapazität überschreitet, werden in TCM Indikatoren angezeigt, die Sie benachrichtigen, wenn die Nutzung Warnungs- und kritische Schwellenwerte überschreitet.

Darüber hinaus erhalten alle Cloud-Administratoren bei bestimmten Schwellenwerten E-Mail-Benachrichtigungen, die sie über ihre Limits informieren.Sie können davon ausgehen, dass für jede Site maximal eine E-Mail pro Stunde und erreichten Schwellenwert angezeigt wird.

Sowohl Indikatoren als auch E-Mail-Benachrichtigungen sollen proaktiv Einblicke in das Ausmaß der Überschreitung von Kapazitäten bieten.Diese Benachrichtigungen sollen Cloud-Administratoren helfen, Trends bei einer starken Nutzung zu überwachen, und es Sites ermöglichen, einen kontinuierlichen Betrieb und Benutzerzugriff aufrecht zu erhalten.

### Anpassen von Site-Limits

Für jede Site in dem Mandanten werden Kapazitätslimits zugeteilt.Sie können Kapazitätslimits basierend auf den Kapazitätsanforderungen der einzelnen Sites neu zuteilen oder ändern.

1. Melden Sie sich in [Tableau Cloud Manager](https://cloudmanager.tableau.com/) (TCM) als Cloud-Administrator an.
2. Wechseln Sie im linken Navigationsbereich zu der Seite Kapazitäten.
3. Klicken Sie auf der Seite Kapazitäten auf die Schaltfläche Site-Limits anpassen.
4. Geben Sie unter dem Kapazitätstyp für eine bestimmte Site ein neues Kapazitätslimit ein, oder klicken Sie auf den Aufwärts- oder Abwärtspfeil, um das Kapazitätslimit anzupassen.
    
    **Hinweis:** Der eingegebene Wert darf die für den jeweiligen Kapazitätstyp verfügbaren Limits nicht überschreiten.

![Screenshot der Konfigurationsseite „Site-Limits anpassen“ auf der Seite „Kapazitäten“ von TCM.](/tableau/current/de-de/online/de-de/Img/tcm_ccm_customize_limits.png)

### Ändern der standardmäßigen Kapazitätslimits

Jeder neuen Site, die auf dem Mandanten erstellt wird, werden standardmäßige Kapazitätslimits zugeteilt.Diese Limits können Sie ändern.

**Hinweis:** Neue Sites werden mit einer Mindestkapazität erstellt, wenn nicht genügend Standardkapazität für die Site verfügbar ist.Ohne Mindestkapazität schlägt die Site-Erstellung mit einem Fehler fehl, bis der Cloud-Administrator Kapazität verfügbar macht, indem er sie aus vorhandenen Sites verschiebt.Weitere Informationen finden Sie unter [Hinzufügen, Umbenennen, Löschen und Aktivieren von Sites](https://help.tableau.com/current/online/de-de/cloud_manager_sites.htm).

1. Melden Sie sich in [Tableau Cloud Manager](https://cloudmanager.tableau.com/) (TCM) als Cloud-Administrator an.
2. Wechseln Sie im linken Navigationsbereich zu der Seite Kapazitäten.
3. Klicken Sie auf der Seite Kapazitäten auf die Schaltfläche Site-Standardlimits bearbeiten.
4. Geben Sie unter dem Kapazitätstyp ein neues Kapazitätslimit ein.

![Screenshot der Konfigurationsseite „Site-Standardlimits bearbeiten“ auf der Seite „Kapazitäten“ von TCM.](/tableau/current/de-de/online/de-de/Img/tcm_ccm_default_limits.png)

## Überwachen der Kapazitätsverwaltung

Sie können Ereignisprotokolle aus dem [Aktivitätsprotokoll](https://help.tableau.com/current/online/de-de/activity_log_overview.htm) verwenden, um Änderungen bei der Kapazitätszuteilung zu überwachen.Sie können beispielsweise die folgenden Ereignistypen abfragen:

- `[site_capacity_change](https://help.tableau.com/current/online/de-de/activity_log_tenant_schema.htm#site-capacity-change)`
- `[site_capacity_default_change](https://help.tableau.com/current/online/de-de/activity_log_tenant_schema.htm#site-capacity-default-change)`

## Fehlerbehebung bei der Kapazitätsverwaltung

In diesem Abschnitt finden Sie Informationen zur Behebung von Problemen, die bei der Kapazitätsverwaltung in TCM auftreten können.

### Neue Site kann nicht hinzugefügt werden

Beim Hinzufügen einer Site zu Ihrem Mandanten wird der folgende Fehler angezeigt:

_„Site konnte nicht erstellt werden, da keine Kapazität vorhanden ist. Bearbeiten Sie die standardmäßigen Site-Limits oder passen Sie die Cloud-Limits an, und versuchen Sie es erneut.“_

Dieses Problem kann auftreten, wenn nicht genügend Mindestkapazität zum Erstellen der neuen Site verfügbar ist. Jede Site im Mandaten benötigt eine Mindestzuweisung an Kapazität, um zu funktionieren. Um dieses Problem zu beheben, überprüfen Sie die Tabelle mit den (von Tableau definierten) Mindestkapazitätslimits, und stellen Sie der neuen Site mehr Kapazität zur Verfügung.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Kapazitätstyp</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Mindestkapazitäts-Limit</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gleichzeitige Extrakte</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extrakt-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gleichzeitige Abonnements</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Veröffentlichungs-API&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gleichzeitige Schemas</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL-Datendienst-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisierungen (bei Lizenzierung mit kapazitätsbasiertem Modell)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse-Zusammenfassungen (bei Lizenzierung mit kapazitätsbasiertem Modell)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Um mehr Kapazität verfügbar zu machen, können Sie Kapazität von anderen Sites umverteilen und so die nicht zugewiesene Kapazität erhöhen.

1. Melden Sie sich in [Tableau Cloud Manager](https://cloudmanager.tableau.com/) (TCM) als Cloud-Administrator an.
2. Wechseln Sie im linken Navigationsbereich zu der Seite Kapazitäten.
3. Klicken Sie auf der Seite Kapazitäten auf die Schaltfläche Site-Limits anpassen.
4. Identifizieren Sie die Site und die Kapazitätstypen, die über Kapazitäten verfügen und die Sie zur Verfügung stellen können.
5. Geben Sie einen Wert ein, oder wählen Sie die Schaltfläche mit dem Abwärtspfeil neben dem Kapazitätstyp aus, um das Kapazitätslimit zu reduzieren.
6. Wenn Sie fertig sind, klicken Sie auf Speichern.

Nachdem Sie durch Anpassung der Kapazitätslimits Kapazität freigegeben haben, fügen Sie die neue Site erneut hinzu. Weitere Informationen zum Hinzufügen von Sites finden Sie unter [Hinzufügen, Umbenennen, Löschen und Aktivieren von Sites](https://help.tableau.com/current/online/de-de/cloud_manager_sites.htm).

### Meldung „Site-Limits reduzieren“

Wenn im Kapazitätsverwaltungs-Dashboard auf der Seite Kapazitäten ein roter Indikator (Fehler) und in der Spalte Empfehlung die Meldung „Site-Limits reduzieren“ angezeigt wird, überschreiten die Site-Limits insgesamt die Limits für den Mandanten, die auch als Cloud-Limits bezeichnet werden.

![](/tableau/current/de-de/online/de-de/Img/tcm_ccm_troubleshoot_reduce_site_limits_message.png)

Der häufigste Grund für dieses Problem ist, dass sich die Anzahl der Creator-Lizenzen geändert hat, was sofort behoben werden sollte, um Compliance-Probleme zu vermeiden.Um dieses Problem zu beheben, können Sie Kapazitäten für Sites verschieben, die über dem Limit liegen, indem Sie Kapazitäten neu zuweisen, gemäß den unter [In Tableau Cloud Manager verwaltete Kapazität](#customize)beschriebenen Schritten.

![Screenshot der Seite „Site-Limits anpassen“ mit mehreren Sites, die ihre Kapazitäten überschreiten](/tableau/current/de-de/online/de-de/Img/tcm_ccm_troubleshoot_reduce_limits.png)

**Hinweis:** Wenn nach dem Anpassen der Limits die Gesamtanzahl der Site-Zuweisungen weiterhin die Limits Ihres Mandanten überschreitet, werden Sie aufgefordert, Kapazitäten auf ihre Mindestlimits zu reduzieren.Nachdem Sie die Mindestlimits akzeptiert haben, können Sie die Kapazität Ihrer Sites innerhalb der auf Mandantenebene verfügbaren Limits anpassen, indem Sie wieder zurück auf die Seite Site-Limits anpassen navigieren.

![Abbildung des Dialogfelds „Zurücksetzen auf die Mindestlimits für die Site“.](/tableau/current/de-de/online/de-de/Img/tcm_ccm_troubleshoot_reset_limits.png)

### API-Fehler beim Aktualisieren von Kapazitäten

Wenn Sie die REST API-Methode [Update capacities](https://help.tableau.com/current/api/cloud-manager/de-de/reference/index.html#tag/Capacity-Methods/operation/updateCapacities) (Kapazitäten aktualisieren) zum programmgesteuerten Neuzuweisen von Limits verwenden, kann es zu Aktualisierungsfehlern kommen, wenn die Anforderung versucht, mehr Kapazität als verfügbar oder weniger Kapazität als durch das von Tableau definierte Mindestlimit zuzuweisen.

Die API kann die folgenden Fehlercodes und Meldungen zurückgeben:

- **207**
    - `errorCode: "POLICY_STORE_INVALID_SITE_LIMIT"`, `message: "Site limit for <siteId> <x> is below minimum <y>"`
    - `errorCode: "POLICY_STORE_SITES_LIMIT_OVERFLOW"`, `message: "Total site limits (<x>) exceeds cloud limit (<y>) for capacity: <capacity_name>"`
- **400**
    - `errorCode: "VALIDATION_ERROR"`, `message: "The following site IDs are suspended and cannot be updated: <siteId1>, <siteId2>, ...`

**So beheben Sie Aktualisierungsfehler 207:**

1. Überprüfen Sie die Fehlerantwort, um festzustellen, welche Kapazitätstypen die Limits überschritten haben.
2. Überprüfen Sie auf der TCM-Seite Kapazitäten die auf Mandantenebene verfügbaren Limits, bevor Sie API-Aufrufe vornehmen.
3. Stellen Sie sicher, dass die Site-Zuweisungen die Limits des Mandanten nicht überschreiten.

**So beheben Sie Aktualisierungsfehler 400:**

- Stellen Sie sicher, dass Sie Kapazitäten für eine aktive Site aktualisieren.Kapazitätsaktualisierungen für eine Site mit dem Status „Verfügbarkeit aufgehoben“ werden nicht unterstützt.

### Zu viele E-Mail-Benachrichtigungen

Sie erhalten zahlreiche E-Mail-Benachrichtigungen vom Typ „Aktion erforderlich: Visualisierungskapazität bei 150 % überschreitet den Grenzwert für '<site\_name>'“.

Wenn eine Site ihre Visualisierungskapazität überschreitet, werden E-Mail-Benachrichtigungen gesendet, wenn die Nutzung bestimmte Schwellenwerte überschreitet.Diese Benachrichtigungen sind auf eine E-Mail pro Stunde, pro erreichtem Schwellenwert und pro Site beschränkt.Wenn Sie diese Benachrichtigungen zu oft erhalten, sollten Sie die Kapazität zwischen Sites umverteilen oder zusätzliche kapazitätsbasierte Viewer-Blöcke erwerben, um die Nutzung von Visualisierungen besser zu unterstützen.

Wie Sie Kapazitäten neu zuteilen, erfahren Sie unter [Anpassen von Site-Limits](#custom).Um kapazitätsbasierte Viewer-Blöcke zu erwerben, wenden Sie sich an Ihren Tableau-Kundenbetreuer (falls verfügbar).