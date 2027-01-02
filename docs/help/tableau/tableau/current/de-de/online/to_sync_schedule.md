---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb12106f09d0f6237a83e059a7272b8775f10d24c580e4ba9c395bb74816d07f
title: Einrichten eines Aktualisierungszeitplans in privaten Netzwerken
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_sync_schedule.md
canonical_url: https://help.tableau.com/current/online/de-de/to_sync_schedule.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b43c50b9c16443bd8c15df7fdb9e81aee33e775aa7607768a0bfa9c61af994f
description: Set up a private network refresh schedule using Tableau Bridge.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Einrichten eines Aktualisierungszeitplans in privaten Netzwerken

In diesem Thema wird beschrieben, wie ein Tableau-Datenquelleneigentümer vorgehen muss, um Aktualisierungszeitpläne für Datenquellen, die eine Verbindung mit Daten in einem privaten Netzwerk herstellt, einzurichten und zu aktualisieren. Aktualisierungszeitpläne für Datenquellen, die eine Verbindung mit Daten in einem privaten Netzwerk herstellen, basieren auf Tableau Bridge. Bei den in diesem Thema beschriebenen Aufgaben wird davon ausgegangen, dass Bridge eingerichtet wurde und von Ihrem Site-Administrator verwaltet wird. Auf Ausnahmen wird hingewiesen.

Das Einrichten von Aktualisierungszeitplänen für virtuelle Verbindungen wird in diesem Thema nicht behandelt. Weitere Informationen zu virtuellen Verbindungen finden Sie unter [Planen von Extraktaktualisierungen für eine virtuelle Verbindung](https://help.tableau.com/current/online/de-de/dm_vconn_extract.htm).

**Hinweise:**

- Bridge unterstützt es, Daten für Datenquellen, die in Arbeitsmappen eingebettet sind, auf dem neuesten Stand zu halten. Siehe [Verwenden eingebetteter Datenquellen](https://help.tableau.com/current/online/de-de/to_bridge_eds.htm).
- Informationen zum Einrichten und Konfigurieren ein Aktualisierungszeitplänen für eine Private Cloud-basierte Datenquelle finden Sie unter [Herstellen einer Verbindung zu Private Cloud-Daten](https://help.tableau.com/current/online/de-de/to_bridge_vpc.htm).

## Bridge-Aktualisierungszeitpläne im Vergleich zu Bridge-Legacy-Zeitplänen

Für Datenquellen, die für die Verwendung von Extraktverbindungen eingerichtet wurden, verwendet Bridge Aktualisierungszeitpläne, um Daten auf dem neuesten Stand zu halten.

Es gibt zwei Arten von Aktualisierungszeitplänen, die Sie für die Verwendung durch Bridge konfigurieren können: 

- Bridge-Aktualisierungszeitpläne
- Legacy-Zeitpläne von Bridge: Um den Kunden mehr Zeit für die Migration von Legacy-Zeitplänen zu geben, wurde die Abschaffung der Legacy-Zeitpläne von Bridge auf die Version 2025.2 verschoben. Bis dahin werden Legacy-Zeitpläne weiterhin von Tableau unterstützt. Weitere Informationen zur Migration zu Bridge-Aktualisierungsplänen finden Sie im unten stehenden Abschnitt. [Migrieren von Bridge-Legacy- zu Bridge-Aktualisierungszeitplänen](#migrate).  
    **Hinweis:** Bridge-Zeitpläne aus einer älteren Version unterstützen keine Aktualisierungen für virtuelle Verbindungen.

Welchen Zeitplan Sie verwenden, kann von eine Reihe von Faktoren abhängen, inklusive der Version, mit der der ursprüngliche Zeitplan erstellt wurde, und dem Typ der zugrunde liegenden Daten, zu denen die Datenquelle eine Verbindung herstellt. Zusammengefasst gesagt, sind Bridge-Aktualisierungszeitpläne dafür ausgelegt, die Client-Verwaltungsaufgaben dem Site-Administrator zu überlassen und es Ihnen zu ermöglichen, alle Ihre Datenquellen-Verwaltungsaufgaben direkt in Tableau Cloud auszuführen.

#### Version

Ab Bridge 2021.4.3 können Extraktaktualisierungen für dateibasierte veröffentlichte Datenquellen Bridge-Aktualisierungszeitpläne verwenden. Bridge-Aktualisierungszeitpläne für dateibasierte Datenquellen erfordern, dass mindestens ein Bridge-Client der Version 2021.4.3 (oder höher) eingerichtet und von Ihrem Site-Administrator dem Client-Pool hinzugefügt wurde.

Ab Bridge 2024.2.1 können Extraktaktualisierungen für dateibasierte eingebettete Datenquellen Bridge-Aktualisierungszeitpläne verwenden. Bridge-Aktualisierungszeitpläne für dateibasierte eingebettete Datenquellen erfordern, dass mindestens ein Bridge-Client der Version 2024.2.1 (oder höher) eingerichtet und von Ihrem Site-Administrator dem Client-Pool hinzugefügt wurde.

Standardmäßig verwenden Zeitpläne, die für dateibasierte Datenquellen erstellt wurden, die vor Bridge 2021.4.3 erstellt wurden, Bridge-Legacy-Zeitpläne. Bridge-Legacy-Zeitpläne können in Bridge-Aktualisierungszeitpläne konvertiert werden.

### Zeitplanvergleich

In der folgenden Tabelle werden die Unterschiede zwischen Bridge-Aktualisierungszeitplänen und Bridge Legacy-Zeitplänen beschrieben.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">&nbsp;</td><th style="font-weight: bold;">Bridge-Aktualisierungszeitplan</th><th style="font-weight: bold;">Bridge-Legacy-Zeitplan</th></tr><tr><td><strong>Unterstützte Datentypen</strong></td><td><p>Relationale Daten</p><p>Dateidaten</p><p>Daten vor Ort</p><p>Private Cloud-Daten</p></td><td><p>Relationale Daten</p><p>Dateidaten</p><p>Daten vor Ort</p></td></tr><tr><td><strong>Unterstützte Abfragetypen</strong></td><td><p>Veröffentlichte Datenquellen</p><p>Direkt und Extrakt</p><p>Eingebettete Datenquellen</p><p>Virtuelle Verbindungen</p><p>Inkrementelle Aktualisierung</p></td><td><p>Veröffentlichte Datenquellen</p><p>Direkt und Extrakt</p></td></tr><tr><td><strong>Zeitplanverwaltung</strong></td><td><p>Datenquellenseite</p><p>Arbeitsmappe (nur Direktverbindungen)</p><p>Verteiltes Zeitplanmanagement</p><p>Integriert mit Tableau Cloud-Zeitplänen für mehr Kontrolle und gemeinsame Sichtbarkeit</p></td><td><p>Datenquellenseite</p><p>Nur für Benutzer zugänglich, die bei Bridge-Client angemeldet sind</p></td></tr><tr><td><strong>Zusätzliche Funktionsunterstützung</strong></td><td><p>Unterstützt Pooling zum Lastenausgleich</p><p>Überwachung verfügbar: <a href="https://help.tableau.com/current/online/de-de/server_backgrounder_job_management.htm" target="_blank">Aufträge</a>, <a href="https://help.tableau.com/current/online/de-de/adminview_insights.htm" target="_blank">Erkenntnisse für Admins</a> und <a href="https://help.tableau.com/current/online/de-de/adminview_backgrnd.htm">Verwaltungsansichten</a>.</p><p>REST-API:&nbsp;<a href="https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref.htm#run_extract_refresh_task" target="_blank">Extraktaktualisierung jetzt ausführen</a></p><p>REST-API:<a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source_now" target="_blank">Datenquelle sofort aktualisieren</a></p></td><td>Nicht unterstützt</td></tr></tbody></table>

## Verwalten von Zeitplänen

Obwohl die Zeitplanungsaufgaben exakt identisch sind, gibt es zwei primäre Einstiegspunkte zum Einrichten eines Bridge-Aktualisierungszeitplans für eine Datenquelle, die eine Verbindung mit Daten in einem privaten Netzwerk herstellt. Der erste Einstiegspunkt ist während des Veröffentlichungsprozesses der Datenquelle über Tableau Desktop. Der zweite Einstiegspunkt ist zu einem beliebigen Zeitpunkt nach dem Veröffentlichungsprozess.

### Einrichten eines Zeitplans

In den meisten Fällen richten Sie einen Zeitplan ein, wenn Sie Ihre Datenquelle über Tableau Desktop veröffentlichen.

**Hinweis**: Geplante Auszüge veröffentlichter Datenquellen unterstützen nicht mehrere Pools. Mehrere Pools können erforderlich sein, wenn Sie in einer einzelnen Datenquelle eine Verbindung zu Datenquellen haben, die sich an zwei oder mehr Netzwerkstandorten befinden.

1. Erstellen Sie in Tableau Desktop Ihre Datenquelle.
2. Wählen Sie Server > Datenquelle veröffentlichenaus, um den Veröffentlichungsprozess zu starten. Wenn Sie sich noch nicht bei Tableau Cloud angemeldet haben, werden Sie dazu aufgefordert.
3. Konfigurieren Sie im Dialogfeld "Datenquelle in Tableau Cloud veröffentlichen" die verschiedenen Optionen für Ihre Datenquelle und klicken Sie dann auf die Schaltfläche Veröffentlichen. Daraufhin wird ein Browserfenster für Tableau Cloudgeöffnet.
    
    **Hinweis:** Abhängig von den Daten, mit denen die Datenquelle verbunden ist, oder wie Sie die Datenquelle konfiguriert haben, wird das Dialogfeld standardmäßig einen Extrakt ausgeben oder Ihnen die Möglichkeit geben, einen Extrakt auszugeben. Wenn Ihnen Optionen bereitgestellt werden, wählen Sie die Option zur Ausgabe eines Extrakts aus.
4. Klicken Sie im Dialogfeld "Ausgabe abgeschlossen" auf die Schaltfläche Extraktaktualisierungen planen.
    
    ![Ein Dialogfeld bestätigt die erfolgreiche Veröffentlichung der Daten und fordert Sie auf, eine Extraktaktualisierung zu planen.](/tableau/current/de-de/online/de-de/Img/bridge_online_publish_done_schedule.png)
5. Konfigurieren Sie im Dialogfeld "Extraktaktualisierung erstellen" einen Zeitplan für die Aktualisierung. Weitere Informationen zum Konfigurieren des Zeitplans finden Sie unter [Planen von Aktualisierungen in Tableau Cloud](https://help.tableau.com/current/online/de-de/schedule_add.htm).
    
    ![Ein Dialogfeld zum Erstellen eines Extrakts mit der Option zum Auswählen des Aktualisierungstyps, der Häufigkeit und der Zeitzone.](/tableau/current/de-de/online/de-de/Img/bridge_schedule_integ.png)
6. Klicken Sie auf die Schaltfläche Erstellen.

### Hinzufügen oder Aktualisieren eines vorhandenen Zeitplans

Wenn Sie aus irgendeinem Grund während des Veröffentlichungsprozesses der Datenquellen keine Aktualisierung planbar ist, können Sie jederzeit einen neuen Zeitplan hinzufügen oder einen Zeitplan aktualisieren.

1. Melden Sie sich bei Tableau Cloud an, und navigieren Sie zu Ihrer Datenquelle.
2. Klicken Sie auf der Datenquellenseite auf die Registerkarte Extraktaktualisierungen.
3. Führen Sie einen der folgenden Schritte aus:
    
    1. Klicken Sie zum Einrichten eines neuen Zeitplans auf die Schaltfläche Neue Extraktaktualisierung, und konfigurieren Sie einen Zeitplan für die Aktualisierung.
    2. Zum Aktualisieren eines vorhandenen Zeitplans aktivieren Sie das Kontrollkästchen neben dem Zeitplan, klicken Sie auf das Menü "Aktionen", und wählen Sie dann Häufigkeit ändern aus, um den Zeitplan für die Aktualisierung neu zu konfigurieren.
4. Klicken Sie auf die Schaltfläche Erstellen.

### Ändern des Verbindungstyps einer Aktualisierung

Tableau Cloud verwendet standardmäßig Bridge, wenn eine veröffentlichte Datenquelle über mindestens eine öffentliche Cloud- und eine lokale Verbindung verfügt.

Weitere Informationen darüber, wie der Verbindungstyp bearbeitet wird, finden Sie unter [Ändern des Verbindungstyps einer Aktualisierung, sodass Tableau Cloud verwendet wird](https://help.tableau.com/current/online/de-de/to_sync_signout_unlink.htm#use_cloud).

## Alternative: Verwalten von Bridge-Legacy-Zeitplänen

Optional können Sie den Bridge-Legacy-Zeitplan verwenden, um Ihre Daten auf dem aktuellen Stand zu halten.

**Hinweise:**

- **Wichtig:** Die Unterstützung für Bridge-Zeitpläne aus älteren Versionen wird in Version 2025.2 entfernt werden. Um einen reibungslosen Übergang zu gewährleisten, empfehlen wir Ihnen, Bridge-Aktualisierungszeitpläne zu verwenden. Weitere Informationen finden Sie unter [Migrieren von Bridge-Legacy- zu Bridge-Aktualisierungszeitplänen](#migrate).
- Die Bridge-Aktualisierungszeitpläne sind flexibler, unterstützen mehr Datenquellentypen und ermöglichen eine wesentlich einfachere Verwaltung von Tableau Bridge.
- Bridge-Legacy-Zeitpläne können nur erfolgreich abgeschlossen werden, wenn Sie Ihre Datenbankanmeldeinformationen über den Bridge-Client in die Verbindung einbetten. Weitere Informationen finden Sie unter [Einbetten oder Aktualisieren von Datenbankanmeldeinformationen](https://help.tableau.com/current/online/de-de/to_sync_client_settings.htm#embed-credentials).
- Wenn Sie einen Bridge-Legacy-Zeitplan verwenden, entsprechen die Zeit, die auf dem Client angezeigt wird, und die Zeit, die in Tableau Cloud angezeigt wird, der Zeitzone des Computers, auf dem der Client ausgeführt wird.

### Migrieren von Bridge-Legacy- zu Bridge-Aktualisierungszeitplänen

Aktualisierungszeitpläne für dateibasierte Datenquellen, die vor Bridge 2021.4.3 erstellt wurden, verwenden standardmäßig Bridge-Legacy-Zeitpläne. Sie können Bridge-Legacy-Zeitpläne migrieren, um Bridge-Auffrischungszeitpläne zu verwenden, damit Ihre Daten stets aktuell sind. Bridge-Aktualisierungszeitpläne werden auf Bridge-Clients ausgeführt, die von Ihrem Site-Administrator verwaltet werden, und nutzen Pools verfügbarer Bridge-Clients, um die Aktualisierungen durchzuführen.

1. Stellen Sie sicher, dass Sie über einen benannten Pool verfügen, dem mindestens ein Client zugewiesen ist. Der Zweck eines Pools besteht darin, Datenaktualisirungsaufgaben unter den verfügbaren Clients zu verteilen (also die Last auszugleichen). Pools bieten Ihnen außerdem die Möglichkeit, Clients für Aktualisierung bestimmter Daten festzulegen und die Sicherheit zentral zu verwalten.
2. Geben Sie in diesem Pool die Domänen der privaten Netzwerkstandorte an, auf die Bridge im Auftrag von Tableau Cloud zugreifen können soll. Weitere Informationen finden Sie unter [Konfigurieren von Pooling](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm#configure-pooling).
3. Stellen Sie sicher, dass der Client für die Ausführung im Dienstmodus und nicht im Anwendungsmodus konfiguriert ist. (Weitere Informationen: [Linux](https://help.tableau.com/current/online/de-de/to_bridge_linux_install.htm#troubleshooting) | [Windows](https://help.tableau.com/current/online/de-de/to_bridge_client.htm#application--versus-service-mode)).
4. Gehen Sie im Legacy-Zeitplan zur veröffentlichten Datenquelle, und klicken Sie auf die Registerkarte Extraktaktualisierungen, um die Zeitplan für Bridge (älter) anzuzeigen.
    
    ![](/tableau/current/de-de/online/de-de/Img/bridge_legacy_convert.png)
5. Verwenden Sie das Aktionsmenü, um alle alten Zeitpläne zu löschen.
    
    ![](/tableau/current/de-de/online/de-de/Img/bridge_extract_legacy.png)
6. Klicken Sie auf der Registerkarte Verbindungen auf Verbindung bearbeiten, und geben Sie dann den Benutzernamen und das Passwort für die Verbindung ein.
    
    ![](/tableau/current/de-de/online/de-de/Img/bridge_edit_conn_legacy.png)
7. Für alle veröffentlichten Datenquellen müssen die Optionen Kennwort in Verbindung eingebettet und Privatnetzwerk ausgewählt werden.
    
    ![](/tableau/current/de-de/online/de-de/Img/bridge_embed_legacy.png)
8. Klicken Sie auf der Registerkarte Extraktaktualisierungen auf Neue Extraktaktualisierung, um eine Aktualisierung für den benannten Pool zu planen.
    
    ![](/tableau/current/de-de/online/de-de/Img/bridge_new_legacy.png)
9. Klicken Sie auf Erstellen um die geplante Ersatzaktualisierung hinzuzufügen. Der neue Zeitplan wird als Zeitplan statt als Bridge-Legacy-Zeitplan aufgeführt.
10. Führen Sie diesen Vorgang für alle Bridge-Legacy-Zeitpläne durch, die auf Ihrer Site ausgeführt werden. Sie können eine Liste aller aktuellen Bridge-Legacy-Zeitpläne finden, indem Sie sich auf dem Client-Computer beim Bridge-Client anmelden. Alle aktiven Bridge-Legacy-Zeitpläne werden auf dem Client angezeigt.

### Einrichten eines Bridge-Legacy-Zeitplans

**Wichtig:** Die Unterstützung für Bridge-Zeitpläne aus älteren Versionen wird in Version 2025.2 entfernt werden. Um einen reibungslosen Übergang zu gewährleisten, empfehlen wir Ihnen, Bridge-Aktualisierungszeitpläne zu verwenden. Weitere Informationen finden Sie unter [Migrieren von Bridge-Legacy- zu Bridge-Aktualisierungszeitplänen](#migrate).

Genau wie beim Workflow von Bridge-Aktualisierungszeitplänen werden Sie in den meisten Fällen einen Bridge-Legacy-Zeitplan einrichten, während Sie Ihre Datenquelle in Tableau Desktop veröffentlichen.

1. Erstellen Sie in Tableau Desktop Ihre Datenquelle.
2. Wählen Sie Server > Datenquelle veröffentlichenaus, um den Veröffentlichungsprozess zu starten. Wenn Sie sich noch nicht bei Tableau Cloud angemeldet haben, werden Sie dazu aufgefordert.
3. Konfigurieren Sie im Dialogfeld "Datenquelle in Tableau Cloud veröffentlichen" die verschiedenen Optionen für Ihre Datenquelle und klicken Sie dann auf die Schaltfläche Veröffentlichen. Daraufhin wird ein Browserfenster für Tableau Cloud geöffnet.
4. Klicken Sie im Dialogfeld "Ausgabe abgeschlossen" auf die Schaltfläche Extraktaktualisierungen planen. Das Dialogfeld Extraktaktualisierung erstellen wird angezeigt, in dem Sie den Bridge-Legacy-Zeitplan konfigurieren.
5. Führen Sie im Dialogfeld "Extraktaktualisierung erstellen" die einzelnen Schritte aus, um den Zeitplan zu konfigurieren.
    
    ![Dropdown-Menü „Tableau Bridge“ mit der Option zur Planung mit Bridge.](/tableau/current/de-de/online/de-de/Img/bridge_schedule_leg_moved.png)
    
    **Hinweise:** 
    
    - **So aktualisieren Sie während eines bestimmten Zeitraums an ausgewählten Tagen:** Wählen Sie Stündlich aus, geben Sie die Tageszeit mithilfe der Dropdown-Listen Von und Bis an und wählen Sie dann die Wochentage aus.
        
        Zur Optimierung der Serverleistung werden Aktualisierungsaufgaben innerhalb eines Bereichs von bis zu fünf Minuten der von Ihnen festgelegten Tageszeit verteilt. Wenn Sie beispielsweise einen stündlichen Zeitplan festgelegt haben, könnte eine Aufgabe, deren Ausführung für 1:00 AM geplant ist, zwischen 1:00 und 1:05 AM ausgeführt werden.
    - **Vollständige oder inkrementelle Aktualisierung:** Geben Sie ggf. an, ob Sie eine vollständige oder eine inkrementelle Aktualisierung wünschen. Standardmäßig führt Tableau Cloud eine vollständige Aktualisierung durch. Inkrementelle Aktualisierung ist nur verfügbar, wenn Sie die Datenquelle vor der Veröffentlichung in Tableau Desktop für eine inkrementelle Aktualisierung konfiguriert haben. Weitere Informationen finden Sie unter [Aktualisieren von Extrakten](https://help.tableau.com/current/pro/desktop/de-de/extracting_refresh.htm) in der Tableau-Hilfe.
6. Klicken Sie auf die Schaltfläche Erstellen.

### Hinzufügen eines neuen oder Aktualisieren eines vorhandenen Bridge-Legacy-Zeitplans

**Wichtig:** Die Unterstützung für Bridge-Zeitpläne aus älteren Versionen wird in Version 2025.2 entfernt werden. Um einen reibungslosen Übergang zu gewährleisten, empfehlen wir Ihnen, Bridge-Aktualisierungszeitpläne zu verwenden. Weitere Informationen finden Sie unter [Migrieren von Bridge-Legacy- zu Bridge-Aktualisierungszeitplänen](#migrate).

Wenn Sie aus irgendeinem Grund während des Veröffentlichungsprozesses der Datenquellen keine Aktualisierung planen können, können Sie jederzeit einen neuen Zeitplan hinzufügen oder einen Bridge-Legacy-Zeitplan aktualisieren. Neu (für Sites, die migriert wurden)

1. Melden Sie sich bei Tableau Cloud an, und navigieren Sie zu Ihrer Datenquelle.
2. Klicken Sie auf der Datenquellenseite auf die Registerkarte Extraktaktualisierungen.
3. Führen Sie einen der folgenden Schritte aus:
    
    1. Wenn Sie einen neuen Bridge-Legacy-Zeitplan einrichten möchten, wählen Sie im Aktionsmenü der Datenquelle die Option Mit Bridge (Legacy) planen aus, konfigurieren Sie den Zeitplan, und klicken Sie dann auf die Schaltfläche Aktualisierung planen.
        
        ![Ein Dropdown-Menü listet Optionen für ein Produkt im Besitz von Neil auf.](/tableau/current/de-de/online/de-de/Img/bridge_schedule_leg_menu.png)
    2. Zum Aktualisieren eines vorhandenen Bridge-Legacy-Zeitplans aktivieren Sie das Kontrollkästchen neben dem vorhandenen Zeitplan, klicken Sie auf das Aktionsmenü der Datenquelle, und wählen Sie dann Zeitplan ändern aus. In diesem Workflow können Sie den Client, der die Aktualisierung ausführt, nicht ändern. Wenn Sie den Client ändern müssen, der die Aktualisierung ausführt, schlagen Sie unter [Ändern des Clients, der den Bridge-Legacy-Zeitplan ausführt](#change-computer) nach. Wenn Sie fertig sind, klicken Sie auf die Schaltfläche Zeitplan ändern.

### Weitere Verwaltungsaufgaben für Bridge-Legacy-Zeitpläne

#### Hinzufügen eines neuen oder Aktualisieren eines vorhandenen Zeitplans über den Client

Wenn die „benannten“ Clients von Ihnen anstatt von Ihrem Site-Administrator verwaltet werden, können Sie direkt über den Bridge-Client einen neuen Zeitplan hinzufügen oder einen vorhandenen Bridge-Legacy-Zeitplan aktualisieren.

1. Öffnen Sie die Windows-Taskleiste und klicken Sie auf das Bridge-Symbol, um den Client zu öffnen.
2. Bewegen Sie den Mauszeiger über die Datenquelle und klicken Sie auf das Symbol Zeitplan. Hierdurch wird ein Browserfenster mit der Datenquellenseite in Tableau Cloud geöffnet.
3. Wiederholen Sie die Schritte 2–3 oben im Abschnitt [Hinzufügen eines neuen oder Aktualisieren eines vorhandenen Bridge-Legacy-Zeitplans](#Add), um den Zeitplan einzurichten.

#### Hinzufügen eines neuen Computers (Client) für geplante Extraktaktualisierungen

Im Rahmen des Planungsprozesses müssen Sie im Dialogfeld "Planen" einen Computer angeben. Dieser Computer ist der Bridge-Client, der die Aktualisierung durchführt.

Im Bridge-Legacy-Zeitplan werden die Clients angezeigt, bei denen Sie sich angemeldet haben.

![Verwendung von Tableau Bridge zur Aktualisierung einer Datenquelle mit einer Dropdown-Liste zur Auswahl einers Computers im Netzwerk, auf dem ein Bridge-Client installiert ist.](/tableau/current/de-de/online/de-de/Img/bridge_schedule_leg_client.png)

Wenn der Client, den Sie auswählen möchten, in der Dropdown-Liste nicht auftaucht ist, kann dies mehrere Gründe haben: 

- Sie sind nicht beim Client angemeldet.
- Der Client ist nicht ordnungsgemäß registriert oder mit der Site verbunden. Öffnen Sie den Client und stellen Sie sicher, dass er den grünen Status bzw. den Status "Verbunden" aufweist.
- Ihr Site-Administrator verwaltet alle Clients in Ihrer Organisation. Bei der Verwendung von Bridge-Legacy-Zeitplänen müssen der Datenquelleneigentümer und der beim Client angemeldete Benutzer identisch sein. Wenn Ihr Site-Administrator beim Client angemeldet ist, muss er sich den Besitz der Datenquelle neu zuweisen, um eine Aktualisierung zu planen.

#### Abbrechen einer laufenden Aktualisierung

In einigen Fällen kann es dazu erforderlich werden, dass Sie eine laufende Aktualisierung abbrechen. Sie können eine Aktualisierung für Datenquellen abbrechen, die nur den Bridge-Legacy-Zeitplan verwenden.

1. Öffnen Sie die Windows-Taskleiste und klicken Sie auf das Bridge-Symbol, um den Client zu öffnen.
2. Klicken Sie auf die Schaltfläche Aktualisierung abbrechen. Diese Aktion bricht die laufende Aktualisierung ab.
    
    ![Ein Tableau Bridge-Fenster mit Optionen für die Site, Bestellungen und den Modus.](/tableau/current/de-de/online/de-de/Img/bridge_cancelrefresh.png)

**Hinweis:** Ein Client kann jeweils eine Bridge-Legacy-Aktualisierung durchführen. Wenn Sie mehr als eine Bridge-Legacy-Aktualisierung gleichzeitig ausführen müssen, sprechen Sie mit Ihrem Site-Administrator über die Einrichtung zusätzlicher Clients auf verschiedenen Computern, um die Extraktaktualisierungen durchzuführen.

#### Ändern des Clients, der den Bridge-Legacy-Zeitplan ausführt

Wenn Sie mit einem Bridge-Legacy-Zeitplan arbeiten und den Speicherort oder den Computer ändern möchten, der die Aktualisierung durchführt, müssen Sie einen neuen Aktualisierungszeitplan einrichten. Sie können Aktualisierungen nur mit einem Client planen, bei dem Sie angemeldet sind.

Informationen zum Einrichten eines neuen Bridge-Legacy-Zeitplans finden Sie unter [Einrichten eines Bridge-Legacy-Zeitplans](#Set). Wenn Sie mit dem Einrichten eines neuen Aktualisierungszeitplans fertig sind, stellen Sie sicher, dass Sie den vorherigen Zeitplan löschen, der mit dem neuen Zeitplan identisch ist.

**Wichtig:** Wenn für die Datenquelle zum Zugriff auf die zugrunde liegenden Daten Datenbankanmeldeinformationen erforderlich sind, müssen Sie zurück zum Client wechseln und die Verbindungsinformationen bearbeiten, um die Datenbankanmeldeinformationen erneut einzubetten. Mithilfe der Option Verbindung testen des Clients können Sie überprüfen, ob die Datenquelle auf die zugrunde liegenden Daten zugreifen kann.

#### Entfernen eines Clients von einer Site

Nachdem Sie den Client geändert haben, der den Bridge-Legacy-Zeitplan ausführt, sollten Sie den Client dauerhaft von der Site entfernen, wenn er nicht mehr für andere Datenaktualitätsaufgaben verwendet wird.

1. Melden Sie sich bei Tableau Cloud an.
2. Klicken Sie in der oberen rechten Ecke des Browsers auf Ihr Profilbild oder Ihre Initialen und wählen Sie die Option Eigene Kontoeinstellungen aus.
3. Klicken Sie unter "Verbundene Clients" neben dem Client, den Sie von der Site entfernen möchten, auf Löschen.

## Überprüfen einer vorherigen oder bevorstehenden Aktualisierung

Sie können überprüfen, wann eine vorherige Aktualisierung stattgefunden hat, oder herausfinden, wann die nächste Aktualisierung erfolgt.

1. Melden Sie sich bei Tableau Cloud an, und navigieren Sie zu Ihrer Datenquelle.
2. Klicken Sie auf der Datenquellenseite auf die Registerkarte Extraktaktualisierungen.
3. Sehen Sie neben dem Zeitplan in den Spalten Letzte Aktualisierung und Nächste Aktualisierung nach.

## Löschen eines Aktualisierungszeitplans

1. Melden Sie sich bei Tableau Cloud an, und navigieren Sie zu der Datenquelle, deren Aktualisierungszeitplan Sie löschen möchten.
2. Klicken Sie auf der Datenquellenseite auf die Registerkarte Extraktaktualisierungen.
3. Aktivieren Sie das Kontrollkästchen neben dem zu löschenden Zeitplan, und wählen Sie Aktionen > Löschen aus.