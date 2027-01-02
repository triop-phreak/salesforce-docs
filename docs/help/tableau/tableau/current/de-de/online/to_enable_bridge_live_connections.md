---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: afde9b90729ac6cd306e3b35135fa52170c8397ca7abc492ca7db159b94a5e40
title: Konfigurieren von Pools
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_enable_bridge_live_connections.md
canonical_url: https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73df0d6b813a7c88ee558e55b8f924a12e26dbb84f908b90d7c44ce47c1dae53
description: Configure pools for load balancing Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Pools

In diesem Thema wird beschrieben, wie Site-Administratoren das Pooling für Bridge-Clients konfigurieren und verwalten können.Pooling ermöglicht es Clients Site-übergreifend hinweg, bei Datenaktualitätsaufgaben für Datenquellen oder virtuelle Verbindungen, die mit Daten in einem privaten Netzwerk verbunden werden, einen Lastenausgleich vorzunehmen.

Der Zweck eines Pools besteht darin, Datenaktualitätsaufgaben auf die Clients zu verteilen (d. h. einen Lastenausgleich vorzunehmen), die in einem Pool verfügbar sind, dessen Zugriff auf eine Domäne in Ihrem privaten Netzwerk eingeschränkt ist.Pools werden Domänen zugeordnet. Dies gibt Ihnen die Möglichkeit, Pools dafür vorzusehen, bestimmte Daten auf dem aktuellen Stand zu halten, und gleichzeitig die Sicherheit aufrecht zu erhalten, indem Sie den Zugriff auf geschützte Domänen in Ihrem privaten Netzwerk einschränken.Pools werden Domänen über Routingregeln zugeordnet. Dies gibt Ihnen die Möglichkeit, Pools dafür vorzusehen, bestimmte Daten auf dem aktuellen Stand zu halten, und gleichzeitig die Sicherheit aufrecht zu erhalten, indem Sie den Zugriff auf geschützte Domänen in Ihrem privaten Netzwerk einschränken.

Tableau Cloud verteilt Aufgaben nach dem Zufallsprinzip auf verfügbare Clients in einem Pool.Wenn die Verbindung eines Clients mitten in einem Vorgang unterbrochen wird, schlagen laufende Aufgaben fehl.Live-Abfragen allerdings werden sofort auf einem anderen Client im Pool wiederholt, ohne dass ein manuelles Eingreifen erforderlich ist.

Der Client, der die Aktualisierungsaufgabe ausführt, wird nach dem Zufallsprinzip aus dem Pool ausgewählt. Wenn er die Aufgabe aus irgendeinem Grund nicht mehr ausführen kann, wird sie automatisch an einen anderen im Pool verfügbaren Client umgeleitet, damit dieser die Aufgabe verarbeitet.Es sind keine weiteren Eingriffe durch Sie oder Ihre Benutzer erforderlich, um den Clientpool zu unterstützen oder zu verwalten.

Pooling ist dafür optimiert, um Datenquellen oder virtuelle Verbindungen, die mit Daten in einem oder mehreren privaten Netzwerken verbunden sind, auf dem aktuellen Stand zu halten.Die Pooling-Unterstützung erstreckt sich nicht auf Datenquellen, die Bridge (Legacy)-Zeitpläne verwenden.

Im Allgemeinen ist Pooling für die folgenden Situationen optimiert:

- **Bridge wird als kritischer Dienst verwendet.**Falls es für Ihre Organisation erforderlich ist, dass Live-Abfragen und geplante Aktualisierungen auch dann unterstützt werden müssen, wenn ein Client nicht mehr verfügbar ist.
- **Der Client ist ausgelastet.**Wenn der Datenverkehr Ihrer vorhandenen Site die aktuelle Kapazität des Clients übersteigt.
- **Von Tableau Cloud verwaltete Zeitpläne für dateibasierte Datenquellen.**Ab der Bridge-Client-Version 2021.4.3 ermöglichen Bridge-Pools Bridge-Aktualisierungszeitpläne für dateibasierte Datenquellen.
- **Daten in mehreren privaten Netzwerken auf dem aktuellen Stand halten.**
- **Virtuelle Verbindungen.**(Erfordert Datenmanagement) Bridge ist erforderlich, um Daten in virtuellen Verbindungen zu aktualisieren, die eine Verbindung zu Daten in einem privaten Netzwerk herstellen.Weitere Informationen zu virtuellen Verbindungen finden Sie unter [Informationen zu virtuellen Verbindungen und Datenrichtlinien](https://help.tableau.com/current/online/de-de/dm_vconn_overview.htm).

### Vor der Konfiguration des Pools

Bevor Sie einen Clientpool für Ihre Site konfigurieren können, überprüfen Sie Folgendes:

- Clients müssen installiert sein und ausgeführt werden.Weitere Informationen zu Software und Hardware finden Sie unter [Planen der Bridge-Bereitstellung](https://help.tableau.com/current/online/de-de/to_bridge_scale.htm#system).
- Clients sind so konfiguriert, dass sie als Dienst ausgeführt werden.Weitere Informationen finden Sie unter [Anwendungs- und Dienstmodus](https://help.tableau.com/current/online/de-de/to_bridge_client.htm#mode).
- Der in einem Client authentifizierte Benutzer ist ein Tableau Cloud\-Site-Administrator.Weitere Informationen zur Bereitstellung von Bridge finden Sie unter [Planen der Bridge-Bereitstellung](https://help.tableau.com/current/online/de-de/to_bridge_scale.htm).
- Um virtuelle Verbindungen auf dem aktuellen Stand zu halten, müssen Sie sicherstellen, dass alle Clients in dem Pool Bridge 2021.4 (oder höher) ausführen.
- Um einen Lastausgleich für dateibasierte Datenquellen zu erreichen, müssen Sie Folgendes sicherstellen:
    - Auf allen Clients im Pool wird Bridge 2021.4.3 (oder höher) ausgeführt.
    - Verweise auf Dateidaten müssen den vollständigen UNC-Pfad verwenden, der den Servernamen oder den Hostnamen enthält.Weitere Informationen finden Sie unter [Über den Bridge-Client](https://help.tableau.com/current/online/de-de/to_bridge_client.htm).
    - Dateibasierte Datenquellen bestehen nur aus Extrakten.

#### Hinweis zu Benutzerrollen

Nur Site-Administratoren oder Benutzer mit der Rolle "Site-Administrator" oder "Site-Admin Creator" können gepoolte Clients konfigurieren und verwalten.Unabhängig davon, welcher Typ von Benutzer in dem Client authentifiziert wird, können nur Site-Administratoren neue Pools hinzufügen, einem Pool Clients hinzufügen, Clients aus einem Pool entfernen und Clients in einem Pool überwachen.

#### Hinweis zu Aktualisierungsaufträgen

Auf der Auftragsseite können Sie alle abgeschlossenen, in Bearbeitung befindlichen, ausstehenden, abgebrochenen und unterbrochenen Bridge-Aktualisierungsaufträge anzeigen, die Bridge-Aktualisierungszeitpläne verwenden.Dies umfasst Aktualisierungen für dateibasierte und nicht dateibasierte Datenquellen.Weitere Informationen finden Sie unter [Über Bridge-Aktualisierungsaufträge](https://help.tableau.com/current/online/de-de/server_backgrounder_job_management.htm#bridge).Weitere Informationen über die verschiedenen Möglichkeiten zur Überwachung der Bridge-Aktivität finden Sie unter [Überwachen von Datenaktualitätsaufgaben](https://help.tableau.com/current/online/de-de/to_bridge_manage.htm#monitor).

### Schritt 1: Sicherstellen, dass Clients eine Verbindung mit der Site herstellen können

Damit Bridge mit Ihrer Site arbeiten kann, müssen Sie Clients erlauben, sich bei der Site zu authentifizieren.

1. Melden Sie sich mit den Site-Administrator-Anmeldeinformationen in Tableau Cloud an und wechseln Sie auf die Seite Einstellungen.
2. Klicken Sie auf die Registerkarte **Authentifizierung**, und stellen Sie sicher, dass das Kontrollkästchen **Clients automatisch mit dieser Tableau Cloud-Site verbinden lassen** unter der Überschrift „Verbundene Clients“ aktiviert ist.Weitere Informationen zu diesem Kontrollkästchen finden Sie unter [Zugriff auf Sites von verbundenen Clients aus](https://help.tableau.com/current/online/de-de/to_connected_clients.htm).
    
    **Hinweis:** Wenn aktiviert, muss die Option für verbundene Clients aktiviert sein, um Multi-Faktor-Authentifizierung (MFA) mit Tableau-Authentifizierung zu unterstützen.Wenn verbundene Clients für Ihre Site deaktiviert sind, kann Bridge nur die Authentifizierung über Tableau-Benutzernamen und Kennwort unterstützen.

### Schritt 2: Konfigurieren eines Pools

Mithilfe von Pools – für die Bridge 2021.4 (oder höher) erforderlich ist – können Live-Abfragen und Extraktaktualisierungsaufträge in das entsprechende private Netzwerk weitergeleitet werden.Verwenden Sie Pools, um auf Daten zuzugreifen, die über mehrere private Netzwerke verteilt sind, um Extraktaktualisierungen für dateibasierte Datenquellen zu ermöglichen und um Datenaktualitätsaufgaben für virtuelle Verbindungen zu unterstützen.

1. Klicken Sie auf der Registerkarte "Bridge" unter "Pooling" auf die Schaltfläche Neuen Pool hinzufügen.
2. Geben Sie im Dialogfeld einen neuen Poolnamen in das Textfeld "Pool" ein und klicken Sie auf Speichern.

Nachdem Sie mindestens einen Pool konfiguriert haben, verknüpft Tableau Cloud im Rahmen des Veröffentlichungsprozesses automatisch bestimmte Datenquellen oder virtuelle Verbindungen mit Bridge- und Client-Pools.

### Schritt 3: Konfigurieren von Routingregeln für Ihre Pools

Routingregeln teilen Tableau Cloud mit, welcher Pool Live-Abfragen und Extraktaktualisierungen für eine private Netzwerkdomäne (oder IP-Adresse) und – optional – für ein oder mehrere Projekte verarbeiten soll.Verwalten Sie diese Regeln in Tableau Cloud unter **Einstellungen > Routingregeln** der Site.Ausführliche Konfigurationsschritte finden Sie unter [Verwalten von Routingregeln](https://help.tableau.com/current/online/de-de/routing_rules.htm).

Die Gesamtzahl der Pools und Routingregeln in Ihrer Organisation darf zusammen 100 nicht überschreiten.

#### Routing-Grundlagen

Routingentscheidungen werden ausschließlich auf Grundlage des Hostnamens oder der IP-Adresse und, bei Verwendung von Routingregeln, des Projekts getroffen, das die Datenquelle oder virtuelle Verbindung enthält.Verbindungszeichenfolgen und einzelne Verbindungsparameter werden nicht ausgewertet oder zum Routing verwendet.

#### Regeltypen

- **Zulassen**: Ordnet passenden privaten Netzwerkdatenverkehr einem designierten benannten Pool zu.
- **Blockieren**: Blockiert die Bridge-Konnektivität zu der angegebenen Domäne auf der gesamten Site.Blockierregeln nehmen keine Poolzuweisung entgegen und gelten für die gesamte Site (d.h. Sie können eine Domäne nicht nur für bestimmte Projekte blockieren).

#### Pool-übergreifend freigegebene Domänen

Ohne Projekt-Scoping wird eine Domäne nur einem einzigen Pool zugeordnet.Mit Routingregeln können mehrere Pools dieselbe Domäne gemeinsam nutzen, solange jede Regel die Domäne mit einem eindeutigen Satz von Projekten verknüpft.

Beispiel: Weiterleiten derselben Domäne an unterschiedliche Pools

Wenn mehrere Projekte auf denselben zugrunde liegenden Host mit dedizierten Client-Ressourcen zugreifen müssen:

- Regel 1: Host `database.myco.lan` + Projekt A → leitet an Pool A weiter
- Regel 2: Host `database.myco.lan` + Projekt B → leitet an Pool B weiter

Jede Regel verknüpft die Hostdomäne mit einem bestimmten Projekt.Daher können beide Pools die Domäne gemeinsam nutzen, ohne dass es zu Konflikten kommt.

#### Verwalten von Domänen- und IP-Spezifikationen

Geben Sie beim Konfigurieren von Routingregeln die Servernamen oder IP-Adressen an, die in der Datenquellenverbindung oder virtuellen Verbindung verwendet werden:

- **Exakter Domänenname**: Kann ein vollständig qualifizierter Domänenname (FQDN) oder ein teilweise qualifizierter Domänenname (PQDN) sein (z. B. mssql.myco.lan, fitness-challenge).Portnummern sind nicht erlaubt.
- **Platzhalter**: Verwenden Sie einen führenden Platzhalter, unmittelbar gefolgt von einem Punkt, um Unterdomänen abzudecken (z. B. \*.myco.lan).
- **Exakte IPv4-Adresse**: Literale IPv4-Adressen (z. B. 192.168.0.50).IPv6-Adressen werden nicht unterstützt.
- **Subnetzbereiche**: Verwenden Sie die CIDR-Notation, um IP-Bereiche zu definieren (z. B. 10.0.0.0/16).

Hinweis: Verwenden Sie in Routingregeln nicht `*.tableau.com`.Die Domäne `*.online.tableau.com` wird zur Proxy-Filterung ausgehender Verbindungen verwendet.

#### Syntax und Richtlinien für Routingregeln

Beachten Sie die folgenden Regeln, wenn Sie die Domänen und Projekte angeben, um den Bridge-Datenverkehr weiterzuleiten oder zu beschränken:

- Die Gesamtzahl der Pools und Routingregeln darf 100 nicht überschreiten.
- Jede Kombination aus Domäne und Projekt muss eindeutig sein; doppelte Kombinationen können nicht gespeichert werden.
- Die angegebene Domäne oder IP muss für alle Bridge-Clients innerhalb des zugewiesenen Pools zugreifbar sein.
- Beim projektbasierten Routing wird das Projekt ausgewertet, das die veröffentlichte Datenquelle oder virtuelle Verbindung enthält, und nicht die Arbeitsmappe oder das Schema, die bzw. das sie verwendet.Per Webdokumenterstellung erzeugte Inhalte werden nur anhand der Domäne abgeglichen.
- Stellen Sie sicher, dass mindestens ein benannter Pool vorhanden ist, bevor Sie eine Zulassungsregel erstellen.Der Standardpool bleibt zwecks Abwärtskompatibilität verfügbar, empfohlen werden jedoch benannte Pools.
- Ein optionaler führender Platzhalter (\*) schließt alle Unterdomänen mit ein, und unmittelbar dahinter muss ein Punkt folgen (`*.myco.com`).
- Geben Sie keine Portnummern an.Exakte Domänennamen können ein vollständig qualifizierter Domänenname (FQDN) oder ein teilweise qualifizierter Domänenname (PQDN) sein.
- Domäneneinträge unterstützen alphanumerische Zeichen (`A–Z, a–z, 0–9`) und allgemeine Symbole (`- . * / @ # % & ( ) + = [ ] { } ; : " , < > ? | \`).

**Hinweis:** Verwenden Sie in Routingregeln nicht `*.tableau.com`.Die Domäne `*.online.tableau.com` wird zur Proxy-Filterung ausgehender Verbindungen verwendet.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 338px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Szenario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beschreibung</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Beispiel</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Exakter Domänenname</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kann entweder ein vollständig qualifizierter Domänenname (FQDN) oder ein teilweise qualifizierter Domänenname (PQDN) sein.Portnummern sind nicht erlaubt.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>myco.com</code></p><p><code>

marketing.myco.com</code></p><p><code>oracle.myco.com</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bereich von Domänennamen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verwenden Sie einen optionalen führenden Platzhalter (*), um alle Unterdomänen mit einzuschließen.Direkt hinter dem Platzhalter (*) muss ein Punkt stehen.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>*.myco.com</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Exakte IPv4-Adresse</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verwenden Sie ein IPv4-Literal (Abkürzungen sind nicht zulässig).IPv6-Adressen sind nicht erlaubt.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><p><code>255.255.0.1</code></p><p><code>


192.168.0.0</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bereich von IPv4-Adressen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verwenden Sie die CIDR-Subnetzmasken-Notation, um einen Bereich von IPv4-Adressen festzulegen.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>255.255.0.1/16</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Blockierregel</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Site-weite Verweigerung.Unterbindet die Bridge-Konnektivität zu übereinstimmenden Hosts für die gesamte Site, unabhängig vom Pool.Nimmt keine Poolzuweisung an.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-weight: normal;"><code>oracle.myco.com</code> (Blockiert)</td></tr></tbody></table>

#### Beispiele für Routingregeln

**Beispiel 1: Datenbankdaten**

Angenommen, Sie möchten, dass Bridge:

- Datenaktualitätsaufgaben für Daten durchführt, die sich in `data.lan` und `sqlserver.myco.lan.` befinden.
- Verhindert, dass Datenaktualitätsaufgaben für Daten durchführt, die sich in `oracle.myco.lan` befinden.

Damit Bridge dieses Szenario unterstützt, richten Sie für die Site unter **Einstellungen > Routingregeln** die folgenden Regeln ein:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Domäne</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Regeltyp</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Pool</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Projekt</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Ergebnis</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>*.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Zulassen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pool&nbsp;A</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Aktualisiert Daten in <code>data.lan</code>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sqlserver.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Zulassen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">Pool&nbsp;B</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Aktualisiert Daten in<code> sqlserver.myco.lan</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Blockieren</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Keine&nbsp;– Site-weit)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Alle</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Blockiert Datenaktualisierungsaufgaben Site-weit für <code>*.myco.lan</code> (einschließlich<code> oracle.myco.lan</code>), während <code>sqlserver.myco.lan</code> über die zugehörige explizite Zulassungsregel nicht blockiert wird.</td></tr></tbody></table>

**Beispiel 2: Dateidaten**

Angenommen, Sie haben Dateidaten (`\\fileserv.myco.lan\Shared\employees.csv`).Um Bridge-Zugriff auf diese Dateifreigabe zu ermöglichen, erstellen Sie mit einem der folgenden Domänenmuster eine Zulassungsregel, die Ihrem Zielpool zugewiesen wird:

- Option 1: `*.lan`
- Option 2: `*.myco.lan`
- Option 3: `fileserv.myco.lan`

Hinweis: Der Hostcomputer muss Netzwerkzugriff auf den freigegebenen Ordner erlauben, Verweise müssen den vollständigen UNC-Pfad verwenden, und dateibasierte Datenquellen unterstützen nur Extraktaktualisierungen.

### Schritt 4: Hinzufügen von Clients zu einem Pool

Gehen Sie wie nachfolgend beschrieben vor, um Clients zuzuweisen, die noch keinem Pool zugewiesen sind.

**Hinweis:** Um Datenaktualitätsaufgaben für alle Daten zu unterstützen, müssen Sie sicherstellen, dass die in dem Pool befindlichen Clients Bridge 2021.4 (oder höher) ausführen.

1. Navigieren Sie auf der Registerkarte "Bridge" in der Tabelle **Nicht zugewiesene Clients** zu dem Client, den Sie einem Pool zuweisen möchten, und klicken Sie auf Zuweisen.
2. Wählen Sie in dem Dropdown-Menü Pool den Pool aus, den Sie mit dem Client verknüpfen möchten.
3. Wiederholen Sie Schritt 2 für jeden nicht zugewiesenen Client, den Sie einem Pool zuweisen möchten.

## Fehlerbehebung beim Pooling

**Bridge-Aktualisierungsaufträge schlagen mit einem der unten aufgeführten Fehler fehl.**

Die folgenden Fehler werden auf der Seite "Aufträge" und in der Verwaltungsansicht "Hintergrundaufgaben für Nicht-Extrakte" angezeigt.

- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED"
    
    Dieses Problem tritt speziell bei Standardpools auf und kann aus einem von zwei Gründen auftreten: 
    
    - Wenn die Serveradresse oder IP-Adresse einer Datenquelle nicht mit einer aktiven Routingregel übereinstimmt.Dies führt dazu, dass Aktualisierungsaufträge an den Standardpool weitergeleitet werden, in dem es möglicherweise keine zugewiesenen Clients gibt.Stellen Sie sicher, dass für die Domäne und das Projekt der Datenquelle eine Routingregel vom Typ „Zulassen“ vorhanden ist und dass die Regel auf einen aktiven Pool verweist.
    - Wenn sich keine Clients in dem Standardpool befinden.Um dieses Problem zu beheben, fügen Sie dem Standardpool mindestens einen Bridge-Client der Version 2020.2 (oder höher) hinzu.Weitere Informationen finden Sie unter [Schritt 4: Hinzufügen von Clients zu einem Pool](#step4).
- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL"
    
    Dieses Problem kann auftreten, wenn keine Clients in dem benannten Pool vorhanden sind.Um dieses Problem zu beheben, fügen Sie dem benannten Pool mindestens einen Bridge-Client der Version 2021.4 (oder höher) hinzu.Weitere Informationen finden Sie unter [Schritt 4: Hinzufügen von Clients zu einem Pool](#step4).
- "errorID=NO\_AGENT\_IN\_POOL\_SUPPORTS\_REMOTE\_EXTRACT\_REFRESH"
    
    Dieses Problem kann auftreten, wenn ein Aktualisierungsauftrag ausgeführt werden soll, während sich jedoch nicht mindestens ein einziger Bridge-Client der Version 2020.2 (oder höher) in dem Pool befindet.Um dieses Problem zu beheben, fügen Sie dem Pool mindestens einen Bridge-Client der Version 2020.2 (oder höher) hinzu.Weitere Informationen finden Sie unter [Schritt 3: Konfigurieren von Routingregeln für Ihre Pools](#step3).
- "errorID=NO\_POOLED\_AGENTS\_CONNECTED"
    
    Dieses Problem kann auftreten, wenn keiner der Clients im Pool zum Ausführen von Datenaktualitätsaufgaben verfügbar ist.Weitere Informationen finden Sie oben im Abschnitt [Konfigurieren von Pools](#status).
- "errorID=REMOTE\_EXTRACT\_REFRESH\_ALL\_AGENTS\_BUSY" oder "errorMessage: Maximale Parallelität erreicht" im Client
    
    Dieses Problem kann auftreten, wenn die Anzahl der Aktualisierungsaufträge, die zu einem bestimmten Zeitpunkt ausgeführt werden, die Kapazität Ihres Clientpools übersteigt.Das Problem kann wie folgt behoben werden: 
    
    - Fügen Sie dem Pool weitere Clients hinzu.Weitere Informationen finden Sie unter [Schritt 4: Hinzufügen von Clients zu einem Pool](#step4).
    - Erhöhen Sie die Größe der Einstellung **connectionPool** auf jedem Client.Weitere Informationen finden Sie unter [Ändern der Bridge-Clienteinstellungen](https://help.tableau.com/current/online/de-de/to_sync_change_computer_site.htm#poolcapacity).
- **"errorID= AGENTS\_IN\_POOL\_REQUIRE\_UPGRADE"**
    
    Ab Tableau 2021.4 kann dieses Problem auftreten, wenn die Clients in dem Pool auf Bridge 2021.4 (oder höher) aktualisiert werden müssen, um Datenaktualitätsaufgaben auszuführen.Weitere Informationen über das Aktualisieren von Clients finden Sie unter [Installieren von Bridge](https://help.tableau.com/current/online/de-de/to_bridge_install.htm#upgrade-bridge).
- **Fehler aufgrund doppelter Routingregeln oder nicht übereinstimmender Projekte**
    
    Wenn Abfragen nicht weitergeleitet werden können oder ein Fehler ausgegeben wird:
    
    - **Doppelte Regeln**: Stellen Sie sicher, dass keine Regeln doppelt vorhanden sind, die exakt dieselbe Domäne und dasselbe Projekt kombinieren.
    - **Projektübereinstimmung**: Überprüfen Sie, dass sich die Datenquelle oder virtuelle Verbindung in dem Projekt befindet, das von der Regel angegeben wird.Wenn Inhalte in ein anderes Projekt verschoben werden, aktualisieren Sie die Regel entsprechend.
    
    Weitere Anleitungen zur Fehlerbehebung finden Sie unter [Verwalten von Routingregeln](https://help.tableau.com/current/online/de-de/routing_rules.htm)

**Bridge-Clients werden abgemeldet**

Dieses Problem kann auftreten, wenn Sie eine große Anzahl Clients unter demselben Windows-Dienstkonto bereitstellen.Wenn mehr als 10 Clients unter einem Windows-Dienstkonto ausgeführt werden, können Kontosicherheitsmaßnahmen dazu führen, dass Clients abgemeldet werden.Weitere Informationen finden Sie unter [Windows-Dienstkonto](https://help.tableau.com/current/online/de-de/to_bridge_scale.htm#windows).

**Andere mögliche Pooling-Probleme**

Wenn Sie versuchen, Probleme im Zusammenhang mit dem Pooling zu diagnostizieren, sollten Sie die folgenden Protokolldateien für einen Client auf dem Bridge-Client-Computer überprüfen: _tabbridgeclijob\_<process\_id>_, _jprotocolserver\_<process\_id_\>, _stdout\_jprotocolserver\_<process\_id>_.Weitere Informationen finden Sie unter [Ändern der Bridge-Clienteinstellungen](https://help.tableau.com/current/online/de-de/to_sync_change_computer_site.htm#log-config).

**Beim Hinzufügen eines neuen Pools tritt ein Fehler auf. Ein interner Systemfehler ist aufgetreten.**

Tritt auf, wenn die Gesamtzahl von Pools und Routingregeln zusammen den Grenzwert von 100 überschreitet.